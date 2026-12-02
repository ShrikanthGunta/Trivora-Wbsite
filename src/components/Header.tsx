import { useEffect, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { COMPANY_INFO, SITE_NAVIGATION } from '../data/siteContent';

export function Header() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMobileOpen(false);
  }, [location.pathname, location.search]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [mobileOpen]);

  return (
    <header className="site-header">
      <div className="container header-inner">
        <Link to="/" className="brand-link" aria-label={`${COMPANY_INFO.legalName} — Home`}>
          <img
            src={COMPANY_INFO.logoSrc}
            alt={COMPANY_INFO.logoAlt}
            className="brand-logo"
            width={176}
            height={88}
          />
        </Link>

        <nav className="desktop-nav" aria-label="Primary">
          <ul className="nav-links">
            {SITE_NAVIGATION.map((item) => (
              <li key={item.to}>
                <NavLink
                  to={item.to}
                  end={item.to === '/'}
                  className="nav-link"
                >
                  {item.label}
                </NavLink>
              </li>
            ))}
          </ul>

          <Link to="/contact" className="btn btn-primary">
            {COMPANY_INFO.primaryCtaLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </nav>

        <button
          type="button"
          className="mobile-menu-btn"
          aria-expanded={mobileOpen}
          aria-controls="mobile-navigation"
          aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
          onClick={() => setMobileOpen((prev) => !prev)}
        >
          {mobileOpen ? <X size={20} aria-hidden="true" /> : <Menu size={20} aria-hidden="true" />}
        </button>
      </div>

      {mobileOpen && (
        <div id="mobile-navigation" className="mobile-drawer">
          <nav className="container" aria-label="Mobile Primary">
            <ul className="mobile-nav-list">
              {SITE_NAVIGATION.map((item) => (
                <li key={item.to}>
                  <NavLink
                    to={item.to}
                    end={item.to === '/'}
                    className="mobile-nav-link"
                  >
                    <span>{item.label}</span>
                  </NavLink>
                </li>
              ))}
            </ul>
            <div style={{ marginTop: '1.25rem' }}>
              <Link to="/contact" className="btn btn-primary" style={{ width: '100%' }}>
                {COMPANY_INFO.primaryCtaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
