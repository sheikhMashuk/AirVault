import { Menu, X } from 'lucide-react';
import { useState } from 'react';
import { Link, NavLink } from 'react-router';
import { WEBSITE_URL } from '../config.js';
import Logo from './Logo.jsx';

export default function Header({ label, links = [], children }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const hasLinks = links.length > 0;

  const linkList = links.map((link) => (
    <li key={link.to}>
      <NavLink
        to={link.to}
        className="flex min-h-11 items-center rounded-lg px-3 font-medium decoration-2 underline-offset-8 hover:bg-steel-100 aria-[current=page]:text-copper aria-[current=page]:underline"
      >
        {link.label}
      </NavLink>
    </li>
  ));

  return (
    <header
      className="sticky top-0 z-20 border-b border-steel-200 bg-white"
      onKeyDown={(event) => event.key === 'Escape' && setMenuOpen(false)}
    >
      <div className="mx-auto flex h-18 max-w-7xl items-center gap-8 px-4 sm:px-6">
        {label ? (
          <a href={WEBSITE_URL} className="rounded-lg">
            <Logo label={label} />
          </a>
        ) : (
          <Link to="/" className="rounded-lg">
            <Logo />
          </Link>
        )}
        {hasLinks && (
          <nav aria-label="Main" className="hidden lg:block">
            <ul className="flex gap-1">{linkList}</ul>
          </nav>
        )}
        <div className={`ml-auto items-center gap-3 ${hasLinks ? 'hidden lg:flex' : 'flex'}`}>
          {children}
        </div>
        {hasLinks && (
          <button
            type="button"
            aria-label={menuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={menuOpen}
            aria-controls="mobile-menu"
            onClick={() => setMenuOpen(!menuOpen)}
            className="-mr-2 ml-auto grid size-11 place-items-center rounded-lg hover:bg-steel-100 lg:hidden"
          >
            {menuOpen ? <X aria-hidden="true" /> : <Menu aria-hidden="true" />}
          </button>
        )}
      </div>
      {hasLinks && (
        <div
          id="mobile-menu"
          hidden={!menuOpen}
          onClick={() => setMenuOpen(false)}
          className="border-t border-steel-200 px-4 py-4 sm:px-6 lg:hidden"
        >
          <nav aria-label="Mobile">
            <ul>{linkList}</ul>
          </nav>
          <div className="mt-4 grid gap-3 sm:grid-cols-2">{children}</div>
        </div>
      )}
    </header>
  );
}
