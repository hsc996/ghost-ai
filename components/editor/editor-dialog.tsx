"use client";

import type { ComponentProps, ReactNode } from "react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface EditorDialogProps extends ComponentProps<typeof Dialog> {
  title: string;
  description?: string;
  /** Footer actions, usually buttons. */
  footer?: ReactNode;
  /** Dialog body, rendered between the header and the footer. */
  children?: ReactNode;
}

/** Shared dialog layout for editor screens. */
export function EditorDialog({
  title,
  description,
  footer,
  children,
  ...props
}: EditorDialogProps) {
  return (
    <Dialog {...props}>
      <DialogContent className="rounded-3xl border border-surface-border bg-elevated p-6 text-copy-primary ring-0">
        <DialogHeader>
          <DialogTitle>{title}</DialogTitle>
          {description && (
            <DialogDescription className="text-copy-muted">
              {description}
            </DialogDescription>
          )}
        </DialogHeader>
        {children}
        {footer && (
          <DialogFooter className="-mx-6 -mb-6 rounded-b-3xl border-surface-border bg-surface px-6">
            {footer}
          </DialogFooter>
        )}
      </DialogContent>
    </Dialog>
  );
}
