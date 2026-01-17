import type React from "react";
import { tv, type VariantProps } from "tailwind-variants";
import Text from "./text";
import Skeleton from "./skeleton";

export const badgeVariants = tv({
  base: "inline-flex justify-center items-center rounded",
  variants: {
    variant: {
      ghost: "bg-transparent border border-border-primary text-accent-paragraph"
    },
    size: {
      xs: "py-0.5 px-2",
			sm: "py-1 px-3",
    }
  },
  defaultVariants: {
    variant: "ghost",
    size: "sm",
  }
});

export const badgeTextVariants = tv({
  base: "text-xs",
  variants: {
    size: {
      xs: "text-xs",
			sm: "text-sm",
    }
  },
  defaultVariants: {
    size: "sm",
  }
});

export const badgeSkeletonVariants = tv({
  base: "rounded",
  variants: {
    size: {
      xs: "w-12 h-5.5",
			sm: "w-16 h-7.5",
    }
  },
  defaultVariants: {
    size: "sm"
  }
});

interface BadgeProps extends React.ComponentProps<"div">, VariantProps<typeof badgeVariants> {
  loading?: boolean;
}

export default function Badge({ className, children, variant, size, loading, ...props }: BadgeProps) {
  if (loading) {
    return (
      <Skeleton
        className={badgeSkeletonVariants({ size })}
      />
    );
  }
  
  return (
    <div
      className={badgeVariants({ variant, size, className })}
      {...props}
    >
      <Text className={badgeTextVariants({ size })}>
        {children}
      </Text>
    </div>
  );
}