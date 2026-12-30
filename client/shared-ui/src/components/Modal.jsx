import { X } from 'lucide-react';
import { useEffect, useId, useRef } from 'react';

export default function Modal({ open, onClose, title, children, footer }) {
  const dialogRef = useRef(null);
  const titleId = useId();

  useEffect(() => {
    const dialog = dialogRef.current;
    if (open && !dialog.open) dialog.showModal();
    if (!open && dialog.open) dialog.close();
  }, [open]);

  function closeOnBackdrop(event) {
    if (event.target === dialogRef.current) onClose();
  }

  return (
    <dialog
      ref={dialogRef}
      aria-labelledby={titleId}
      onClose={onClose}
      onClick={closeOnBackdrop}
      className="m-auto w-[min(28rem,calc(100%-2rem))] rounded-xl bg-white text-ink shadow-2xl backdrop:bg-ink/60"
    >
      <div className="relative p-6">
        <h2 id={titleId} className="pr-10 text-xl">
          {title}
        </h2>
        <div className="mt-3 text-ink-soft">{children}</div>
        <div className="mt-6 flex flex-wrap justify-end gap-3">{footer}</div>
        <button
          type="button"
          aria-label="Close"
          onClick={onClose}
          className="absolute top-4 right-4 grid size-10 place-items-center rounded-lg hover:bg-steel-100"
        >
          <X className="size-5" aria-hidden="true" />
        </button>
      </div>
    </dialog>
  );
}
