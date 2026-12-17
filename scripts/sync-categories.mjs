#!/usr/bin/env node
/**
 * Gathers the category files edited in the Pages CMS panel (one JSON file per
 * category in content/categorias/) into content/categories.generated.json,
 * which the site imports. The id of a category is its file name
 * (content/categorias/funko.json -> "funko"); validation happens in
 * types/content-schema.ts.
 *
 * Runs automatically before `npm run dev`, `npm run build` and
 * `npm run type-check` (npm "pre" scripts). The output is not committed.
 */
import fs from "node:fs";
import path from "node:path";

const ROOT = process.cwd();
const DIR = path.join(ROOT, "content/categorias");
const OUTPUT = path.join(ROOT, "content/categories.generated.json");

const categories = fs
  .readdirSync(DIR)
  .filter((file) => file.toLowerCase().endsWith(".json"))
  .map((file) => {
    const data = JSON.parse(fs.readFileSync(path.join(DIR, file), "utf8"));
    return { ...data, id: path.basename(file, path.extname(file)) };
  })
  .sort(
    (a, b) =>
      (Number(a.order) || Infinity) - (Number(b.order) || Infinity) ||
      String(a.name).localeCompare(String(b.name), "pt-BR"),
  );

const output = `${JSON.stringify(categories, null, 2)}\n`;
if (!fs.existsSync(OUTPUT) || fs.readFileSync(OUTPUT, "utf8") !== output) {
  fs.writeFileSync(OUTPUT, output);
}
console.log(`Categorias: ${categories.map((c) => c.id).join(", ") || "(nenhuma)"}`);
