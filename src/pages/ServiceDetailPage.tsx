import { Link, useParams } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, Check } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { COMPANY_INFO, SERVICE_PRACTICES } from '../data/siteContent';
import { NotFoundPage } from './NotFoundPage';

export function ServiceDetailPage() {
  const { slug } = useParams<{ slug: string }>();
  const practice = SERVICE_PRACTICES.find((item) => item.slug === slug);

  if (!practice) {
    return <NotFoundPage />;
  }

  const otherPractices = SERVICE_PRACTICES.filter((item) => item.slug !== practice.slug);

  return (
    <div className="fade-enter">
      <SeoHead
        title={`${practice.title} | Trivora Tech Consulting`}
        description={practice.summary}
        canonicalPath={`/services/${practice.slug}`}
      />

      {/* Breadcrumb & Hero */}
      <section className="section-compact band-paper rule-bottom">
        <div className="container">
          <nav aria-label="Breadcrumb" style={{ marginBottom: '1.5rem' }}>
            <Link to="/services" className="inline-link" style={{ fontFamily: 'var(--font-mono)', fontSize: 'var(--text-xs)' }}>
              <ArrowLeft size={14} aria-hidden="true" />
              All Services
            </Link>
          </nav>

          <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem' }}>
            <span className="eyebrow">Practice {practice.index}</span>
            <span className="practice-tag">{practice.category}</span>
          </div>

          <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '18ch' }}>
            {practice.title}
          </h1>
          <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
            {practice.summary}
          </p>
        </div>
      </section>

      {/* Main Content-Led Layout */}
      <section className="section band-surface rule-bottom">
        <div className="container split-grid">
          <div style={{ display: 'grid', gap: '2.5rem' }}>
            <div>
              <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
                Practice Overview
              </h2>
              <div style={{ display: 'grid', gap: '1rem', color: 'var(--ink-secondary)' }}>
                {practice.overview.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <div>
              <h2 className="heading-lg" style={{ marginBottom: '1rem' }}>
                Verified Scope &amp; Capabilities
              </h2>
              <ul
                style={{
                  borderTop: '1px solid var(--border-hairline)',
                  display: 'grid',
                }}
              >
                {practice.deliverables.map((item) => (
                  <li
                    key={item}
                    style={{
                      display: 'flex',
                      gap: '0.75rem',
                      alignItems: 'flex-start',
                      paddingBlock: '1rem',
                      borderBottom: '1px solid var(--border-hairline)',
                      color: 'var(--ink-primary)',
                    }}
                  >
                    <Check
                      size={18}
                      aria-hidden="true"
                      style={{ color: 'var(--accent)', flexShrink: 0, marginTop: '3px' }}
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <aside style={{ display: 'grid', gap: '1.5rem', alignContent: 'start' }}>
            <EditorialFigure
              src={practice.image.src}
              alt={practice.image.alt}
              caption={practice.image.caption}
              priority
            />

            <div className="spec-ledger">
              <h2 className="spec-ledger-title">Engagement Profile</h2>
              <dl className="spec-ledger-list">
                <div className="spec-ledger-row">
                  <dt>Intended audience</dt>
                  <dd>{practice.audienceFit}</dd>
                </div>
                <div className="spec-ledger-row">
                  <dt>Delivery structure</dt>
                  <dd>{practice.engagementFormat}</dd>
                </div>
                <div className="spec-ledger-row">
                  <dt>Direct contact</dt>
                  <dd>
                    <a href={`mailto:${COMPANY_INFO.email}`} className="inline-link">
                      {COMPANY_INFO.email}
                    </a>
                  </dd>
                </div>
              </dl>

              <div style={{ marginTop: '1.5rem' }}>
                <Link
                  to={`/contact?service=${encodeURIComponent(practice.slug)}`}
                  className="btn btn-primary"
                  style={{ width: '100%' }}
                >
                  {COMPANY_INFO.primaryCtaLabel}
                  <ArrowUpRight size={16} aria-hidden="true" />
                </Link>
              </div>
            </div>

            <div
              style={{
                border: '1px solid var(--border-hairline)',
                backgroundColor: 'var(--bg-paper)',
                padding: '1.5rem',
              }}
            >
              <h2 className="spec-ledger-title">Other Practices</h2>
              <ul style={{ display: 'grid', gap: '0.875rem', marginTop: '1rem' }}>
                {otherPractices.map((other) => (
                  <li
                    key={other.slug}
                    style={{
                      paddingBottom: '0.75rem',
                      borderBottom: '1px solid var(--border-hairline)',
                    }}
                  >
                    <Link
                      to={`/services/${other.slug}`}
                      style={{
                        display: 'flex',
                        alignItems: 'center',
                        justifyContent: 'space-between',
                        gap: '0.75rem',
                        fontWeight: 500,
                        fontSize: 'var(--text-sm)',
                      }}
                    >
                      <span>
                        <span className="mono-index" style={{ marginRight: '0.5rem' }}>
                          {other.index}
                        </span>
                        {other.title}
                      </span>
                      <ArrowRight size={14} aria-hidden="true" style={{ color: 'var(--accent)' }} />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
