// The shadcn/ui button in Insuvaya's own look: tall, wide and rounded.
// main is gold, dark is navy, pearl is white, help is light red and call is red.
import { cva } from "class-variance-authority";
import { cn } from "cn";
import { Slot } from "radix-ui";

const buttonVariants = cva(
  "flex items-center justify-center text-center font-semibold transition-transform active:scale-[0.98] disabled:opacity-60 [&_svg]:size-[1.2em] [&_svg]:shrink-0",
  {
    variants: {
      variant: {
        main: "gold shine",
        pearl: "pearl",
        dark: "bg-navy text-white shadow-[0_6px_14px_#141d3040]",
        help: "bg-blush text-red shadow-[inset_0_0_0_2px_#a81c16,0_6px_14px_#a81c1624]",
        call: "bg-red text-white shadow-[0_6px_14px_#a81c1640]",
      },
      size: {
        full: "min-h-14 w-full gap-2.5 rounded-2xl px-4 py-2 text-[length:var(--text-button)] leading-[1.35]",
        small: "min-h-12 gap-2 rounded-xl px-3 py-1",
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
