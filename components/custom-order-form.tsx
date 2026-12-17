"use client";

import { useState, useTransition } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SendIcon } from "lucide-react";
import { createCustomOrder } from "@/actions/create-custom-order";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import { cn } from "@/lib/utils";
import { orderSchema, type OrderInput } from "@/types/order-schema";
import { isCategoryId, type Category } from "@/types/product";

const fieldClass = "h-12 rounded-xl border-input bg-card px-4 text-base";

export function CustomOrderForm({
  categories,
  defaultCategory,
}: {
  categories: Category[];
  defaultCategory?: string;
}) {
  const [isPending, startTransition] = useTransition();
  const [serverError, setServerError] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    setError,
    formState: { errors },
  } = useForm<OrderInput>({
    resolver: zodResolver(orderSchema),
    defaultValues: {
      name: "",
      phone: "",
      idea: "",
      deadline: "",
      category: isCategoryId(defaultCategory) ? defaultCategory : undefined,
    },
  });

  const onSubmit = (data: OrderInput) => {
    setServerError(null);
    startTransition(async () => {
      const result = await createCustomOrder(data);
      if (result.ok) {
        window.location.href = result.url;
        return;
      }
      for (const [field, messages] of Object.entries(result.errors)) {
        const message = messages?.[0];
        if (message && field in orderSchema.shape) {
          setError(field as keyof OrderInput, { message });
        }
      }
      setServerError("Confira os campos destacados e tente de novo.");
    });
  };

  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      noValidate
      className="flex flex-col gap-6"
    >
      <div className="grid gap-5 md:grid-cols-2">
        <Field label="Seu nome" htmlFor="name" error={errors.name?.message}>
          <Input id="name" autoComplete="name" className={fieldClass} aria-invalid={!!errors.name} {...register("name")} />
        </Field>
        <Field label="Seu WhatsApp (com DDD)" htmlFor="phone" error={errors.phone?.message}>
          <Input
            id="phone"
            type="tel"
            autoComplete="tel"
            placeholder="(11) 99999-9999"
            className={fieldClass}
            aria-invalid={!!errors.phone}
            {...register("phone")}
          />
        </Field>
      </div>

      <Field label="O que você quer?" htmlFor="category" error={errors.category?.message}>
        <select
          id="category"
          aria-invalid={!!errors.category}
          className={cn(fieldClass, "w-full border outline-none focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/30")}
          {...register("category")}
        >
          <option value="">Escolha uma categoria…</option>
          {categories.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </Field>

      <Field label="Conte sua ideia" htmlFor="idea" error={errors.idea?.message}>
        <Textarea
          id="idea"
          rows={5}
          placeholder="Ex.: Funko do casal vestido de noivos, ele de óculos e ela com cabelo cacheado…"
          className="min-h-36 rounded-xl border-input bg-card px-4 py-3 text-base"
          aria-invalid={!!errors.idea}
          {...register("idea")}
        />
      </Field>

      <Field label="Para quando? (opcional)" htmlFor="deadline" error={errors.deadline?.message}>
        <Input id="deadline" placeholder="Ex.: até 20 de dezembro" className={fieldClass} {...register("deadline")} />
      </Field>

      {serverError && <p className="text-sm font-semibold text-destructive">{serverError}</p>}

      <Button
        type="submit"
        disabled={isPending}
        className="h-12 rounded-full text-base"
      >
        <SendIcon />
        {isPending ? "Preparando mensagem…" : "Enviar pedido pelo WhatsApp"}
      </Button>
      <p className="text-center text-xs text-muted-foreground">
        Ao enviar, abriremos o WhatsApp com seu pedido já escrito. É só apertar enviar!
      </p>
    </form>
  );
}

function Field({
  label,
  htmlFor,
  error,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex flex-col gap-1.5">
      <Label htmlFor={htmlFor} className="text-sm font-medium">
        {label}
      </Label>
      {children}
      {error && <p className="text-sm font-semibold text-destructive">{error}</p>}
    </div>
  );
}
