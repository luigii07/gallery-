import { tv, type VariantProps } from "tailwind-variants";

export const skeletonVariants = tv({
  base: "animate-pulse bg-background-secondary pointer-events-none",
  variants: {
    size: {
      sm: "rounded-sm",
      lg: "rounded-lg",
      full: "rounded-full",
    }
  },
  defaultVariants: {
    size: "lg"
  }
});

interface SkeletonProps extends React.ComponentProps<"div">, VariantProps<typeof skeletonVariants> { }

export default function Skeleton({ size, className, ...props }: SkeletonProps) {
  return (
    <div
      className={skeletonVariants({ size, className })}
      {...props}
    />
  );
}