import { render, screen } from '@testing-library/react';
import { createMemoryRouter } from 'react-router';
import { RouterProvider } from 'react-router/dom';
import { describe, expect, it } from 'vitest';
import { accountLink, footerColumns, mainNavLinks } from '@/config/site';
import { routes } from './routes';

function renderRoute(path: string) {
  const router = createMemoryRouter(routes, { initialEntries: [path] });
  return render(<RouterProvider router={router} />);
}

// Every path the header and footer link to (query strings removed).
const linkedPaths = [
  ...new Set(
    [...mainNavLinks, accountLink, ...footerColumns.flatMap((column) => column.links)].map(
      (link) => new URL(link.to, 'http://localhost').pathname,
    ),
  ),
];

describe('routes', () => {
  it('wraps pages in the shared layout', async () => {
    renderRoute('/');

    expect(await screen.findByRole('heading', { level: 1 })).toBeInTheDocument();
    expect(screen.getByRole('banner')).toBeInTheDocument();
    expect(screen.getByRole('main')).toBeInTheDocument();
    expect(screen.getByRole('contentinfo')).toBeInTheDocument();
    expect(screen.getByRole('link', { name: /call now/i })).toBeInTheDocument();
  });

  it.each(linkedPaths)('has a page for the linked path %s', async (path) => {
    renderRoute(path);

    const heading = await screen.findByRole('heading', { level: 1 });
    expect(heading).not.toHaveTextContent('Page not found');
  });

  it('shows the not-found page for unknown paths', async () => {
    renderRoute('/no-such-page');

    expect(
      await screen.findByRole('heading', { level: 1, name: 'Page not found' }),
    ).toBeInTheDocument();
  });
});
