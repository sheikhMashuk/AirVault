import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { MemoryRouter } from 'react-router';
import { describe, expect, it } from 'vitest';
import Header, { type HeaderProps } from './Header';

const links = [
  { label: 'Shop parts', to: '/shop' },
  { label: 'Brands', to: '/brands' },
];

function renderHeader(props: HeaderProps = {}, { route = '/' }: { route?: string } = {}) {
  return render(
    <MemoryRouter initialEntries={[route]}>
      <Header links={links} {...props} />
    </MemoryRouter>,
  );
}

describe('Header', () => {
  it('renders the logo and the navigation links passed in', () => {
    renderHeader();
    const nav = screen.getByRole('navigation', { name: 'Main' });

    expect(screen.getByRole('link', { name: /airvault/i })).toHaveAttribute('href', '/');
    expect(within(nav).getAllByRole('link')).toHaveLength(2);
    expect(within(nav).getByRole('link', { name: 'Shop parts' })).toHaveAttribute('href', '/shop');
    expect(within(nav).getByRole('link', { name: 'Brands' })).toHaveAttribute('href', '/brands');
  });

  it('marks the link for the current page', () => {
    renderHeader({}, { route: '/brands' });
    const nav = screen.getByRole('navigation', { name: 'Main' });

    expect(within(nav).getByRole('link', { name: 'Brands' })).toHaveAttribute('aria-current', 'page');
    expect(within(nav).getByRole('link', { name: 'Shop parts' })).not.toHaveAttribute('aria-current');
  });

  it('opens the mobile menu and closes it after a link is chosen', async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole('button', { name: 'Open menu' });

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Main menu' })).not.toBeInTheDocument();

    await user.click(toggle);

    expect(toggle).toHaveAttribute('aria-expanded', 'true');
    expect(toggle).toHaveAccessibleName('Close menu');
    const menu = screen.getByRole('navigation', { name: 'Main menu' });

    await user.click(within(menu).getByRole('link', { name: 'Brands' }));

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(screen.queryByRole('navigation', { name: 'Main menu' })).not.toBeInTheDocument();
  });

  it('closes the mobile menu with Escape and returns focus to the menu button', async () => {
    const user = userEvent.setup();
    renderHeader();
    const toggle = screen.getByRole('button', { name: 'Open menu' });

    await user.click(toggle);
    await user.keyboard('{Escape}');

    expect(toggle).toHaveAttribute('aria-expanded', 'false');
    expect(toggle).toHaveFocus();
  });

  it('labels the cart with its item count', () => {
    renderHeader({ cartCount: 3 });

    expect(screen.getByRole('link', { name: 'Cart, 3 items' })).toHaveAttribute('href', '/cart');
  });
});
