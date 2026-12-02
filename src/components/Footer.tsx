import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone, Clock } from 'lucide-react';
import { COMPANY_INFO, SERVICE_PRACTICES, SITE_NAVIGATION } from '../data/siteContent';

export function Footer() {
  return (
    <footer className="site-footer band-dark">
      <div className="container">
        <div className="footer-grid">
          <div style={{ display: 'flex', flexDirection: 'column', gap: '1.25rem', alignItems: 'flex-start' }}>
            <Link to="/" className="footer-logo-plate" aria-label={`${COMPANY_INFO.legalName} — Home`}>
              <img
                src={COMPANY_INFO.logoSrc}
                alt={COMPANY_INFO.logoAlt}
                width={152}
                height={76}
                loading="lazy"
              />
            </Link>
            <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-on-dark-muted)', maxWidth: '34ch' }}>
              Dedicated IT consulting, ERP and supply chain transformation, 24/7 technical support,
              and corporate training for Fortune 500 and mid-market enterprises.
            </p>
            <Link to="/contact" className="inline-link">
              {COMPANY_INFO.primaryCtaLabel}
              <ArrowUpRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div>
            <h2 className="footer-heading">Navigation</h2>
            <ul className="footer-links">
              {SITE_NAVIGATION.map((item) => (
                <li key={item.to}>
                  <Link to={item.to} className="footer-link">
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Practices</h2>
            <ul className="footer-links">
              {SERVICE_PRACTICES.map((practice) => (
                <li key={practice.slug}>
                  <Link to={`/services/${practice.slug}`} className="footer-link">
                    {practice.shortTitle}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h2 className="footer-heading">Contact &amp; Office</h2>
            <ul className="footer-links" style={{ gap: '0.875rem', fontSize: 'var(--text-sm)' }}>
              <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'flex-start', color: 'var(--ink-on-dark-muted)' }}>
                <MapPin size={16} aria-hidden="true" style={{ flexShrink: 0, marginTop: '3px' }} />
                <span>{COMPANY_INFO.addressLine}</span>
              </li>
              <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'center' }}>
                <Mail size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--ink-on-dark-muted)' }} />
                <a href={`mailto:${COMPANY_INFO.email}`} className="footer-link">
                  {COMPANY_INFO.email}
                </a>
              </li>
              <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'center' }}>
                <Phone size={16} aria-hidden="true" style={{ flexShrink: 0, color: 'var(--ink-on-dark-muted)' }} />
                <a href={COMPANY_INFO.phoneHref} className="footer-link">
                  {COMPANY_INFO.phone}
                </a>
              </li>
              <li style={{ display: 'flex', gap: '0.625rem', alignItems: 'center', color: 'var(--ink-on-dark-muted)' }}>
                <Clock size={16} aria-hidden="true" style={{ flexShrink: 0 }} />
                <span>{COMPANY_INFO.hours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <p>© {new Date().getFullYear()} {COMPANY_INFO.legalName}. All rights reserved.</p>
          <p style={{ fontFamily: 'var(--font-mono)' }}>{COMPANY_INFO.tagline}</p>
        </div>
      </div>
    </footer>
  );
}
