import { Button, company, Input, Modal } from '@airvault/shared-ui';
import { useState } from 'react';

export default function PartEnquiry() {
  const [open, setOpen] = useState(false);
  const [error, setError] = useState('');

  function close() {
    setOpen(false);
    setError('');
  }

  function handleSubmit(event) {
    event.preventDefault();
    const form = event.currentTarget;
    const { part, unit } = Object.fromEntries(new FormData(form));

    if (!part.trim()) {
      setError('Enter the part name or number.');
      form.elements.part.focus();
      return;
    }

    const subject = encodeURIComponent(`Part enquiry: ${part}`);
    const body = encodeURIComponent(
      `Please send me the price and availability.\r\n\r\nPart: ${part}\r\nUnit: ${unit}`,
    );
    window.location.href = `mailto:${company.email}?subject=${subject}&body=${body}`;
    form.reset();
    close();
  }

  return (
    <>
      <Button variant="secondary" onClick={() => setOpen(true)}>
        Ask about a part
      </Button>
      <Modal
        open={open}
        onClose={close}
        title="Ask about a part"
        footer={
          <Button type="submit" form="part-enquiry">
            Write the email
          </Button>
        }
      >
        <p>This opens your email app with the details filled in.</p>
        <form id="part-enquiry" noValidate onSubmit={handleSubmit} className="mt-5 space-y-5">
          <Input label="Part name or number" name="part" error={error} />
          <Input
            label="Unit make and model"
            name="unit"
            hint="Printed on the rating plate of the unit"
          />
        </form>
      </Modal>
    </>
  );
}
