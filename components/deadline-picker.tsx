"use client";

import { useState } from "react";
import { CalendarDaysIcon, ChevronDownIcon } from "lucide-react";
import { ptBR } from "react-day-picker/locale";
import { Calendar } from "@/components/ui/calendar";
import { Popover, PopoverContent, PopoverTrigger } from "@/components/ui/popover";
import { MIN_LEAD_DAYS, formatDeadline, getMinDeadline, parseIsoDate, toIsoDate } from "@/lib/order-deadline";
import { cn } from "@/lib/utils";

type DeadlinePickerProps = {
  id: string;
  value: string | undefined;
  onChange: (value: string) => void;
  onBlur?: () => void;
  invalid?: boolean;
  className?: string;
};

/** Date field for custom orders: a styled calendar that only allows dates MIN_LEAD_DAYS ahead. */
export function DeadlinePicker({ id, value, onChange, onBlur, invalid, className }: DeadlinePickerProps) {
  const [open, setOpen] = useState(false);

  return (
    <Popover
      open={open}
      onOpenChange={(next) => {
        setOpen(next);
        if (!next) onBlur?.();
      }}
    >
      <PopoverTrigger
        id={id}
        aria-invalid={invalid}
        className={cn(
          "flex w-full items-center gap-3 border text-left outline-none transition-colors focus-visible:border-ring focus-visible:ring-3 focus-visible:ring-ring/50 aria-invalid:border-destructive",
          className,
        )}
      >
        <CalendarDaysIcon className="size-5 shrink-0 text-muted-foreground" />
        <span className={cn("flex-1 truncate", !value && "text-muted-foreground")}>
          {value ? formatDeadline(value) : "Escolha uma data"}
        </span>
        <ChevronDownIcon className="size-4 shrink-0 text-muted-foreground" />
      </PopoverTrigger>
      <PopoverContent align="start" className="w-auto rounded-2xl p-3">
        <DeadlineCalendar
          value={value}
          onSelect={(next) => {
            onChange(next);
            setOpen(false);
          }}
        />
      </PopoverContent>
    </Popover>
  );
}

/** Rendered only while the popover is open, so "today" is always the visitor's today. */
function DeadlineCalendar({ value, onSelect }: { value: string | undefined; onSelect: (value: string) => void }) {
  const minDate = getMinDeadline();
  const selected = parseIsoDate(value);

  return (
    <div className="flex flex-col gap-3">
      <p className="px-1 text-xs text-muted-foreground">
        Mínimo de {MIN_LEAD_DAYS} dias de antecedência. Primeira data disponível:{" "}
        <strong className="font-semibold text-foreground">
          {minDate.toLocaleDateString("pt-BR", { day: "numeric", month: "long" })}
        </strong>
      </p>
      <Calendar
        mode="single"
        locale={ptBR}
        selected={selected}
        onSelect={(date) => date && onSelect(toIsoDate(date))}
        disabled={{ before: minDate }}
        defaultMonth={selected ?? minDate}
        startMonth={minDate}
        className="[--cell-size:--spacing(10)]"
      />
      {value && (
        <button
          type="button"
          onClick={() => onSelect("")}
          className="self-start px-1 text-xs font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
        >
          Limpar data
        </button>
      )}
    </div>
  );
}
