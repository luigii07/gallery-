import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import Text from "./text";
import Icon from "./icon";

export const inputTextContainerVariants = tv({
  base: "flex flex-col gap-1",
});

export const inputTextWrapperVariants = tv({
  base: "flex items-center gap-3 bg-transparent border border-border-primary focus-within:border-border-active rounded transition",
  variants: {
    size: {
      md: "h-10 py-2 px-3"
    },
    validationError: {
      true: "border-accent-red focus-within:border-accent-red"
    },
    disabled: {
      true: "pointer-events-none",
    },
  },
  defaultVariants: {
    size: "md",
    disabled: false,
    validationError: false,
  }
});

export const inputTextVariants = tv({
  base: "flex-1 appearance-none outline-none bg-transparent placeholder:text-placeholder text-accent-paragraph",
});

export const inputTextIconVariants = tv({
  base: "fill-placeholder",
  variants: {
    size: {
      md: "size-6",
    },
  },
  defaultVariants: {
    size: "md",
  },
});

interface InputTextProps extends Omit<React.ComponentProps<"input">, "size" | "disabled">, VariantProps<typeof inputTextWrapperVariants> {
  icon?: React.ComponentProps<typeof Icon>["svg"];
  error?: string;
}

export default function InputText({ icon, error, type = "text", size, disabled, className, validationError, ...props }: InputTextProps) {
  return (
    <label className={inputTextContainerVariants({ className })}>
      <div className={inputTextWrapperVariants({ size, disabled, validationError: validationError || !!error })}>
        {icon && (
          <Icon svg={icon} className={inputTextIconVariants({ size })} />
        )}

        <input
          type={type}
          className={inputTextVariants()}
          disabled={disabled}
          {...props}
        />
      </div>

      {error && (
        <Text variant="label-small" className="text-accent-red">
          {error}
        </Text>
      )}
    </label>
  );
}