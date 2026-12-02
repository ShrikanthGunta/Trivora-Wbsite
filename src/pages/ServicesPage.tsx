import { useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { COMPANY_INFO, ENGAGEMENT_MODELS, SERVICE_PRACTICES } from '../data/siteContent';

export function ServicesPage() {
  const [selectedSlug, setSelectedSlug] = useState<string>('all');

  const visiblePractices =
    selectedSlug === 'all'
      ? SERVICE_PRACTICES
      : SERVICE_PRACTICES.filter((practice) => practice.slug === selectedSlug);

  return (
    <div className="fade-enter">
      <SeoHead
        title="Our Services | Trivora Tech Consulting"
        description="Explore Trivora Tech Consulting services: Supply Chain Consulting, IT Consulting, IT Development & 24/7 Support, Corporate Training, Train & Hire, Contract to Hire, and Payroll Services."
        canonicalPath="/services"
      />

      {/* Page Header */}
      <section className="section-compact band-paper rule-bottom">
        <div className="container split-grid" style={{ alignItems: 'center' }}>
          <div>
            <p className="eyebrow">Our Services</p>
            <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }}>
              Advisory, implementation, resilience, and capability building.
            </h1>
            <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
              Trivora delivers across four core practices—backed by lean fixed-fee project models,
              direct consultant placement, Train &amp; Hire, Contract to Hire, and Payroll Services.
            </p>

            {/* Interactive Practice Filter */}
            <div
              role="group"
              aria-label="Filter service practices"
              style={{
                display: 'flex',
                flexWrap: 'wrap',
                gap: '0.5rem',
                marginTop: '2rem',
              }}
            >
              <button
                type="button"
                onClick={() => setSelectedSlug('all')}
                aria-pressed={selectedSlug === 'all'}
                className={selectedSlug === 'all' ? 'btn btn-primary' : 'btn btn-secondary'}
                style={{ minHeight: '38px', padding: '0.45rem 1rem' }}
              >
                All Practices (04)
              </button>
              {SERVICE_PRACTICES.map((practice) => {
                const active = selectedSlug === practice.slug;
                return (
                  <button
                    key={practice.slug}
                    type="button"
                    onClick={() => setSelectedSlug(practice.slug)}
                    aria-pressed={active}
                    className={active ? 'btn btn-primary' : 'btn btn-secondary'}
                    style={{ minHeight: '38px', padding: '0.45rem 1rem' }}
                  >
                    {practice.index} · {practice.shortTitle}
                  </button>
                );
              })}
            </div>
          </div>

          <EditorialFigure
            src="/assets/images/supply-chain-ops.jpg"
            alt="Modern distribution and logistics facility interior representing enterprise supply chain and ERP operations"
            caption="End-to-end ERP, supply chain, software engineering, and technical support delivery."
            priority
          />
        </div>
      </section>

      {/* Detailed Practice Rows */}
      <section className="section band-surface rule-bottom" aria-label="Service practice breakdown">
        <div className="container" style={{ display: 'grid', gap: '3rem' }}>
          {visiblePractices.map((practice) => (
            <article
              key={practice.slug}
              style={{
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--bg-paper)',
                padding: 'clamp(1.5rem, 3.5vw, 2.5rem)',
              }}
            >
              <div className="split-grid">
                <div>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem', marginBottom: '0.875rem' }}>
                    <span className="mono-index" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                      PRACTICE {practice.index}
                    </span>
                    <span className="practice-tag">{practice.category}</span>
                  </div>
                  <h2 className="section-title" style={{ fontSize: 'clamp(1.65rem, 2.5vw, 2.25rem)' }}>
                    {practice.title}
                  </h2>
                  <p style={{ marginTop: '1rem', color: 'var(--ink-secondary)' }}>
                    {practice.summary}
                  </p>
                  <p style={{ marginTop: '1rem', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                    <strong style={{ color: 'var(--ink-primary)' }}>Built for:</strong> {practice.audienceFit}
                  </p>

                  <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.875rem', marginTop: '1.75rem' }}>
                    <Link to={`/services/${practice.slug}`} className="btn btn-primary">
                      Read practice details
                      <ArrowRight size={16} aria-hidden="true" />
                    </Link>
                    <Link
                      to={`/contact?service=${encodeURIComponent(practice.slug)}`}
                      className="btn btn-secondary"
                    >
                      {COMPANY_INFO.primaryCtaLabel}
                      <ArrowUpRight size={16} aria-hidden="true" />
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
                  <h3 className="spec-ledger-title">Core Scope &amp; Deliverables</h3>
                  <ul style={{ display: 'grid', gap: '0.875rem', marginTop: '1rem' }}>
                    {practice.deliverables.map((item) => (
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
                  <div
                    style={{
                      marginTop: '1.25rem',
                      paddingTop: '1rem',
                      borderTop: '1px solid var(--border-hairline)',
                      fontSize: 'var(--text-xs)',
                      color: 'var(--ink-muted)',
                    }}
                  >
                    <strong style={{ color: 'var(--ink-primary)' }}>Engagement Format:</strong>{' '}
                    {practice.engagementFormat}
                  </div>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Engagement Models Comparison Table */}
      <section className="section band-stone rule-bottom" aria-labelledby="models-table-heading">
        <div className="container">
          <div style={{ marginBottom: '2rem' }}>
            <p className="eyebrow">Engagement Models</p>
            <h2 id="models-table-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Flexible commercial and delivery structures.
            </h2>
          </div>

          <div className="comparison-table-wrap">
            <table className="comparison-table">
              <thead>
                <tr>
                  <th scope="col">Model</th>
                  <th scope="col">Primary Audience</th>
                  <th scope="col">Commercial Structure</th>
                  <th scope="col">Purpose</th>
                </tr>
              </thead>
              <tbody>
                {ENGAGEMENT_MODELS.map((model) => (
                  <tr key={model.index}>
                    <td style={{ fontWeight: 500, color: 'var(--ink-primary)' }}>
                      <span className="mono-index" style={{ marginRight: '0.5rem', color: 'var(--accent)' }}>
                        {model.index}
                      </span>
                      {model.title}
                    </td>
                    <td>{model.audience}</td>
                    <td style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
                      {model.structure}
                    </td>
                    <td style={{ color: 'var(--ink-secondary)' }}>{model.summary}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* Closing Band */}
      <section className="section-compact band-dark">
        <div
          className="container"
          style={{
            display: 'flex',
            flexWrap: 'wrap',
            alignItems: 'center',
            justifyContent: 'space-between',
            gap: '1.5rem',
          }}
        >
          <div>
            <p className="eyebrow">Project &amp; Training Enquiries</p>
            <h2 className="section-title" style={{ marginTop: '0.75rem' }}>
              Need help scoping an ERP, IT, or training engagement?
            </h2>
          </div>
          <Link to="/contact" className="btn btn-primary">
            {COMPANY_INFO.primaryCtaLabel}
            <ArrowUpRight size={16} aria-hidden="true" />
          </Link>
        </div>
      </section>
    </div>
  );
}
