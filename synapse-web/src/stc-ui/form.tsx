import { ChevronDown, CircleAlert } from "lucide-react";
import type { ComponentProps, ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Shared look for text fields, selects and text areas, on a dark card: a faint glass fill and white text.
 * The border uses --color-field-on-dark (about 4.5:1 on the card): WCAG requires 3:1 for the boundary of a form
 * control. Errors switch the border to --color-danger-on-dark via aria-invalid.
 */
export const controlClass =
  "w-full rounded-stc border border-field-on-dark bg-white/5 px-4 py-3 text-base text-white transition-colors placeholder:text-on-dark-subtle hover:border-on-dark-muted " +
  "focus-visible:border-brand-on-dark focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-brand-on-dark " +
  "aria-[invalid=true]:border-danger-on-dark disabled:cursor-not-allowed disabled:opacity-60";

export function Input({ className, ...props }: ComponentProps<"input">) {
  return <input className={cn(controlClass, className)} {...props} />;
}

export function Textarea({ className, ...props }: ComponentProps<"textarea">) {
  return <textarea className={cn(controlClass, "min-h-36 resize-y", className)} {...props} />;
}

/**
 * The browser's own arrow sits tight against the right edge and looks different in every browser, so it is hidden
 * (appearance-none) and replaced by a chevron placed evenly inside the field; pr-12 keeps long text clear of it.
 */
export function Select({ className, ...props }: ComponentProps<"select">) {
  return (
    <div className="relative">
      <select className={cn(controlClass, "cursor-pointer appearance-none pr-12", className)} {...props} />
      <ChevronDown
        aria-hidden
        className="pointer-events-none absolute top-1/2 right-4 size-5 -translate-y-1/2 text-on-dark-subtle"
      />
    </div>
  );
}

/** Builds the aria-describedby value for a control from its optional hint and error. */
export function describedBy(id: string, parts: { hint?: string; error?: string }) {
  return [parts.hint ? `${id}-hint` : null, parts.error ? `${id}-error` : null].filter(Boolean).join(" ") || undefined;
}

interface FieldProps {
  /** Must equal the id of the control inside. */
  id: string;
  label: string;
  hint?: string;
  error?: string;
  required?: boolean;
  /** Layout for the field's wrapper, for example "flex flex-1 flex-col" to let a text area grow. */
  className?: string;
  children: ReactNode;
}

/** Label + optional hint + control + optional error message, wired for screen readers (use describedBy on the control). */
export function Field({ id, label, hint, error, required, className, children }: FieldProps) {
  return (
    <div className={cn("grid gap-1.5", className)}>
      <label htmlFor={id} className="text-sm font-medium text-white">
        {label}
        {required ? (
          <>
            <span aria-hidden className="text-danger-on-dark">
              {" "}
              *
            </span>
            <span className="sr-only"> (required)</span>
          </>
        ) : null}
      </label>
      {hint ? (
        <p id={`${id}-hint`} className="text-sm text-on-dark-subtle">
          {hint}
        </p>
      ) : null}
      {children}
      {error ? (
        <p id={`${id}-error`} className="flex items-start gap-1.5 text-sm text-danger-on-dark">
          <CircleAlert aria-hidden className="mt-0.5 size-4 flex-none" />
          {error}
        </p>
      ) : null}
    </div>
  );
}
