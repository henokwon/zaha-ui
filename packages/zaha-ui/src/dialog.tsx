'use client';
import React, { useEffect, useId, useRef, type ReactNode } from 'react';

export type DialogProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  title: string;
  description?: string;
  children: ReactNode;
  className?: string;
  closeLabel?: string;
};

/** A controlled modal using the browser's native focus and inert behavior. */
export function Dialog({ open, onOpenChange, title, description, children, className, closeLabel = 'Close dialog' }: DialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const titleId = useId();
  const descriptionId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open && !dialog.open) dialog.showModal();
    else if (!open && dialog.open) dialog.close();
  }, [open]);

  return <dialog
    ref={dialogRef}
    className={['zaha-dialog', className].filter(Boolean).join(' ')}
    aria-labelledby={titleId}
    aria-describedby={description ? descriptionId : undefined}
    onCancel={event => { event.preventDefault(); onOpenChange(false); }}
    onClose={() => { if (open) onOpenChange(false); }}
    onClick={event => { if (event.target === event.currentTarget) onOpenChange(false); }}
  >
    <div className="zaha-dialog-content">
      <div className="zaha-dialog-header"><h2 id={titleId}>{title}</h2><button type="button" className="zaha-dialog-close" onClick={() => onOpenChange(false)} aria-label={closeLabel}>×</button></div>
      {description && <p className="zaha-dialog-description" id={descriptionId}>{description}</p>}
      <div className="zaha-dialog-body">{children}</div>
    </div>
  </dialog>;
}