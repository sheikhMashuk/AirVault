/**
 * Business details and site navigation in one place. The header, footer and call button
 * take their defaults from here, so most content changes happen in this file only.
 *
 * TODO(client): the project brief gives no ABN, phone number or email. The values marked
 * TODO below are placeholders; replace them with Advanced Air Parts' details before launch.
 */

/** A link in the header or footer. */
export interface NavItem {
  /** Visible link text. */
  label: string;
  /** Route path, e.g. "/shop". */
  to: string;
}

export interface PhoneNumber {
  /** How the number is shown, e.g. "(02) 5550 0142". */
  display: string;
  /** The tel: link that dials it. */
  href: string;
}

export interface Company {
  brandName: string;
  legalName: string;
  abn: string;
  address: {
    suburb: string;
    state: string;
    postcode: string;
    country: string;
  };
  phone: PhoneNumber;
  email: string;
  tagline: string;
  blurb: string;
}

export interface ProductCategory {
  label: string;
  slug: string;
}

export interface FooterColumn {
  title: string;
  links: NavItem[];
}

export const company: Company = {
  brandName: 'AirVault',
  legalName: 'Advanced Air Parts Pty Ltd',
  // TODO(client): registered 11-digit ABN.
  abn: '00 000 000 000',
  address: {
    suburb: 'Guildford',
    state: 'NSW',
    postcode: '2161',
    country: 'Australia',
  },
  // TODO(client): trade counter number. (02) 5550 xxxx is a range the ACMA reserves for
  // fictional use, so this placeholder can never ring a real business.
  phone: {
    display: '(02) 5550 0142',
    href: 'tel:+61255500142',
  },
  // TODO(client): orders inbox.
  email: 'orders@example.com',
  tagline: 'HVAC & refrigeration spare parts for licensed trades',
  blurb:
    'Residential, commercial and industrial HVAC spare parts, air filtration media, compressors, fan motors, run capacitors and refrigeration brassware for licensed Australian tradespeople.',
};

/** Primary navigation: the header's desktop bar and its mobile menu. */
export const mainNavLinks: NavItem[] = [
  { label: 'Shop parts', to: '/shop' },
  { label: 'Brands', to: '/brands' },
  { label: 'Trade accounts', to: '/trade-account' },
  { label: 'About', to: '/about' },
  { label: 'Contact', to: '/contact' },
];

/** Sign-in link, shown as a button in the header. */
export const accountLink: NavItem = { label: 'Trade login', to: '/login' };

/** Product ranges named in the project brief. */
export const productCategories: ProductCategory[] = [
  { label: 'HVAC spare parts', slug: 'hvac-spare-parts' },
  { label: 'Air filtration media', slug: 'air-filtration-media' },
  { label: 'Compressors', slug: 'compressors' },
  { label: 'Fan motors', slug: 'fan-motors' },
  { label: 'Run capacitors', slug: 'run-capacitors' },
  { label: 'Refrigeration brassware', slug: 'refrigeration-brassware' },
];

/** Link columns in the footer. */
export const footerColumns: FooterColumn[] = [
  {
    title: 'Shop',
    links: productCategories.map(({ label, slug }) => ({ label, to: `/shop?category=${slug}` })),
  },
  {
    title: 'Trade',
    links: [
      { label: 'Open a trade account', to: '/trade-account' },
      { label: 'Trade login', to: '/login' },
      { label: 'Delivery & dispatch', to: '/shipping' },
      { label: 'Returns', to: '/returns' },
    ],
  },
  {
    title: 'Company',
    links: [
      { label: 'About us', to: '/about' },
      { label: 'Contact', to: '/contact' },
      { label: 'FAQs', to: '/faq' },
      { label: 'Terms of trade', to: '/terms' },
      { label: 'Privacy policy', to: '/privacy' },
    ],
  },
];
