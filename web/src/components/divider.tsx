import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const dividerVariants = tv({
  variants: {
    variant: {
      default: "bg-border-primary",
    },
    orientation: {
      vertical: "h-full w-px",
      horizontal: "h-px w-full"
    },
  },
  defaultVariants: {
    variant: "default",
    orientation: "horizontal",
  },
});

interface DividerProps extends React.ComponentProps<"div">, VariantProps<typeof dividerVariants> {}

export default function Divider({ variant, orientation, className, ...props }: DividerProps) {
  return (
    <div
      className={dividerVariants({ variant, orientation, className })}
      {...props}
    />
  );
}