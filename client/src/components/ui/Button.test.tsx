import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { Link, MemoryRouter } from 'react-router';
import { describe, expect, it, vi } from 'vitest';
import Button from './Button';

describe('Button', () => {
  it('renders its label as a button that does not submit forms by default', () => {
    render(<Button>Add to cart</Button>);

    expect(screen.getByRole('button', { name: 'Add to cart' })).toHaveAttribute('type', 'button');
  });

  it('calls onClick when pressed', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(<Button onClick={onClick}>Save</Button>);

    await user.click(screen.getByRole('button', { name: 'Save' }));

    expect(onClick).toHaveBeenCalledOnce();
  });

  it('is disabled and marked busy while loading', async () => {
    const user = userEvent.setup();
    const onClick = vi.fn();
    render(
      <Button loading onClick={onClick}>
        Saving
      </Button>,
    );
    const button = screen.getByRole('button', { name: 'Saving' });

    await user.click(button);

    expect(button).toBeDisabled();
    expect(button).toHaveAttribute('aria-busy', 'true');
    expect(onClick).not.toHaveBeenCalled();
  });

  it('renders as a router link with as={Link}', () => {
    render(
      <MemoryRouter>
        <Button as={Link} to="/shop">
          Shop parts
        </Button>
      </MemoryRouter>,
    );
    const link = screen.getByRole('link', { name: 'Shop parts' });

    expect(link).toHaveAttribute('href', '/shop');
    expect(link).not.toHaveAttribute('type');
  });

  it('lets className override its default classes', () => {
    render(<Button className="px-10">Wide</Button>);
    const button = screen.getByRole('button', { name: 'Wide' });

    expect(button).toHaveClass('px-10');
    expect(button).not.toHaveClass('px-5');
  });
});
