import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import Text from "./text";
import Icon from "./icon";
import { SpinnerIcon } from "../assets/assets";

export const buttonVariants = tv({
  base: "inline-flex justify-center items-center gap-1 cursor-pointer rounded transition",
  variants: {
    variant: {
      primary: "bg-accent-brand hover:bg-accent-brand-light",
      secondary: "bg-background-secondary hover:bg-background-tertiary",
      destructive: "bg-background-secondary hover:bg-background-tertiary",
      ghost: "bg-transparent border border-solid border-border-primary text-accent-paragraph hover:border-background-secondary",
    },
    size: {
      sm: "h-7 py-1 px-3",
      md: "h-10 py-2 px-3",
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
    disabled: false,
    handling: false
  }
});

export const buttonTextVariants = tv({
  variants: {
    variant: {
      primary: "text-label-inverse",
      secondary: "text-label",
      destructive: "text-accent-red",
      ghost: "text-accent-paragraph",
    },
    size: {
      sm: "text-sm",
      md: "text-base",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  }
});

export const buttonIconVariants = tv({
  variants: {
    variant: {
      primary: "fill-label-inverse",
      secondary: "fill-label",
      destructive: "fill-accent-red",
      ghost: "fill-accent-paragraph",
    },
    size: {
      sm: "size-4",
      md: "size-6",
    },
    handling: {
      true: "size-4",
    },
  },
  defaultVariants: {
    variant: "primary",
    size: "md",
  }
});

interface ButtonProps extends React.ComponentProps<"button">, VariantProps<typeof buttonVariants> {
  icon?: React.ComponentProps<typeof Icon>["svg"];
}

export default function Button({ icon, type = "button", children, variant, size, handling, disabled, className, ...props }: ButtonProps) {
  return (
    <button
      type={type}
      className={buttonVariants({ variant, size, handling, disabled, className })}
      disabled={disabled}
      {...props}
    >
      <Text
        variant="label-medium"
        className={buttonTextVariants({ variant, size })}
      >
        {children}
      </Text>
      
      {(icon || handling) && (
        <Icon
          svg={handling ? SpinnerIcon : icon!}
          animate={handling}
          className={buttonIconVariants({ variant, size, handling })}
        />
      )}
    </button>
  );
}