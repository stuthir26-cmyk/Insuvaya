// The shadcn/ui button in Insuvaya's own look: tall, wide and rounded.
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const buttonVariants = cva(
  "flex items-center text-left font-bold transition-transform active:scale-[0.98] disabled:opacity-60 [&_svg]:size-[1.3em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        main: "gold shine",
        pearl: "pearl",
        help: "bg-red text-white shadow-[0_6px_16px_#0a354033]",
      },
      size: {
        full: "min-h-16 w-full gap-4 rounded-[32px] px-6 py-3 text-[length:var(--text-button)] leading-[1.35]",
        small: "min-h-12 gap-2 rounded-3xl px-3 py-1",
      },
    },
    defaultVariants: { variant: "pearl", size: "full" },
  },
);

export function Button({ className, variant, size, asChild = false, ...props }) {
  const Comp = asChild ? Slot.Root : "button";
  return (
    <Comp data-slot="button" className={cn(buttonVariants({ variant, size, className }))} {...props} />
  );
}
