import { Link } from 'react-router-dom';
import { ArrowRight, ArrowUpRight, Check, Clock, Mail, MapPin, Phone } from 'lucide-react';
import { SeoHead } from '../components/SeoHead';
import { EditorialFigure } from '../components/EditorialFigure';
import { COMPANY_INFO, TRAINING_PROGRAMS } from '../data/siteContent';

const LEARNING_FORMATS = [
  {
    index: '01',
    title: 'Instructor-Led Delivery',
    detail:
      'Live sessions guided by supply chain, digital transformation, and ERP practitioners—available for corporate cohorts and Nellore classroom/online batches.',
  },
  {
    index: '02',
    title: 'Self-Paced Continuous Learning',
    detail:
      'Structured professional modules allowing enterprise teams to reinforce platform knowledge alongside day-to-day operational work.',
  },
  {
    index: '03',
    title: 'Online & In-Person in Nellore',
    detail:
      'Accessible remote attendance alongside in-person instruction at our Chintareddypalem, Nellore center.',
  },
  {
    index: '04',
    title: 'Train & Hire Alignment',
    detail:
      'Practical upskilling tied directly to Train & Hire and Contract-to-Hire workforce readiness.',
  },
] as const;

export function TrainingPage() {
  return (
    <div className="fade-enter">
      <SeoHead
        title="Training | Software, ERP & Corporate Training | Trivora Tech Consulting"
        description="Explore corporate ERP and supply chain training plus online and in-person software & IT classes in Nellore with Train & Hire pathways from Trivora Tech Consulting."
        canonicalPath="/training"
      />

      {/* 1. Editorial Training Hero */}
      <section className="section-compact band-paper rule-bottom">
        <div className="container hero-grid">
          <div>
            <p className="eyebrow">Corporate &amp; Technical Training</p>
            <h1 className="display-title" style={{ marginTop: '1rem', maxWidth: '17ch' }}>
              Practical ERP, supply chain, and IT education built for adoption.
            </h1>
            <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
              Trivora Tech Consulting delivers customized, self-paced, and instructor-led learning
              programs for enterprise teams—alongside online and in-person software &amp; IT
              classes in Nellore supporting Train &amp; Hire and Contract-to-Hire pathways.
            </p>
            <div className="hero-actions">
              <Link
                to="/contact?service=corporate-training"
                className="btn btn-primary"
              >
                Enquire about training
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
              <Link to="/services/corporate-training" className="btn btn-secondary">
                Corporate service scope
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div style={{ display: 'grid', gap: '1.5rem' }}>
            <EditorialFigure
              src="/assets/images/studio-architecture.jpg"
              alt="Calm modern consulting studio and study library interior with travertine surfaces and natural window daylight"
              caption="Focused learning spaces and practitioner-led sessions in Nellore and online."
              priority
            />
            <aside className="spec-ledger" aria-label="Training overview">
            <h2 className="spec-ledger-title">Program Specification</h2>
            <dl className="spec-ledger-list">
              <div className="spec-ledger-row">
                <dt>Core subjects</dt>
                <dd>Supply chain operations, new-age ERP platforms, digital transformation, software &amp; IT</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Delivery formats</dt>
                <dd>Customized corporate cohorts, instructor-led live classes, self-paced learning</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Attendance modes</dt>
                <dd>Online or in-person classes in {COMPANY_INFO.cityRegion}</dd>
              </div>
              <div className="spec-ledger-row">
                <dt>Schedules &amp; syllabi</dt>
                <dd>Provided directly upon enquiry for upcoming batches or tailored enterprise cohorts</dd>
              </div>
            </dl>
            </aside>
          </div>
        </div>
      </section>

      {/* 2. Three Verified Training Tracks */}
      <section className="section band-surface rule-bottom" aria-labelledby="training-tracks-heading">
        <div className="container">
          <div style={{ marginBottom: '2.5rem', maxWidth: '62ch' }}>
            <p className="eyebrow">Training Tracks</p>
            <h2 id="training-tracks-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Designed for enterprise adoption and individual career growth.
            </h2>
          </div>

          <div style={{ display: 'grid', gap: '2rem' }}>
            {TRAINING_PROGRAMS.map((program) => (
              <article
                key={program.slug}
                style={{
                  border: '1px solid var(--border-hairline)',
                  backgroundColor: 'var(--bg-paper)',
                  padding: 'clamp(1.5rem, 3.5vw, 2.25rem)',
                }}
              >
                <div className="split-grid">
                  <div>
                    <div style={{ display: 'flex', flexWrap: 'wrap', alignItems: 'center', gap: '0.75rem', marginBottom: '0.875rem' }}>
                      <span className="mono-index" style={{ color: 'var(--accent)', fontWeight: 500 }}>
                        TRACK {program.index}
                      </span>
                      <span className="practice-tag">{program.deliveryMode}</span>
                    </div>
                    <h3 className="heading-lg">{program.title}</h3>
                    <p style={{ marginTop: '0.875rem', color: 'var(--ink-secondary)' }}>
                      {program.summary}
                    </p>
                    <p style={{ marginTop: '0.875rem', fontSize: 'var(--text-sm)', color: 'var(--ink-muted)' }}>
                      <strong style={{ color: 'var(--ink-primary)' }}>Designed for:</strong> {program.audience}
                    </p>
                    <div style={{ marginTop: '1.5rem' }}>
                      <Link
                        to={`/contact?service=corporate-training&model=${encodeURIComponent(program.contactModel)}`}
                        className="inline-link"
                      >
                        Request curriculum or batch details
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
                    <h4 className="spec-ledger-title">Program Scope</h4>
                    <ul style={{ display: 'grid', gap: '0.875rem', marginTop: '1rem' }}>
                      {program.focusPoints.map((point) => (
                        <li
                          key={point}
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
                          <span>{point}</span>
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

      {/* 3. Selective Dark Section: Learning Formats */}
      <section className="section band-dark" aria-labelledby="formats-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">How Training Is Delivered</p>
            <h2 id="formats-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Practitioner-led instruction tailored to your team or schedule.
            </h2>
            <p className="lead-copy" style={{ marginTop: '1.25rem' }}>
              Every program is curated by specialists in supply chain, digital transformation,
              and ERP delivery—ensuring participants learn workflows grounded in real project
              environments rather than generic slides.
            </p>
            <div className="hero-actions">
              <Link to="/careers" className="btn btn-secondary">
                View Careers &amp; Train &amp; Hire
                <ArrowRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="pillars-list">
            {LEARNING_FORMATS.map((format) => (
              <article key={format.index} className="pillar-item">
                <span className="mono-index">{format.index}</span>
                <div>
                  <h3 className="heading-md" style={{ marginBottom: '0.375rem' }}>
                    {format.title}
                  </h3>
                  <p style={{ fontSize: 'var(--text-sm)', color: 'var(--ink-on-dark-muted)' }}>
                    {format.detail}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Nellore Center & Direct Enquiry */}
      <section className="section-compact band-stone" aria-labelledby="training-contact-heading">
        <div className="container split-grid">
          <div>
            <p className="eyebrow">Enquire or Enroll</p>
            <h2 id="training-contact-heading" className="section-title" style={{ marginTop: '0.875rem' }}>
              Discuss a corporate cohort or upcoming Nellore / online batch.
            </h2>
            <p style={{ marginTop: '1rem', color: 'var(--ink-secondary)', maxWidth: '52ch' }}>
              Tell us whether you are planning enterprise team upskilling or looking to join
              online or in-person IT classes. Our team will share current availability, relevant
              track structure, and next steps.
            </p>
            <div className="hero-actions">
              <Link to="/contact?service=corporate-training" className="btn btn-primary">
                {COMPANY_INFO.primaryCtaLabel}
                <ArrowUpRight size={16} aria-hidden="true" />
              </Link>
            </div>
          </div>

          <div className="spec-ledger">
            <h3 className="spec-ledger-title">Training &amp; Admissions Desk</h3>
            <dl className="spec-ledger-list">
              <div className="spec-ledger-row">
                <dt style={{ display: 'flex', alignItems: 'center', gap: '0.4rem' }}>
                  <MapPin size={14} aria-hidden="true" /> In-Person Center
                </dt>
                <dd>{COMPANY_INFO.addressLine}</dd>
              </div>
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
                  <Clock size={14} aria-hidden="true" /> Hours
                </dt>
                <dd>{COMPANY_INFO.hours}</dd>
              </div>
            </dl>
          </div>
        </div>
      </section>
    </div>
  );
}
