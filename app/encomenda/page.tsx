import type { Metadata } from "next";
import { Suspense } from "react";
import { CustomOrderForm } from "@/components/custom-order-form";
import { getCategories } from "@/lib/products";

export const metadata: Metadata = {
  title: "Encomenda personalizada",
  description: "Conte sua ideia e receba uma peça única feita à mão.",
};

const notes = [
  "Respondo com um orçamento sem compromisso.",
  "Você aprova cada etapa antes de finalizarmos.",
  "Prazo médio de produção: 7 a 20 dias, conforme a peça.",
];

export default function EncomendaPage({ searchParams }: PageProps<"/encomenda">) {
  return (
    <div className="mx-auto grid max-w-7xl gap-12 px-5 pt-14 md:px-8 lg:grid-cols-[1fr_1.2fr] lg:gap-20">
      <div className="lg:sticky lg:top-24 lg:self-start">
        <p className="text-xs font-semibold tracking-[0.2em] text-accent uppercase">Encomenda</p>
        <h1 className="mt-3 text-5xl leading-[1.05] md:text-6xl">
          Vamos criar algo <em>só seu</em>
        </h1>
        <p className="mt-6 text-lg text-muted-foreground">
          Funko, quadro, peça em resina ou presente: conte o que você imaginou e eu transformo em uma peça única.
        </p>
        <ul className="mt-10 space-y-4 border-t border-border pt-8">
          {notes.map((note, i) => (
            <li key={note} className="flex gap-4 text-sm text-muted-foreground">
              <span className="font-heading text-xl leading-none text-accent">{String(i + 1).padStart(2, "0")}</span>
              {note}
            </li>
          ))}
        </ul>
      </div>

      <div className="rounded-3xl bg-card p-6 ring-1 ring-border md:p-10">
        <Suspense fallback={<CustomOrderForm categories={getCategories()} />}>
          <FormWithDefault searchParams={searchParams} />
        </Suspense>
      </div>
    </div>
  );
}

async function FormWithDefault({ searchParams }: { searchParams: PageProps<"/encomenda">["searchParams"] }) {
  const { categoria } = await searchParams;
  return (
    <CustomOrderForm
      categories={getCategories()}
      defaultCategory={typeof categoria === "string" ? categoria : undefined}
    />
  );
}
