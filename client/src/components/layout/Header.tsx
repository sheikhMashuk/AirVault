import { useEffect, useId, useRef, useState } from 'react';
import { Menu, Phone, ShoppingCart, Truck, User, X } from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router';
import Button from '@/components/ui/Button';
import {
  accountLink as defaultAccountLink,
  company,
  mainNavLinks,
  type NavItem,
  type PhoneNumber,
} from '@/config/site';
import { cn } from '@/lib/cn';
import Container from './Container';
import Logo from './Logo';

const iconButtonClass =
  'relative inline-flex size-11 cursor-pointer items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-brand-600';

const desktopLinkClass =
  'rounded-lg px-3 py-2 text-[0.9375rem] font-medium text-slate-700 transition-colors hover:bg-slate-100 hover:text-brand-900 focus-visible:outline-2 focus-visible:outline-brand-600 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-700';

const mobileLinkClass =
  'flex min-h-12 items-center rounded-lg px-3 text-base font-medium text-slate-800 hover:bg-slate-100 focus-visible:outline-2 focus-visible:outline-brand-600 aria-[current=page]:bg-brand-50 aria-[current=page]:text-brand-700';

export interface HeaderProps {
  /** Primary navigation links. */
  links?: NavItem[];
  /** Sign-in link, shown as a button. */
  accountLink?: NavItem;
  /** Number shown in the utility bar. */
  phone?: PhoneNumber;
  /** Items in the cart; a badge shows when above 0. */
  cartCount?: number;
}

/**
 * Responsive site header.
 *
 * - Desktop (1024px and up): navy utility bar, then logo, inline navigation, cart and trade login.
 * - Tablet and mobile: menu button, logo and cart; the menu button opens a full-width panel.
 *
 * The utility bar scrolls away; the main bar stays pinned to the top of the viewport.
 */
export default function Header({
  links = mainNavLinks,
  accountLink = defaultAccountLink,
  phone = company.phone,
  cartCount = 0,
}: HeaderProps) {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuButtonRef = useRef<HTMLButtonElement>(null);
  const menuId = useId();

  // Close the mobile menu after any navigation, including the browser's back/forward buttons.
  const { pathname } = useLocation();
  const [menuPathname, setMenuPathname] = useState(pathname);
  if (pathname !== menuPathname) {
    setMenuPathname(pathname);
    setMenuOpen(false);
  }

  // Escape closes the mobile menu and puts focus back on its button.
  useEffect(() => {
    if (!menuOpen) return undefined;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === 'Escape') {
        setMenuOpen(false);
        menuButtonRef.current?.focus();
      }
    }

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);
  const cartLabel =
    cartCount > 0 ? `Cart, ${cartCount} ${cartCount === 1 ? 'item' : 'items'}` : 'Cart';

  return (
    // md:-top-9 sticks the header 36px above the viewport, so the utility bar scrolls away
    // while the main bar stays visible.
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/90 backdrop-blur-md md:-top-9">
      <div className="hidden h-9 bg-brand-950 text-brand-100 md:block">
        <Container className="flex h-full items-center justify-between gap-6 text-xs">
          <p className="truncate">
            {`${company.tagline} · ${company.address.suburb} ${company.address.state} ${company.address.postcode}`}
          </p>
          <div className="flex shrink-0 items-center gap-5">
            <Link to="/shipping" className="inline-flex items-center gap-1.5 hover:text-white">
              <Truck className="size-3.5" aria-hidden="true" />
              Australia-wide dispatch
            </Link>
            <a
              href={phone.href}
              className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-accent-300"
            >
              <Phone className="size-3.5" aria-hidden="true" />
              {phone.display}
            </a>
          </div>
        </Container>
      </div>

      <Container className="flex h-16 items-center gap-2 lg:h-20 lg:gap-8">
        <button
          ref={menuButtonRef}
          type="button"
          className={cn(iconButtonClass, '-ml-2 lg:hidden')}
          aria-expanded={menuOpen}
          aria-controls={menuId}
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? (
            <X className="size-6" aria-hidden="true" />
          ) : (
            <Menu className="size-6" aria-hidden="true" />
          )}
          <span className="sr-only">{menuOpen ? 'Close menu' : 'Open menu'}</span>
        </button>

        <Logo />

        <nav aria-label="Main" className="hidden lg:block">
          <ul className="flex items-center gap-1">
            {links.map((link) => (
              <li key={link.to}>
                <NavLink to={link.to} className={desktopLinkClass}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </nav>

        <div className="ml-auto flex items-center gap-1 sm:gap-3">
          <Link to="/cart" aria-label={cartLabel} className={iconButtonClass}>
            <ShoppingCart className="size-6" aria-hidden="true" />
            {cartCount > 0 && (
              <span
                aria-hidden="true"
                className="absolute top-1 right-0.5 min-w-5 rounded-full bg-accent-400 px-1 text-center text-[0.6875rem] leading-5 font-bold text-brand-950 ring-2 ring-white"
              >
                {cartCount > 99 ? '99+' : cartCount}
              </span>
            )}
          </Link>
          <Button
            as={Link}
            to={accountLink.to}
            size="sm"
            className="hidden sm:inline-flex"
            leftIcon={<User aria-hidden="true" />}
          >
            {accountLink.label}
          </Button>
        </div>
      </Container>

      <div
        id={menuId}
        hidden={!menuOpen}
        className="max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-slate-200 bg-white lg:hidden"
      >
        <Container className="py-3">
          <nav aria-label="Main menu">
            <ul className="space-y-1">
              {links.map((link) => (
                <li key={link.to}>
                  <NavLink to={link.to} onClick={closeMenu} className={mobileLinkClass}>
                    {link.label}
                  </NavLink>
                </li>
              ))}
            </ul>
          </nav>
          <div className="mt-3 border-t border-slate-200 pt-4 pb-2 sm:hidden">
            <Button
              as={Link}
              to={accountLink.to}
              onClick={closeMenu}
              fullWidth
              leftIcon={<User aria-hidden="true" />}
            >
              {accountLink.label}
            </Button>
          </div>
        </Container>
      </div>
    </header>
  );
}
