import React from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const containerVariants = tv({
  base: "mx-auto",
  variants: {
    size: {
      "lg": "max-w-5xl"
    }
  },
  defaultVariants: {
    size: "lg"
  }
});

interface ContainerProps extends React.ComponentProps<"div">, VariantProps<typeof containerVariants> {
  as?: keyof React.JSX.IntrinsicElements;
}

export default function Container({ as = "div", children, className, size, ...props }: ContainerProps) {
  return React.createElement(
    as,
    {
      className: containerVariants({ size, className }),
      ...props
    },
    children
  )
}