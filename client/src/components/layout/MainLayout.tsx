import { Outlet, ScrollRestoration } from 'react-router';
import Footer from './Footer';
import Header from './Header';
import StickyCallButton from './StickyCallButton';

/**
 * Page shell shared by every route: skip link, header, page content, footer and the
 * floating call button.
 */
export default function MainLayout() {
  return (
    <div className="flex min-h-dvh flex-col">
      <a
        href="#main-content"
        className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-50 focus:rounded-lg focus:bg-white focus:px-4 focus:py-2.5 focus:text-sm focus:font-semibold focus:text-brand-900 focus:shadow-lg focus:outline-2 focus:outline-brand-600"
      >
        Skip to main content
      </a>
      <Header />
      <main id="main-content" tabIndex={-1} className="flex-1 focus:outline-hidden">
        <Outlet />
      </main>
      <Footer />
      <StickyCallButton />
      <ScrollRestoration />
    </div>
  );
}
