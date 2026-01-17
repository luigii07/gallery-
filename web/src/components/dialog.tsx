import * as DialogPrimitive from "@radix-ui/react-dialog";
import { twMerge } from "tailwind-merge";
import Card from "./card";
import type React from "react";
import Text from "./text";
import ButtonIcon from "./button-icon";
import { XIcon } from "../assets/assets";
import Divider from "./divider";

export const Dialog = DialogPrimitive.Dialog;

export const DialogTrigger = DialogPrimitive.Trigger;

export const DialogClose = DialogPrimitive.Close;

export function DialogOverlay({ className, ...props }: React.ComponentProps<typeof DialogPrimitive.Overlay>) {
  return (
    <DialogPrimitive.Overlay
      className={twMerge(`
        fixed z-50 inset-0 bg-background-secondary/60 backdrop-blur-sm
        data-[state=open]:animate-in
        data-[state=open]:fade-in-0
        data-[state=closed]:animate-out
        data-[state=closed]:fade-out-0
      `, className)}
      {...props}
    />
  );
}

export function DialogContent({ children, className, ...props }: React.ComponentProps<typeof DialogPrimitive.Content>) {
  return (
    <DialogPrimitive.Portal>
      <DialogOverlay />
      <DialogPrimitive.Content
        className={twMerge(`
          fixed z-60 top-[50%] left-[50%] -translate-[50%] w-full max-w-lg
          data-[state=open]:animate-in
          data-[state=open]:fade-in-0
          data-[state=open]:slide-in-from-bottom-[48%]
          data-[state=closed]:animate-out
          data-[state=closed]:fade-out-0
          data-[state=closed]:slide-out-to-bottom-[48%]
        `, className)}
        {...props}
      >
        <Card variant="primary" size="lg">
          {children}
        </Card>
      </DialogPrimitive.Content>
    </DialogPrimitive.Portal>
  );
}

export function DialogHeader({ className, children, ...props }: React.ComponentProps<"header">) {
  return (
    <>
      <header
        className={twMerge("flex justify-between items-center gap-3", className)}
        {...props}
      >
        <DialogPrimitive.Title>
          <Text variant="heading-medium" className="flex-1">
            {children}
          </Text>
        </DialogPrimitive.Title>

        <DialogClose asChild>
          <ButtonIcon icon={XIcon} variant="ghost" />
        </DialogClose>
      </header>
      <Divider className="mt-2.5 mb-5" />
    </>
  );
}

export function DialogBody({ children, ...props }: React.ComponentProps<"div">) {
  return (
    <div {...props}>{children}</div>
  );
}

export function DialogFooter({ children, ...props }: React.ComponentProps<"div">) {
  return (
    <div {...props}>
      <Divider className="mt-5 mb-2.5" />
      <footer className="flex justify-end items-center gap-3">
        {children}
      </footer>
    </div>
  );
}