import {
  useId,
  useLayoutEffect,
  useRef,
  type MouseEvent,
  type PointerEvent,
  type ReactNode,
} from 'react';
import { X } from 'lucide-react';
import { cn } from '@/lib/cn';

const sizes = {
  sm: 'max-w-sm',
  md: 'max-w-lg',
  lg: 'max-w-2xl',
};

export interface ModalProps {
  open: boolean;
  /** Runs for the close button, the Escape key and (by default) a backdrop click. */
  onClose: () => void;
  /** Heading; also the dialog's accessible name. */
  title: ReactNode;
  /** Supporting text under the title. */
  description?: ReactNode;
  /** Action row, usually Buttons. */
  footer?: ReactNode;
  size?: keyof typeof sizes;
  closeOnBackdropClick?: boolean;
  className?: string;
  children?: ReactNode;
}

/**
 * Accessible modal built on the native <dialog> element, so the browser traps focus,
 * makes the page behind inert, closes on Escape and returns focus to the trigger.
 *
 * It is controlled: pass `open`, and set it back to false in `onClose`.
 * The content only mounts while open, so a form inside starts fresh every time.
 * Put `data-autofocus` on the element that should receive focus when it opens.
 */
export default function Modal({
  open,
  onClose,
  title,
  description,
  footer,
  size = 'md',
  closeOnBackdropClick = true,
  className,
  children,
}: ModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pressStartedOnBackdrop = useRef(false);
  const titleId = useId();
  const descriptionId = useId();

  // Mirror `open` onto the <dialog> before the browser paints.
  useLayoutEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (open && !dialog.open) {
      dialog.showModal();
      dialog.querySelector<HTMLElement>('[data-autofocus]')?.focus();
    } else if (!open && dialog.open) {
      dialog.close();
    }
  }, [open]);

  // Runs after every close. If `open` is still true, the browser closed the dialog itself
  // (Escape key), so the parent must update its state. If the parent closed it, `open` is
  // already false and there is nothing to do.
  function handleClose() {
    if (open) onClose();
  }

  // A click on the ::backdrop is reported on the <dialog> element itself. Also checking where
  // the press started stops a text selection dragged out of the panel from closing the modal.
  function handlePointerDown(event: PointerEvent<HTMLDialogElement>) {
    pressStartedOnBackdrop.current = event.target === event.currentTarget;
  }

  function handleClick(event: MouseEvent<HTMLDialogElement>) {
    const clickedBackdrop = event.target === event.currentTarget;
    if (closeOnBackdropClick && clickedBackdrop && pressStartedOnBackdrop.current) {
      onClose();
    }
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      aria-describedby={description ? descriptionId : undefined}
      onClose={handleClose}
      onPointerDown={handlePointerDown}
      onClick={handleClick}
      className={cn(
        'm-auto max-h-[calc(100dvh-2rem)] w-[calc(100%-2rem)] overflow-hidden rounded-2xl bg-white p-0 text-slate-900 shadow-2xl',
        'backdrop:bg-brand-950/60 backdrop:backdrop-blur-sm',
        'transition duration-200 ease-out starting:scale-95 starting:opacity-0 motion-reduce:transition-none',
        sizes[size],
        className,
      )}
    >
      {open && (
        <div className="flex max-h-[calc(100dvh-2rem)] flex-col">
          <div className="flex shrink-0 items-start gap-4 border-b border-slate-200 px-5 py-4 sm:px-6">
            <div className="min-w-0 flex-1">
              <h2 id={titleId} className="text-lg font-semibold text-brand-950">
                {title}
              </h2>
              {description && (
                <p id={descriptionId} className="mt-1 text-sm text-slate-600">
                  {description}
                </p>
              )}
            </div>
            <button
              type="button"
              onClick={onClose}
              className="-m-1.5 inline-flex size-10 shrink-0 cursor-pointer items-center justify-center rounded-lg text-slate-500 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-2 focus-visible:outline-brand-600"
            >
              <X className="size-5" aria-hidden="true" />
              <span className="sr-only">Close</span>
            </button>
          </div>

          {children && (
            <div className="min-h-0 flex-1 overflow-y-auto px-5 py-5 sm:px-6">{children}</div>
          )}

          {footer && (
            <div className="flex shrink-0 flex-col-reverse gap-3 border-t border-slate-200 bg-slate-50 px-5 py-4 sm:flex-row sm:justify-end sm:px-6">
              {footer}
            </div>
          )}
        </div>
      )}
    </dialog>
  );
}
