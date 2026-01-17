import type React from "react";
import { twMerge } from "tailwind-merge";

export default function MainContent({ children, className, ...props }: React.ComponentProps<"main">) {
  return (
    <main
      className={twMerge("mt-20 pb-20 px-4", className)}
      {...props}
    >
      {children}
    </main>
  );
}