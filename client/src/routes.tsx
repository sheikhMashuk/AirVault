import type { RouteObject } from 'react-router';
import MainLayout from '@/components/layout/MainLayout';
import HomePage from '@/pages/HomePage';
import NotFoundPage from '@/pages/NotFoundPage';
import PlaceholderPage from '@/pages/PlaceholderPage';
import UiKitPage from '@/pages/UiKitPage';

interface UpcomingPage {
  path: string;
  title: string;
  description: string;
}

/**
 * Routes whose real screens are built in later tasks. Each renders a placeholder for now,
 * so every header and footer link already lands on a page.
 */
const upcomingPages: UpcomingPage[] = [
  {
    path: 'shop',
    title: 'Shop parts',
    description: 'Browse HVAC and refrigeration parts by category, brand and part number.',
  },
  { path: 'brands', title: 'Brands', description: 'Shop parts by manufacturer.' },
  {
    path: 'trade-account',
    title: 'Trade accounts',
    description: 'Apply for a trade account to unlock trade pricing and on-account ordering.',
  },
  {
    path: 'about',
    title: 'About Advanced Air Parts',
    description: 'Who we are and the trades we supply from Guildford, NSW.',
  },
  {
    path: 'contact',
    title: 'Contact us',
    description: 'Call, email or visit the trade counter in Guildford, NSW.',
  },
  { path: 'login', title: 'Trade login', description: 'Sign in to your trade account.' },
  { path: 'cart', title: 'Your cart', description: 'Review your parts and check out.' },
  {
    path: 'shipping',
    title: 'Delivery & dispatch',
    description: 'Australia-wide dispatch with Australia Post and StarTrack.',
  },
  { path: 'returns', title: 'Returns', description: 'How to return or exchange a part.' },
  { path: 'faq', title: 'FAQs', description: 'Answers to common ordering and account questions.' },
  {
    path: 'terms',
    title: 'Terms of trade',
    description: 'The terms that apply to trade accounts and orders.',
  },
  {
    path: 'privacy',
    title: 'Privacy policy',
    description: 'How we collect and handle your information.',
  },
];

/** Route tree, shared by the browser router in main.tsx and the routing tests. */
export const routes: RouteObject[] = [
  {
    element: <MainLayout />,
    children: [
      { index: true, element: <HomePage /> },
      ...upcomingPages.map(({ path, title, description }) => ({
        path,
        element: <PlaceholderPage title={title} description={description} />,
      })),
      // Component showcase for development only; it is not registered in production builds.
      ...(import.meta.env.DEV ? [{ path: 'ui-kit', element: <UiKitPage /> }] : []),
      { path: '*', element: <NotFoundPage /> },
    ],
  },
];
