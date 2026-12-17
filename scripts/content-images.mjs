#!/usr/bin/env node
/**
 * Enforces the image rules from CLAUDE.md on product photos and fills in
 * missing product slugs. Runs in the deploy workflow (after edits made in the
 * Pages CMS panel) and locally with `npm run images`.
 *
 * Rules, for every file in public/imagens/produtos/:
 *  - format: jpg/jpeg/png/webp; anything else (heic, tiff, bmp...) -> .jpg
 *  - size: longest side at most 1600px (EXIF orientation respected)
 *  - weight: at most ~500 KB (recompressed; opaque PNGs become .jpg)
 *  - name: kebab-case, lowercase, no accents or spaces
 * Paths in content/products.json and content/categorias/*.json (covers) are
 * updated to match, and the script fails if
 * the JSON points to a photo that does not exist.
 *
 * Usage: node scripts/content-images.mjs [--check]
 *   --check  report what would change and exit 1 if anything is off (no writes)
 */
import fs from "node:fs";
import path from "node:path";
import sharp from "sharp";

const ROOT = process.cwd();
const CONTENT_FILE = path.join(ROOT, "content/products.json");
const CATEGORY_DIR = path.join(ROOT, "content/categorias");
const IMAGE_DIR = path.join(ROOT, "public/imagens/produtos");
const PUBLIC_PREFIX = "/imagens/produtos/";

const MAX_SIDE = 1600;
const MAX_BYTES = 500 * 1024;
const KEEP_EXT = new Set([".jpg", ".jpeg", ".png", ".webp"]);
/** Left untouched: re-encoding would break animation or vectors. */
const SKIP_EXT = new Set([".gif", ".svg"]);

const checkOnly = process.argv.includes("--check");

