import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import Icon from "./icon";
import { SpinnerIcon } from "../assets/assets";

export const buttonIconVariants = tv({
  base: "inline-flex justify-center items-center cursor-pointer transition",
  variants: {
    variant: {
      primary: "bg-accent-brand hover:bg-accent-brand-light",
      secondary: "bg-background-secondary hover:bg-background-tertiary",
      ghost: "bg-transparent hover:bg-border-primary/50",
    },
    size: {
      md: "size-10 p-2 rounded",
    },
    handling: {
      true: "pointer-events-none"
    },
    disabled: {
      true: "pointer-events-none opacity-50"
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
    handling: false,
    disabled: false
  },
});

export const buttonIconIconVariants = tv({
  variants: {
    variant: {
      primary: "fill-white",
      secondary: "fill-white",
      ghost: "fill-white",
    },
    size: {
      md: "size-6",
    },
    handling: {
      true: "size-5",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
    disabled: false,
    handling: false,
  },
});

interface ButtonIconProps extends React.ComponentProps<"button">, VariantProps<typeof buttonIconVariants> {
  icon: React.ComponentProps<typeof Icon>["svg"];
}

export default function ButtonIcon({ icon, variant, size, handling, disabled, className, ...props }: ButtonIconProps) {
  return (
    <button
      className={buttonIconVariants({ variant, size, handling, disabled, className })}
      {...props}
    >
      <Icon
        className={buttonIconIconVariants({ variant, size, handling })}
        svg={handling ? SpinnerIcon : icon}
        animate={handling}
      />
    </button>
  );
}