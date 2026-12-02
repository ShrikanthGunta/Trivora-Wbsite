import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Mail, MapPin, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { CAREER_PATHWAYS, COMPANY_INFO, SERVICE_PRACTICES } from '../data/siteContent';

export function CareersPage() {
  return (
    <div className="fade-enter">
      <SeoHead
        title="Careers | Trivora Tech Consulting"
        description="Explore direct IT consultant engagements, Contract to Hire, Payroll roles, and online or in-person Train & Hire programs in Nellore with Trivora Tech Consulting."
        canonicalPath="/careers"
      />

      {/* 1. Editorial Careers Hero */}
      <section className="section-compact band-paper rule-bottom">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Careers &amp; Consultant Network</p>
            <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '17ch' }}>
              Work directly with enterprise teams—without unnecessary layers.
            </h1>
            <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
              At Trivora Tech Consulting, our goal is to empower individual IT consultants by
              connecting them directly with end clients, while also supporting Contract to Hire
              placements and online or in-person Train &amp; Hire pathways from Nellore.
            </p>
            <div className="hero-actions">
              <Link
                to="/contact?service=careers&model=Direct%20Consultant%20Placement"
                className="btn btn-primary"
              >
                Share your profile
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/training" className="btn btn-secondary">
                Explore training tracks
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <aside className="spec-ledger" aria-label="Engagement summary">
            <h2 className="spec-ledger-title">How We Engage Talent</h2>
            <dl className="spec-ledger-list">
              <div className="spec-ledger-row">
                <dt>Consultant model</dt>
                <dd>Direct alignment between experienced IT consultants and end clients</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Hiring pathways</dt>
                <dd>Direct Placement, Contract to Hire, Payroll Services, and Train &amp; Hire</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Training format</dt>
                <dd>Online &amp; in-person classes based out of {COMPANY_INFO.cityRegion}</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Openings status</dt>
                <dd>Active mandates &amp; batch schedules shared directly upon enquiry</dd>
              </div>
            </dl>
          </aside>
        </div>
      </section>

      {/* 2. Three Verified Career & Engagement Pathways */}
      <section className="section band-surface rule-bottom" aria-labelledby="pathways-heading">
        <div className="container">
          <div style={{ marginBottom: '2.5rem', maxWidth: '62ch' }}>
            <p className="eyebrow">Engagement Pathways</p>
            <h2 id="pathways-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Three routes for consultants, specialists, and learners.
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '2rem' }}>
            {CAREER_PATHWAYS.map((pathway) => (
              <article
                key={pathway.slug}
                style={{
                  border: '1px solid var(--border-hairline)',
                  backgroundColor: 'var(--bg-paper)',
                  padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                }}
              >
                <div className="split-grid">
                  <div>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.875rem' }}>
                      <span className="mono-index" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                        PATHWAY {pathway.index}
                      </span>
                      <span className="practice-tag">{pathway.trackType}</span>
                    </div>
                    <h3 className="heading-lg">{pathway.title}</h3>
                    <p style={{ marginTop: '0.875rem', color: 'var(--ink-secondary)' }}>
                      {pathway.summary}
                    </p>
                    <p style={{ marginTop: '0.875rem', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>Ideal for:</strong> {pathway.audience}
                    </p>
                    <div style={{ marginTop: '1.5rem' }}>
                      <Link
                        to={`/contact?service=careers&model=${encodeURIComponent(pathway.contactModel)}`}
                        className="inline-link"
                      >
                        Enquire for this pathway
                        <ArrowUpRight size={15} aria-hidden="true" />
                      </Link>
                    </div>
                  </div>

                  <div
                    style={{
                      backgroundColor: 'var(--bg-surface)',
                      border: '1px solid var(--border-hairline)',
                      padding: '1.5rem',
                    }}
                  >
                    <h4 className="spec-ledger-title">Key Characteristics</h4>
                    <ul style={{ display: 'grid', gap: '0.875rem', marginTop: '1rem' }}>
                      {pathway.highlights.map((item) => (
                        <li
                          key={item}
                          style={{
                            display: 'flex',
                            gap: '0.625rem',
                            alignItems: 'flex-start',
                            fontSize: 'var(--text-sm)',
                            color: 'var(--ink-secondary)',
                          }}
                        >
                          <Check
                            size={16}
                            aria-hidden="true"
                            style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px' }}
                          />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selective Dark Section: Practice Domains & Honest Openings Policy */}
      <section className="section band-dark" aria-labelledby="domains-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Practice Domains</p>
            <h2 id="domains-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Where Trivora consultants and engineers contribute.
            </h2>
            <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
              Rather than publishing static or outdated job boards, we match experienced
              practitioners and Train &amp; Hire candidates directly against active enterprise
              mandates across our four core practices.
            </p>
            <p style={{ marginTop: '1rem', fontSize: 'var(--text-sm)', color: 'var(--ink-on-dark-muted)', maxWidth: '54ch', marginBottom: '1.75rem' }}>
              If your background spans new-age ERP platforms, supply chain planning, enterprise
              software engineering, legacy-to-cloud support, or technical instruction, send us a
              brief summary of your experience.
            </p>
            <EditorialFigure
              src="/assets/images/hero-consulting.jpg"
              alt="Experienced IT consultants collaborating over systems architecture documentation at an oak conference table"
              caption="Direct alignment between seasoned specialists and enterprise transformation programs."
            />
          </div>

          <div className="pillars-list">
            {SERVICE_PRACTICES.map((practice) => (
              <article key={practice.slug} className="pillar-item">
                <span className="mono-index">{practice.index}</span>
                <div>
                  <p
                    style={{
                      fontFamily: 'var(--font-mono)',
                      fontSize: 'var(--text-xs)',
                      letterSpacing: '0.08em',
                      color: 'var(--accent-on-dark)',
                      marginBottom: '0.25rem',
                    }}
                  >
                    {practice.category.toUpperCase()}
                  </p>
                  <h3 className="heading-md" style={{ marginBottom: '0.375rem' }}>
                    {practice.title}
                  </h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-on-dark-muted)' }}>
                    {practice.summary}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. How to Apply / Express Interest */}
      <section className="section-compact band-stone" aria-labelledby="apply-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Next Step</p>
            <h2 id="apply-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              How to express interest or join a training batch.
            </h2>
            <p style={{ marginTop: '1rem', color: 'var(--ink-secondary)', maxWidth: '52ch' }}>
              Share your domain specialization, years of hands-on experience (or training interest
              in Nellore / online), and preferred engagement model. Our team reviews enquiries
              directly during business hours ({COMPANY_INFO.hours}).
            </p>
            <div className="hero-actions">
              <Link
                to="/contact?service=careers&model=Direct%20Consultant%20Placement"
                className="btn btn-primary"
              >
                Submit career enquiry
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                Learn about Trivora
              </Link>
            </div>
          </div>

          <div className="spec-ledger">
            <h3 className="spec-ledger-title">Direct Talent &amp; Training Desk</h3>
            <dl className="spec-ledger-list">
              <div className="spec-ledger-row">
                <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Mail size={14} aria-hidden="true" /> Email
                </dt>
                <dd>
                  <a href={`mailto:${COMPANY_INFO.email}`} className="inline-link">
                    {COMPANY_INFO.email}
                  </a>
                </dd>
              </div>
              <div className="spec-ledger-row">
                <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <Phone size={14} aria-hidden="true" /> Telephone
                </dt>
                <dd>
                  <a href={COMPANY_INFO.phoneHref} className="inline-link">
                    {COMPANY_INFO.phone}
                  </a>
                </dd>
              </div>
              <div className="spec-ledger-row">
                <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={14} aria-hidden="true" /> Training &amp; Office Center
                </dt>
                <dd>{COMPANY_INFO.addressLine}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
