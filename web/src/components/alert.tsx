import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import Text from "./text";

export const alertVariants = tv({
  base: "py-3 px-5 rounded-lg",
  variants: {
    variant: {
      info: "bg-accent-brand/10"
    }
  },
  defaultVariants: {
    variant: "info"
  }
})

interface AlertProps extends React.ComponentProps<"div">, VariantProps<typeof alertVariants> { }

export default function Alert({ variant, className, children, ...props }: AlertProps) {
  return (
    <div
      role="alert"
      className={alertVariants({ variant, className })}
      {...props}
    >
      <Text variant="paragraph-medium">
        {children}
      </Text>
    </div>
  );
}