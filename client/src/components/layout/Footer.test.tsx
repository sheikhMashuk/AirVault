import { render, screen, within } from '@testing-library/react';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import { company } from '@/config/site';
import Footer, { type FooterProps } from './Footer';

function renderFooter(props: FooterProps = {}) {
  return render(
    <MemoryRouter>
      <Footer {...props} />
    </MemoryRouter>,
  );
}

describe('Footer', () => {
  it('shows the legal entity, ABN, year and Guildford address', () => {
    renderFooter();
    const footer = screen.getByRole('contentinfo');
    const year = new Date().getFullYear();

    expect(
      within(footer).getByText(
        `© ${year} Advanced Air Parts Pty Ltd · ABN ${company.abn} · Guildford NSW 2161`,
      ),
    ).toBeInTheDocument();
    expect(within(footer).getByText('Guildford NSW 2161, Australia')).toBeInTheDocument();
  });

  it('links the phone number and email address', () => {
    renderFooter();

    expect(screen.getByRole('link', { name: company.phone.display })).toHaveAttribute(
      'href',
      company.phone.href,
    );
    expect(screen.getByRole('link', { name: company.email })).toHaveAttribute(
      'href',
      `mailto:${company.email}`,
    );
  });

  it('renders the link columns passed in', () => {
    renderFooter({ columns: [{ title: 'Trade', links: [{ label: 'Trade login', to: '/login' }] }] });
    const nav = screen.getByRole('navigation', { name: 'Footer' });

    expect(within(nav).getByRole('heading', { name: 'Trade' })).toBeInTheDocument();
    expect(within(nav).getByRole('link', { name: 'Trade login' })).toHaveAttribute('href', '/login');
  });
});
