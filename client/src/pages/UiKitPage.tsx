import { useState, type FormEvent, type ReactNode } from 'react';
import { ArrowRight, Mail, Phone, Search, ShoppingCart, Trash2 } from 'lucide-react';
import { Link } from 'react-router';
import Container from '@/components/layout/Container';
import Button from '@/components/ui/Button';
import Input from '@/components/ui/Input';
import Modal from '@/components/ui/Modal';

function Section({
  title,
  description,
  children,
}: {
  title: string;
  description?: string;
  children: ReactNode;
}) {
  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs sm:p-8">
      <h2 className="text-xl font-bold text-brand-950">{title}</h2>
      {description && <p className="mt-1 text-sm text-slate-600">{description}</p>}
      <div className="mt-6 space-y-6">{children}</div>
    </section>
  );
}

function Row({ label, children }: { label: string; children: ReactNode }) {
  return (
    <div>
      <h3 className="mb-3 text-xs font-semibold tracking-wider text-slate-500 uppercase">{label}</h3>
      <div className="flex flex-wrap items-center gap-3">{children}</div>
    </div>
  );
}

/**
 * Development-only showcase of the shared components (route: /ui-kit).
 * It is not registered in production builds.
 */
export default function UiKitPage() {
  const [tradeModalOpen, setTradeModalOpen] = useState(false);
  const [confirmModalOpen, setConfirmModalOpen] = useState(false);

  function handleTradeRequest(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // Demo only: nothing is sent.
    setTradeModalOpen(false);
  }

  return (
    <div className="bg-slate-50">
      <title>UI kit | AirVault</title>
      <Container className="space-y-8 py-10 sm:py-14">
        <div>
          <p className="text-sm font-semibold text-brand-600">Development only</p>
          <h1 className="mt-1 text-3xl font-bold tracking-tight text-brand-950">AirVault UI kit</h1>
          <p className="mt-2 max-w-2xl text-slate-600">
            The shared components from task 2. The header, footer and call button around this page
            are the live layout components, so resize the window to check them on mobile and desktop.
          </p>
        </div>

        <Section
          title="Button"
          description="Variants, sizes, icons and states. Medium and large meet the 44px touch-target size."
        >
          <Row label="Variants">
            <Button>Primary</Button>
            <Button variant="accent" leftIcon={<Phone aria-hidden="true" />}>
              Call to order
            </Button>
            <Button variant="secondary">Secondary</Button>
            <Button variant="ghost">Ghost</Button>
            <Button variant="danger" leftIcon={<Trash2 aria-hidden="true" />}>
              Remove
            </Button>
          </Row>
          <Row label="Sizes">
            <Button size="sm">Small</Button>
            <Button>Medium</Button>
            <Button size="lg" rightIcon={<ArrowRight aria-hidden="true" />}>
              Large
            </Button>
          </Row>
          <Row label="States">
            <Button loading>Saving quote</Button>
            <Button disabled>Disabled</Button>
            <Button
              as={Link}
              to="/cart"
              variant="secondary"
              leftIcon={<ShoppingCart aria-hidden="true" />}
            >
              Link styled as a button
            </Button>
          </Row>
          <Row label="Full width">
            <Button variant="accent" fullWidth>
              Add to cart
            </Button>
          </Row>
        </Section>

        <Section
          title="Input"
          description="Labels, hints, errors, required fields and icons. Text is 16px on phones so iOS does not zoom in."
        >
          <div className="grid gap-6 sm:grid-cols-2">
            <Input
              label="Business name"
              name="businessName"
              placeholder="e.g. Coolflow Mechanical"
              autoComplete="organization"
              required
            />
            <Input
              label="Email"
              type="email"
              name="email"
              placeholder="you@company.com.au"
              autoComplete="email"
              hint="Order confirmations go here."
              leadingIcon={<Mail />}
            />
            <Input
              label="ABN"
              name="abn"
              inputMode="numeric"
              defaultValue="12 345"
              error="Enter all 11 digits of your ABN."
            />
            <Input
              label="Search parts"
              type="search"
              name="q"
              placeholder="Part number or keyword"
              leadingIcon={<Search />}
            />
            <Input label="Mobile" type="tel" name="mobile" placeholder="04xx xxx xxx" autoComplete="tel" />
            <Input
              label="Account number"
              name="account"
              defaultValue="AV-10293"
              hint="Assigned once your trade account is approved."
              disabled
            />
          </div>
        </Section>

        <Section
          title="Modal"
          description="Native dialog: focus stays inside, Escape or a backdrop click closes it, and the page behind does not scroll."
        >
          <Row label="Examples">
            <Button onClick={() => setTradeModalOpen(true)}>Open form modal</Button>
            <Button variant="secondary" onClick={() => setConfirmModalOpen(true)}>
              Open confirm modal
            </Button>
          </Row>
        </Section>
      </Container>

      <Modal
        open={tradeModalOpen}
        onClose={() => setTradeModalOpen(false)}
        title="Request a trade account"
        description="Demo form: submitting just closes the modal."
        footer={
          <>
            <Button variant="secondary" onClick={() => setTradeModalOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" form="trade-request-form">
              Send request
            </Button>
          </>
        }
      >
        <form id="trade-request-form" className="grid gap-4" onSubmit={handleTradeRequest}>
          <Input
            label="Business name"
            name="businessName"
            autoComplete="organization"
            required
            data-autofocus
          />
          <Input label="Refrigerant handling licence" name="licence" hint="Your ARC licence number." />
          <Input label="Email" type="email" name="email" autoComplete="email" required />
        </form>
      </Modal>

      <Modal
        open={confirmModalOpen}
        onClose={() => setConfirmModalOpen(false)}
        size="sm"
        title="Remove this item?"
        footer={
          <>
            <Button variant="secondary" onClick={() => setConfirmModalOpen(false)}>
              Keep it
            </Button>
            <Button variant="danger" onClick={() => setConfirmModalOpen(false)}>
              Remove
            </Button>
          </>
        }
      >
        <p className="text-sm text-slate-600">The compressor will be removed from your cart.</p>
      </Modal>
    </div>
  );
}
