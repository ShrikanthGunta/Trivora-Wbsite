import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { COMPANY_INFO, SERVICE_PRACTICES } from '../data/siteContent';

export function NotFoundPage() {
  return (
    <div className="fade-enter">
      <SeoHead
        title="Page Not Found (404) | Trivora Tech Consulting"
        description="The requested page could not be found on Trivora Tech Consulting. Navigate to our homepage, consulting practices, or contact page."
      />

      <section className="section band-paper">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Error 404</p>
            <h1 className="display-title" style={{ marginTop: '1rem' }}>
              This page could not be found.
            </h1>
            <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
              The address you visited may have been moved or does not exist. Use the links below
              to return to the main navigation or start an enquiry.
            </p>
            <div className="hero-actions">
              <Link to="/" className="btn btn-primary">
                <ArrowLeft size={16} aria-hidden="true" />
                Return to Home
              </Link>
              <Link to="/contact" className="btn btn-secondary">
                {COMPANY_INFO.primaryCtaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="spec-ledger">
            <h2 className="spec-ledger-title">Available Destinations</h2>
            <ul style={{ display: 'grid', gap: '0.75rem', marginTop: '1rem' }}>
              <li>
                <Link to="/services" className="inline-link">
                  Our Services Overview
                </Link>
              </li>
              {SERVICE_PRACTICES.map((practice) => (
                <li key={practice.slug}>
                  <Link to={`/services/${practice.slug}`} className="inline-link">
                    {practice.index} · {practice.title}
                  </Link>
                </li>
              ))}
              <li>
                <Link to="/training" className="inline-link">
                  Corporate &amp; Technical Training
                </Link>
              </li>
              <li>
                <Link to="/about" className="inline-link">
                  About Trivora Tech Consulting
                </Link>
              </li>
              <li>
                <Link to="/careers" className="inline-link">
                  Careers &amp; Consultant Network
                </Link>
              </li>
              <li>
                <Link to="/contact" className="inline-link">
                  Contact &amp; Project Enquiry
                </Link>
              </li>
            </ul>
          </div>
        </div>
      </section>
    </div>
  );
}
