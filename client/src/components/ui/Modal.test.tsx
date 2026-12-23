import { act, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { useState } from 'react';
import { describe, expect, it, vi } from 'vitest';
import Modal, { type ModalProps } from './Modal';

function ModalHarness({ onClose = () => {}, ...props }: Partial<Omit<ModalProps, 'open'>>) {
  const [open, setOpen] = useState(true);

  return (
    <Modal
      open={open}
      onClose={() => {
        onClose();
        setOpen(false);
      }}
      title="Request a trade account"
      description="Demo form."
      footer={<button type="button">Send request</button>}
      {...props}
    >
      <label>
        Business name
        <input data-autofocus />
      </label>
    </Modal>
  );
}

describe('Modal', () => {
  it('renders nothing inside the dialog while closed', () => {
    const { container } = render(
      <Modal open={false} onClose={() => {}} title="Hidden title">
        Hidden body
      </Modal>,
    );

    expect(container.querySelector('dialog')).not.toHaveAttribute('open');
    expect(screen.queryByText('Hidden title')).not.toBeInTheDocument();
    expect(screen.queryByText('Hidden body')).not.toBeInTheDocument();
  });

  it('opens as a dialog named by its title, with description, content and footer', () => {
    render(<ModalHarness />);
    const dialog = screen.getByRole('dialog', { name: 'Request a trade account' });

    expect(dialog).toHaveAttribute('open');
    expect(dialog).toHaveAccessibleDescription('Demo form.');
    expect(screen.getByLabelText('Business name')).toBeInTheDocument();
    expect(screen.getByRole('button', { name: 'Send request' })).toBeInTheDocument();
  });

  it('focuses the element marked data-autofocus', () => {
    render(<ModalHarness />);

    expect(screen.getByLabelText('Business name')).toHaveFocus();
  });

  it('closes from the close button', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ModalHarness onClose={onClose} />);
    const dialog = screen.getByRole('dialog');

    await user.click(screen.getByRole('button', { name: 'Close' }));

    expect(onClose).toHaveBeenCalledOnce();
    expect(dialog).not.toHaveAttribute('open');
  });

  it('closes on a backdrop click but not on a click inside the panel', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ModalHarness onClose={onClose} />);

    await user.click(screen.getByText('Demo form.'));
    expect(onClose).not.toHaveBeenCalled();

    // Clicks on the ::backdrop are reported on the <dialog> element itself.
    await user.click(screen.getByRole('dialog'));
    expect(onClose).toHaveBeenCalledOnce();
  });

  it('ignores backdrop clicks when closeOnBackdropClick is false', async () => {
    const user = userEvent.setup();
    const onClose = vi.fn();
    render(<ModalHarness onClose={onClose} closeOnBackdropClick={false} />);

    await user.click(screen.getByRole('dialog'));

    expect(onClose).not.toHaveBeenCalled();
  });

  it('tells the parent when the browser closes it itself (Escape key)', () => {
    const onClose = vi.fn();
    render(<ModalHarness onClose={onClose} />);
    const dialog = screen.getByRole<HTMLDialogElement>('dialog');

    // On Escape the browser closes the <dialog> natively and then fires `close`.
    act(() => dialog.close());

    expect(onClose).toHaveBeenCalledOnce();
  });
});