/** "Funko Casal Ação.HEIC" -> "funko-casal-acao" */
function kebab(text) {
  return text
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/**
 * Writes JSON only when the data really changed (not just formatting), keeping
 * the file's own trailing-newline style: Pages CMS saves without one, and a
 * whitespace-only rewrite would add a pointless commit after every panel save.
 */
function writeIfChanged(file, raw, data) {
  if (JSON.stringify(data) === JSON.stringify(JSON.parse(raw))) return;
  const newline = raw.endsWith("\n") ? "\n" : "";
  fs.writeFileSync(file, `${JSON.stringify(data, null, 2)}${newline}`);
}

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

function uniquePath(dir, base, ext, taken, current) {
  let candidate = `${base}${ext}`;
  // A case-only rename (Foto.jpg -> foto.jpg) is not a clash, even on Windows.
  const clash = (name) =>
    taken.has(name) || (name.toLowerCase() !== current.toLowerCase() && fs.existsSync(path.join(dir, name)));
  for (let n = 2; clash(candidate); n++) {
    candidate = `${base}-${n}${ext}`;
  }
  taken.add(candidate);
  return candidate;
}

/** Encodes `input` to fit the size/weight rules, trying lower quality if needed. */
async function encode(input, ext, hasAlpha) {
  for (const [quality, side] of [[82, MAX_SIDE], [74, MAX_SIDE], [70, 1400], [65, 1200]]) {
    let pipeline = sharp(input, { failOn: "none" })
      .rotate()
      .resize({ width: side, height: side, fit: "inside", withoutEnlargement: true });
    if (ext === ".webp") pipeline = pipeline.webp({ quality });
    else if (ext === ".png") pipeline = pipeline.png({ compressionLevel: 9, palette: hasAlpha });
    else pipeline = pipeline.jpeg({ quality, mozjpeg: true });
    const { data, info } = await pipeline.toBuffer({ resolveWithObject: true });
    if (data.length <= MAX_BYTES || ext === ".png") return { data, info };
  }
  throw new Error("não foi possível reduzir para menos de 500 KB");
}

async function main() {
  const raw = fs.readFileSync(CONTENT_FILE, "utf8");
  const content = JSON.parse(raw);
  const categoryFiles = fs
    .readdirSync(CATEGORY_DIR)
    .filter((file) => file.toLowerCase().endsWith(".json"))
    .map((file) => {
      const full = path.join(CATEGORY_DIR, file);
      const categoryRaw = fs.readFileSync(full, "utf8");
      return { file: full, raw: categoryRaw, data: JSON.parse(categoryRaw) };
    });
  const categories = categoryFiles.map((c) => c.data);
  const changes = [];
  const problems = [];

  // 1. Fill in missing slugs from the product name (unique).
  const slugs = new Set(content.products.map((p) => p.slug).filter(Boolean));
  for (const product of content.products) {
    if (product.slug) continue;
    const base = kebab(product.name ?? "") || "produto";
    let slug = base;
    for (let n = 2; slugs.has(slug); n++) slug = `${base}-${n}`;
    slugs.add(slug);
    product.slug = slug;
    changes.push(`endereço gerado para "${product.name}": ${slug}`);
  }

  // 2. Fix every photo in the folder.
  const renamed = new Map(); // "/imagens/produtos/old.ext" -> "/imagens/produtos/new.ext"
  const taken = new Set();
  const files = fs.readdirSync(IMAGE_DIR).filter((f) => fs.statSync(path.join(IMAGE_DIR, f)).isFile());

  for (const file of files) {
    const source = path.join(IMAGE_DIR, file);
    const ext = path.extname(file).toLowerCase();
    const base = kebab(path.basename(file, path.extname(file))) || "imagem";
    if (SKIP_EXT.has(ext)) {
      if (file !== `${base}${ext}`) problems.push(`${file}: renomeie para ${base}${ext} (arquivo não é alterado automaticamente)`);
      continue;
    }

    let meta;
    let opaque = true;
    try {
      meta = await sharp(source, { failOn: "none" }).metadata();
      opaque = (await sharp(source, { failOn: "none" }).stats()).isOpaque;
    } catch (error) {
      problems.push(`${file}: não é uma imagem que dá para abrir (${error.message})`);
      continue;
    }
    const rotated = (meta.orientation ?? 1) >= 5;
    const width = rotated ? meta.height : meta.width;
    const height = rotated ? meta.width : meta.height;
    const bytes = fs.statSync(source).size;

    // Target extension: unsupported -> jpg; opaque png that needs work -> jpg.
    let targetExt = KEEP_EXT.has(ext) ? (ext === ".jpeg" ? ".jpeg" : ext) : ".jpg";
    const tooBig = Math.max(width, height) > MAX_SIDE;
    const tooHeavy = bytes > MAX_BYTES;
    if (targetExt === ".png" && opaque && (tooBig || tooHeavy)) targetExt = ".jpg";
    const reencode = !KEEP_EXT.has(ext) || tooBig || tooHeavy || targetExt !== ext;
    const nameOk = file === `${base}${targetExt}`;
    if (!reencode && nameOk) {
      taken.add(file);
      continue;
    }

    const targetFile = nameOk ? file : uniquePath(IMAGE_DIR, base, targetExt, taken, file);
    if (nameOk) taken.add(file);
    const before = `${file} (${width}x${height}, ${kb(bytes)})`;

    if (checkOnly) {
      changes.push(`${before} -> ${targetFile}${reencode ? " (reduzir/converter)" : ""}`);
      if (targetFile !== file) renamed.set(PUBLIC_PREFIX + file, PUBLIC_PREFIX + targetFile);
      continue;
    }

    try {
      if (reencode) {
        const { data, info } = await encode(source, targetExt, !opaque);
        // Write via a temp file: target may equal the source (or differ only by case).
        const temp = path.join(IMAGE_DIR, `.tmp-${targetFile}`);
        fs.writeFileSync(temp, data);
        fs.unlinkSync(source);
        fs.renameSync(temp, path.join(IMAGE_DIR, targetFile));
        changes.push(`${before} -> ${targetFile} (${info.width}x${info.height}, ${kb(data.length)})`);
      } else {
        fs.renameSync(source, path.join(IMAGE_DIR, targetFile));
        changes.push(`${before} -> ${targetFile} (só o nome)`);
      }
      if (targetFile !== file) renamed.set(PUBLIC_PREFIX + file, PUBLIC_PREFIX + targetFile);
    } catch (error) {
      problems.push(`${file}: ${error.message}`);
    }
  }

  // 3. Point the JSON at the new names, then check every referenced photo exists.
  const fix = (p) => renamed.get(p) ?? p;
  for (const category of categories) category.cover = fix(category.cover);
  for (const product of content.products) product.images = (product.images ?? []).map(fix);

  const refs = [
    ...categories.map((c) => [`categoria "${c.name}"`, c.cover]),
    ...content.products.flatMap((p) => (p.images ?? []).map((img) => [`produto "${p.name}"`, img])),
  ];
  for (const [owner, ref] of refs) {
    if (typeof ref !== "string" || !ref.startsWith("/")) {
      problems.push(`${owner}: caminho de foto inválido (${JSON.stringify(ref)})`);
      continue;
    }
    if (checkOnly && [...renamed.values()].includes(ref)) continue;
    if (!fs.existsSync(path.join(ROOT, "public", ref))) problems.push(`${owner}: a foto ${ref} não existe`);
  }

  if (!checkOnly) {
    writeIfChanged(CONTENT_FILE, raw, content);
    for (const category of categoryFiles) writeIfChanged(category.file, category.raw, category.data);
  }

  console.log(changes.length ? `Ajustes:\n  - ${changes.join("\n  - ")}` : "Fotos e produtos já estão dentro das regras.");
  if (problems.length) {
    console.error(`\nProblemas:\n  - ${problems.join("\n  - ")}`);
    process.exit(1);
  }
  if (checkOnly && changes.length) process.exit(1);
}

main().catch((error) => {
  console.error(error);
  process.exit(1);
});
