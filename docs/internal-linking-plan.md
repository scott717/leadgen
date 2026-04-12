# Internal Linking & SEO Silo Plan (50-Mile Cincinnati Expansion)

## 1) Geographic cluster model
- **Primary hub:** `/cincinnati-oh-roofing`
- **Ring 1 (core suburbs):** Mason, West Chester, Blue Ash, Loveland, Milford, Florence KY
- **Ring 2 (outer markets):** Hamilton, Fairfield, Middletown, Lebanon, Wilmington, Dayton edge neighborhoods

Each city page links to:
1. Parent hub (`/cincinnati-oh-roofing`)
2. 7 core service pages (`/services/*`)
3. 3 nearby city pages in same ring

## 2) Service silo architecture
- Master service pages:
  - `/services/roof-repair`
  - `/services/roof-replacement`
  - `/services/storm-damage`
  - `/services/hail-damage`
  - `/services/insurance-claims`
  - `/services/gutters`
  - `/services/siding`
- City-service hybrids for scale:
  - `/cincinnati-oh/roof-repair`
  - `/mason-oh/roof-repair`

## 3) Crawl and authority flow
- Footer includes city cluster links + legal pages
- Each city page includes FAQ with local modifiers
- Breadcrumb structured data enforces topical hierarchy
- Related links block ties nearby locations and adjacent services

## 4) Content governance for AI retrieval
- Keep concise Q/A blocks on every city page
- Keep NAP + area served + disclaimers consistent
- Use JSON-LD per page with LocalBusiness + FAQPage + Service entities
