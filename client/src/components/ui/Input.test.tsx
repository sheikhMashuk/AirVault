import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it } from 'vitest';
import Input from './Input';

describe('Input', () => {
  it('connects its label to the field', () => {
    render(<Input label="Business name" name="businessName" />);

    expect(screen.getByLabelText('Business name')).toHaveAttribute('name', 'businessName');
  });

  it('describes the field with its hint and error, and marks it invalid', () => {
    render(<Input label="ABN" hint="Found on your ABN registration." error="Enter all 11 digits." />);
    const field = screen.getByLabelText('ABN');

    expect(field).toHaveAttribute('aria-invalid', 'true');
    expect(field).toHaveAccessibleDescription('Found on your ABN registration. Enter all 11 digits.');
  });

  it('is not marked invalid without an error', () => {
    render(<Input label="ABN" hint="Found on your ABN registration." />);

    expect(screen.getByLabelText('ABN')).not.toHaveAttribute('aria-invalid');
  });

  it('passes type, required and other input props through', () => {
    render(<Input label="Email" type="email" required placeholder="you@company.com.au" />);
    const field = screen.getByRole('textbox', { name: 'Email' });

    expect(field).toHaveAttribute('type', 'email');
    expect(field).toBeRequired();
    expect(field).toHaveAttribute('placeholder', 'you@company.com.au');
  });

  it('accepts typing', async () => {
    const user = userEvent.setup();
    render(<Input label="Search parts" type="search" />);
    const field = screen.getByRole('searchbox', { name: 'Search parts' });

    await user.type(field, 'run capacitor');

    expect(field).toHaveValue('run capacitor');
  });

  it('keeps a visually hidden label available to screen readers', () => {
    render(<Input label="Search parts" hideLabel />);

    expect(screen.getByText('Search parts')).toHaveClass('sr-only');
    expect(screen.getByLabelText('Search parts')).toBeInTheDocument();
  });
});
