# Trivora Tech Consulting — Website

A responsive React + TypeScript website for **Trivora Tech Consulting Pvt Ltd**, rebuilt from an audit of [https://www.trivoraconsulting.com/](https://www.trivoraconsulting.com/).

## Stack

- **React 18** + **TypeScript**
- **Vite** for bundling and development
- **React Router v6** for multi-page routing
- **Lucide React** for restrained UI icons
- Custom CSS design tokens (`src/styles/tokens.css`, `src/styles/global.css`)

## Routes

- `/` — Homepage (Positioning, Audiences, Lean Operating Model, Core Practices, Engagement Models, Enquiry CTA)
- `/services` — Services Overview & Engagement Models Comparison
- `/services/supply-chain-consulting` — Supply Chain Consulting Practice
- `/services/it-consulting` — IT Consulting Practice
- `/services/it-development` — IT Development & 24/7 Support Practice
- `/services/corporate-training` — Corporate Training & Talent Enablement Practice
- `/training` — Corporate ERP/Supply Chain Training & Nellore Online/In-Person IT Classes
- `/about` — Company Overview & Operating Philosophy
- `/careers` — Careers, Direct Consultant Network & Train & Hire Pathways
- `/contact` — Business Contact Details & Validated Project Enquiry Form
- `*` — Helpful 404 Not Found Page

## Local Setup

```bash
npm install
npm run dev
```

To typecheck and build for production:

```bash
npm run typecheck
npm run build
npm run preview
```

## Contact Form Backend Integration

By default, the `/contact` form performs client-side validation and **never simulates a successful submission** when no backend endpoint is configured—instead presenting a clear notice with a pre-filled `mailto:info@trivoraconsulting.com` link and copy-to-clipboard enquiry summary.

To enable live server submissions, set `VITE_CONTACT_ENDPOINT` in `.env` (or your hosting environment) to a `POST` endpoint that accepts JSON payloads with `{ fullName, email, phone, organization, service, engagementModel, message }` and returns HTTP `2xx` on success:

```env
VITE_CONTACT_ENDPOINT=https://your-api.example.com/api/contact
```

## Outstanding Assets & Client Inputs

1. **About Page History & Leadership**: The live site's `/about` page contained unedited Wix template placeholders ("Value Title", "First–Fifth Milestone"). Company founding year, verified milestones, and leadership biographies were omitted rather than fabricated.
2. **Case Studies & Testimonials**: No verified client logos, case studies, certifications, or testimonials exist on the live site; placeholder blocks from `/services` were removed.
3. **Legal Pages**: No Privacy Policy or Terms of Service pages exist on the live site; add verified legal text before publishing if required for compliance.
4. **Social Profile URLs**: Footer social links on the live site pointed to generic domains (`facebook.com`, `linkedin.com`, etc.) rather than Trivora profiles and were omitted until official profile URLs are confirmed.
5. **Logo Source**: Current header/footer logos use the existing `2000x1000` PNG extracted from the live site (`public/assets/trivora-logo.png`). A clean SVG master from the brand owner would improve sharpness on ultra-high-DPI displays.
