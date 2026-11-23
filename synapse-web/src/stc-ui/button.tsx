import { cva, type VariantProps } from "class-variance-authority";
import { cn } from "@/lib/utils";
import { AppLink, type AppLinkProps } from "./app-link";

export const buttonVariants = cva(
  "inline-flex cursor-pointer items-center justify-center gap-2 rounded-stc border border-transparent text-sm leading-tight font-semibold no-underline transition-[color,background-color,border-color,transform] active:translate-y-px motion-reduce:transition-none",
  {
    variants: {
      variant: {
        primary:
          "bg-brand text-on-brand shadow-[0_8px_18px_-8px_color-mix(in_oklch,var(--brand)_70%,transparent)] hover:bg-brand-hover",
        /** Second action on a dark card or the dark page: faint glass fill, light border, white text. */
        secondary: "border-white/25 bg-white/5 text-white hover:border-white/45 hover:bg-white/10",
        /** White button for use on a --brand background (CTA band). */
        light: "bg-white text-brand-deep hover:bg-brand-tint",
        /** Outlined button for use on a --brand background (CTA band). */
        outlineLight: "border-white/55 text-white hover:bg-white/12",
      },
      size: {
        default: "px-6 py-3.5",
        sm: "px-4 py-2",
        /** The one main action on a screen (the hero). */
        lg: "px-7 py-4 text-base",
      },
    },
    defaultVariants: { variant: "primary", size: "default" },
  },
);

export type ButtonProps = AppLinkProps & VariantProps<typeof buttonVariants>;

/** A link that looks like a button. Internal routes use next/link; off-site links can pass `external`. */
export function Button({ className, variant, size, ...props }: ButtonProps) {
  return <AppLink className={cn(buttonVariants({ variant, size }), className)} {...props} />;
}
