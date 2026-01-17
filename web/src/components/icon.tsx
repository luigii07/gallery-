import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";

export const iconVariants = tv({
  base: "fill-white size-6",
  variants: {
    animate: {
      true: "animate-spin"
    }
  },
  defaultVariants: {
    animate: false
  }
});

interface IconProps extends React.ComponentProps<"svg">, VariantProps<typeof iconVariants> {
  svg: React.FC<React.ComponentProps<"svg">>;
}

export default function Icon({ svg: SvgComponent, className, animate, ...props }: IconProps) {
  return (
    <SvgComponent
      className={iconVariants({ animate, className })}
      {...props}
    />
  );
}