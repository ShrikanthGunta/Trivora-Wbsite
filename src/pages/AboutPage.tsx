import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { ConsultingModelDiagram } from '../components/Diagrams';
import { COMPANY_INFO, OPERATING_PILLARS } from '../data/siteContent';

export function AboutPage() {
  return (
    <div className="fade-enter">
      <SeoHead
        title="About | Trivora Tech Consulting"
        description="Learn about Trivora Tech Consulting Pvt Ltd—our lean consulting model, experienced IT practitioners, direct consultant alignment, and Nellore, India base."
        canonicalPath="/about"
      />

      {/* Page Hero */}
      <section className="section-compact band-paper rule-bottom">
        <div className="container">
          <p className="eyebrow">About Trivora</p>
          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }}>
            Experienced IT practitioners focused on measurable client value.
          </h1>
          <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
            {COMPANY_INFO.legalName} delivers IT consulting, enterprise technology solutions,
            supply chain and ERP implementation, 24/7 support, and corporate training for Fortune
            500 and mid-market companies.
          </p>
        </div>
      </section>

      {/* Editorial Narrative */}
      <section className="section band-surface rule-bottom" aria-labelledby="who-we-are-heading">
        <div className="container split-grid">
          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <div>
              <p className="eyebrow">Who We Are</p>
              <h2 id="who-we-are-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
                Hands-on implementation experience across technology domains.
              </h2>
            </div>
            <EditorialFigure
              src="/assets/images/studio-architecture.jpg"
              alt="Trivora consulting studio interior featuring honed travertine stone, bookshelves, and steel-framed daylight windows"
              caption="Built around senior practitioners, transparent delivery, and long-term client stewardship."
              priority
            />
          </div>

          <div style={{ display: 'grid', gap: '1.25rem', color: 'var(--ink-secondary)' }}>
            <p>
              Our team brings experienced IT professionals who specialize across enterprise
              software, supply chain operations, new-age ERP platforms, and cloud-native
              infrastructure. Every consultant brings practical, hands-on experience in planning,
              developing, and executing comprehensive IT strategies.
            </p>
            <p>
              Our people represent the organization through direct client delivery—combining
              backgrounds in technology implementation with a clear focus on practical business
              outcomes and reliable return on technology investments.
            </p>
            <p>
              Headquartered in Nellore, Andhra Pradesh, India, we support enterprise clients,
              global professional services partners, independent IT consultants, and professionals
              entering Train &amp; Hire or Contract-to-Hire pathways.
            </p>
          </div>
        </div>
      </section>

      {/* Operating Philosophy */}
      <section className="section band-dark" aria-labelledby="philosophy-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Operating Philosophy</p>
            <h2 id="philosophy-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Three principles behind how we structure work.
            </h2>
            <p className="lead-copy" style={{ marginTop: '1rem', marginBottom: '2rem' }}>
              By keeping our model lean and transparent, clients get senior technical capability
              without bloated management layers.
            </p>
            <ConsultingModelDiagram />
          </div>

          <div className="pillars-list">
            {OPERATING_PILLARS.map((pillar) => (
              <article key={pillar.index} className="pillar-item">
                <span className="mono-index">{pillar.index}</span>
                <div>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      letterSpacing: '0.08em',
                      color: 'var(--accent-on-dark)',
                      marginBottom: '0.375rem',
                    }}
                  >
                    {pillar.label}
                  </p>
                  <h3 className="heading-md" style={{ marginBottom: '0.5rem' }}>
                    {pillar.title}
                  </h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-on-dark-muted)' }}>
                    {pillar.description}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Corporate Profile Ledger */}
      <section className="section-compact band-stone rule-bottom" aria-labelledby="profile-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Corporate Profile</p>
            <h2 id="profile-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Verified company details.
            </h2>
            <p style={{ marginTop: '1rem', color: 'var(--ink-secondary)', maxWidth: '46ch' }}>
              All details on this site reflect verified information published by Trivora Tech
              Consulting. Leadership profiles, founding milestones, and approved client case
              studies can be incorporated as verified documentation is provided.
            </p>
          </div>

          <div className="spec-ledger">
            <h3 className="spec-ledger-title">Organization Record</h3>
            <dl className="spec-ledger-list">
              <div className="spec-ledger-row">
                <dt>Entity name</dt>
                <dd>{COMPANY_INFO.legalName}</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Registered office</dt>
                <dd>{COMPANY_INFO.addressLine}</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Primary email</dt>
                <dd>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="inline-link">
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Telephone &amp; hours</dt>
                <dd>
                  <a href={COMPANY_INFO.phoneHref} className="inline-link">
                    {COMPANY_INFO.phone}
                  </a>{' '}
                  · {COMPANY_INFO.hours}
                </dd>
              </div>
            </dl>
            <div style={{ marginTop: '1.5rem' }}>
              <Link to="/contact" className="btn btn-primary">
                {COMPANY_INFO.primaryCtaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
