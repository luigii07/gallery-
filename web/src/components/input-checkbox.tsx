import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import Icon from "./icon";
import { CheckIcon } from "../assets/assets";

export const inputCheckboxWrapperVariants = tv({
  base: "inline-flex justify-center items-center relative group",
  variants: {
    disabled: {
      true: "pointer-events-none opacity-80",
    }
  },
  defaultVariants: {
    disabled: false,
  },
});

export const inputCheckboxVariants = tv({
  base: "appearance-none peer rounded flex justify-center items-center cursor-pointer",
  variants: {
    variant: {
      default: `
        border-2 border-solid
      border-border-primary hover:border-border-active
      checked:border-accent-brand checked:bg-accent-brand
      group-hover:checked:border-accent-brand-light group-hover:checked:bg-accent-brand-light
      `
    },
    size: {
      sm: "size-3.5",
      md: "size-5",
    }
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

export const inputCheckboxIconVariants = tv({
  base: "absolute top-1/2 left-1/2 -translate-1/2 cursor-pointer fill-white",
  variants: {
    variant: {
      default: "hidden peer-checked:block"
    },
    size: {
      sm: "size-3",
      md: "size-4",
    }
  },
  defaultVariants: {
    variant: "default",
    size: "md",
  },
});

interface InputCheckboxProps extends Omit<React.ComponentProps<"input">, "size">, VariantProps<typeof inputCheckboxVariants> { }

export default function InputCheckbox({ variant, size, disabled, className, ...props }: InputCheckboxProps) {
  return (
    <label
      className={inputCheckboxWrapperVariants({ disabled, className })}
    >
      <input
        type="checkbox"
        className={inputCheckboxVariants({ variant, size })}
        {...props}
      />
      <Icon
        svg={CheckIcon}
        className={inputCheckboxIconVariants({ variant })}
      />
    </label>
  );
}