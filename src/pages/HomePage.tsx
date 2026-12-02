import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Mail, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { ConsultingModelDiagram, TransformationFlowDiagram } from '../components/Diagrams';
import {
  AUDIENCE_SEGMENTS,
  COMPANY_INFO,
  ENGAGEMENT_MODELS,
  OPERATING_PILLARS,
  SERVICE_PRACTICES,
} from '../data/siteContent';

export function HomePage() {
  return (
    <div className="fade-enter">
      <SeoHead
        title="Trivora Tech Consulting | IT, ERP & Supply Chain Consulting"
        description="Trivora Tech Consulting provides IT consulting, supply chain and new-age ERP implementation, 24/7 technical support, corporate training, and direct IT consultant engagement."
        canonicalPath="/"
      />

      {/* 1. Editorial Positioning Hero */}
      <section className="section band-paper rule-bottom">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">IT Consulting · ERP &amp; Supply Chain · Talent Enablement</p>
            <h1 className="display-title" style={{ marginTop: '1.25rem' }}>
              Practical IT consulting, ERP delivery, and direct technical expertise.
            </h1>
            <p className="lead-copy" style={{ marginTop: '1.5rem' }}>
              Trivora Tech Consulting partners with Fortune 500 and mid-market organizations to
              implement new-age ERP and supply chain platforms, sustain 24/7 technical operations,
              and connect experienced IT consultants directly with client initiatives—without
              unnecessary intermediary layers.
            </p>

            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                {COMPANY_INFO.primaryCtaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/services" className="btn btn-secondary">
                Explore our services
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <EditorialFigure
              src="/assets/images/hero-consulting.jpg"
              alt="Two senior IT and business consultants reviewing a printed systems architecture diagram and laptop in a daylight studio office"
              caption="Direct principal-led engagement across ERP, supply chain, and IT strategy."
              priority
            />
            <aside className="spec-ledger" aria-label="Company scope summary">
              <h2 className="spec-ledger-title">Practice Specification</h2>
              <dl className="spec-ledger-list">
                <div className="spec-ledger-row">
                  <dt>Who we serve</dt>
                  <dd>Fortune 500 &amp; mid-market enterprises, IT services partners, and independent IT consultants</dd>
                </div>
                <div className="spec-ledger-row">
                  <dt>Core practices</dt>
                  <dd>Supply Chain Consulting, IT Consulting, IT Development &amp; 24/7 Support, Corporate Training</dd>
                </div>
                <div className="spec-ledger-row">
                  <dt>Delivery model</dt>
                  <dd>Lean fixed-fee project delivery, direct consultant placement, Train &amp; Hire, Contract to Hire, Payroll</dd>
                </div>
                <div className="spec-ledger-row">
                  <dt>Base &amp; hours</dt>
                  <dd>{COMPANY_INFO.cityRegion} · {COMPANY_INFO.hours}</dd>
                </div>
              </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Who We Help */}
      <section className="section-compact band-surface rule-bottom" aria-labelledby="who-we-help-heading">
        <div className="container">
          <div className="split-grid" style={{ marginBottom: '2.5rem' }}>
            <div>
              <p className="eyebrow">Who We Help</p>
              <h2 id="who-we-help-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
                Built for enterprise delivery teams and hands-on practitioners.
              </h2>
            </div>
            <p className="lead-copy" style={{ fontSize: 'var(--text-base)' }}>
              Our consultants bring practical, hands-on experience in planning, developing, and
              executing comprehensive IT strategies—bridging executive program goals with
              day-to-day technical execution.
            </p>
          </div>

          <div className="matrix-grid" style={{ gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))' }}>
            {AUDIENCE_SEGMENTS.map((segment) => (
              <article
                key={segment.index}
                style={{
                  borderTop: '1px solid var(--border-strong)',
                  paddingTop: '1.25rem',
                  display: 'flex',
                  flexDirection: 'column',
                  gap: '0.625rem',
                }}
              >
                <span className="mono-index">{segment.index}</span>
                <h3 className="heading-md">{segment.title}</h3>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
                  {segment.description}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 3. Selective Dark Section: Why Trivora's Approach Is Relevant */}
      <section className="section band-dark" aria-labelledby="approach-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Our Operating Model</p>
            <h2 id="approach-heading" className="section-title" style={{ marginTop: '1rem' }}>
              Lean consulting designed for budget stability and direct accountability.
            </h2>
            <p className="lead-copy" style={{ marginTop: '1.25rem', marginBottom: '2rem' }}>
              Traditional consulting models often add layers between the client and the engineer
              doing the work. Trivora operates leanly—combining seasoned delivery leadership with
              direct specialist engagement.
            </p>
            <ConsultingModelDiagram />
          </div>

          <div className="pillars-list">
            {OPERATING_PILLARS.map((pillar) => (
              <article key={pillar.index} className="pillar-item">
                <span className="mono-index" style={{ paddingTop: '0.2rem' }}>
                  {pillar.index}
                </span>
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

      {/* 4. Core Practices Index */}
      <section className="section band-paper rule-bottom" aria-labelledby="services-heading">
        <div className="container">
          <div
            style={{
              display: 'flex',
              flexWrap: 'wrap',
              alignItems: 'flex-end',
              justifyContent: 'space-between',
              gap: '1.5rem',
              marginBottom: '2.5rem',
            }}
          >
            <div>
              <p className="eyebrow">What We Offer</p>
              <h2 id="services-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
                Four focused consulting, engineering, and training practices.
              </h2>
            </div>
            <Link to="/services" className="inline-link">
              View complete services overview
              <ArrowRight size={15} aria-hidden="true" />
            </Link>
          </div>

          <div className="practices-grid">
            {SERVICE_PRACTICES.map((practice) => (
              <article key={practice.slug} className="practice-cell">
                <div>
                  <div className="practice-meta">
                    <span className="mono-index">PRACTICE {practice.index}</span>
                    <span className="practice-tag">{practice.category}</span>
                  </div>
                  <h3 className="heading-lg" style={{ marginTop: '1.25rem' }}>
                    {practice.title}
                  </h3>
                  <p style={{ marginTop: '0.75rem', color: 'var(--ink-secondary)', fontSize: 'var(--text-sm)' }}>
                    {practice.summary}
                  </p>
                </div>

                <div
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'space-between',
                    gap: '1rem',
                    paddingTop: '1rem',
                    borderTop: '1px solid var(--border-hairline)',
                  }}
                >
                  <Link to={`/services/${practice.slug}`} className="inline-link">
                    Explore practice
                    <ArrowRight size={15} aria-hidden="true" />
                  </Link>
                  <Link
                    to={`/contact?service=${encodeURIComponent(practice.slug)}`}
                    style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--ink-muted)' }}
                  >
                    Enquire →
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Delivery Lifecycle & Engagement Models */}
      <section className="section band-stone rule-bottom" aria-labelledby="engagement-heading">
        <div className="container">
          <div className="split-grid" style={{ marginBottom: '2.5rem', alignItems: 'center' }}>
            <div>
              <p className="eyebrow">Delivery &amp; Engagement</p>
              <h2 id="engagement-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
                Structured from ecosystem assessment through continuous support.
              </h2>
              <p className="lead-copy" style={{ fontSize: 'var(--text-base)', marginTop: '1rem' }}>
                Whether an organization needs a fixed-fee ERP and supply chain rollout, specialized
                24/7 support, or workforce capability through Train &amp; Hire and Contract-to-Hire,
                each engagement maps to clear operational ownership.
              </p>
            </div>
            <EditorialFigure
              src="/assets/images/supply-chain-ops.jpg"
              alt="Symmetrical interior of a modern logistics and distribution facility with steel racking and natural clerestory daylight"
              caption="Supply chain and ERP modernization anchored in measurable operational workflows."
            />
          </div>

          <TransformationFlowDiagram />

          <div className="matrix-grid matrix-grid-4" style={{ marginTop: '2rem' }}>
            {ENGAGEMENT_MODELS.map((model) => (
              <article key={model.index} className="matrix-item">
                <span className="mono-index">{model.index}</span>
                <h3 className="heading-md" style={{ fontSize: 'var(--text-lg)' }}>
                  {model.title}
                </h3>
                <p style={{ fontSize: 'var(--text-xs)', fontFamily: 'var(--font-mono)', color: 'var(--accent)' }}>
                  {model.structure}
                </p>
                <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)' }}>
                  {model.summary}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 6. Closing Invitation to Enquire */}
      <section className="section band-surface" aria-labelledby="closing-cta-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Next Step</p>
            <h2 id="closing-cta-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Start a direct conversation with our consulting team.
            </h2>
            <p className="lead-copy" style={{ marginTop: '1rem' }}>
              Share your ERP, supply chain, software delivery, 24/7 support, or corporate training
              requirements. We respond during standard business hours ({COMPANY_INFO.hours}).
            </p>
            <div className="hero-actions">
              <Link to="/contact" className="btn btn-primary">
                {COMPANY_INFO.primaryCtaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/about" className="btn btn-secondary">
                About Trivora
              </Link>
            </div>
          </div>

          <div
            style={{
              border: '1px solid var(--border-hairline)',
              backgroundColor: 'var(--bg-paper)',
              padding: '1.75rem',
              display: 'grid',
              gap: '1.25rem',
            }}
          >
            <h3 className="spec-ledger-title">Direct Channels</h3>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Mail size={18} aria-hidden="true" style={{ color: 'var(--accent)' }} />
              <div>
                <div className="mono-index">EMAIL</div>
                <a href={`mailto:${COMPANY_INFO.email}`} className="inline-link">
                  {COMPANY_INFO.email}
                </a>
              </div>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
              <Phone size={18} aria-hidden="true" style={{ color: 'var(--accent)' }} />
              <div>
                <div className="mono-index">TELEPHONE</div>
                <a href={COMPANY_INFO.phoneHref} className="inline-link">
                  {COMPANY_INFO.phone}
                </a>
              </div>
            </div>
            <div style={{ borderTop: '1px solid var(--border-hairline)', paddingTop: '1rem' }}>
              <div className="mono-index">OFFICE LOCATION</div>
              <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-secondary)', marginTop: '0.25rem' }}>
                {COMPANY_INFO.addressLine}
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
