import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';
import { company } from '@/config/site';
import StickyCallButton from './StickyCallButton';

describe('StickyCallButton', () => {
  it('dials the business phone number', () => {
    render(<StickyCallButton />);
    const link = screen.getByRole('link', { name: /call now/i });

    expect(link).toHaveAttribute('href', company.phone.href);
    expect(link).toHaveTextContent(company.phone.display);
  });

  it('uses the labels and number passed in', () => {
    render(
      <StickyCallButton
        phone={{ display: '(02) 5550 0199', href: 'tel:+61255500199' }}
        label="Phone orders"
        shortLabel="Call us"
      />,
    );
    const link = screen.getByRole('link', { name: /call us/i });

    expect(link).toHaveAttribute('href', 'tel:+61255500199');
    expect(link).toHaveTextContent('Phone orders');
    expect(link).toHaveTextContent('(02) 5550 0199');
  });
});
