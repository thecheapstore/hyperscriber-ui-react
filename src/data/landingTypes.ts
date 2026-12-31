// Shared types for the industry and location hub pages.
// Every fact here comes from SOURCES.md or from the case study data in src/data/portfolio.
// Visible copy follows the site rule: no hyphens or dashes, no invented numbers, no invented addresses.

export interface LandingFaq {
  question: string;
  answer: string;
}

export interface LandingLink {
  to: string;
  label: string;
}

export interface LandingTextItem {
  title: string;
  text: string;
  link?: LandingLink;
}

export interface LandingProcessStep {
  title: string;
  description: string;
}

export interface LandingProjectRef {
  serviceSlug: string;
  slug: string;
}

export interface LandingProofNote {
  /** Descriptive anchor text, links to the case study */
  anchor: string;
  to: string;
  /** Text that follows the anchor */
  text: string;
}

export interface LandingBase {
  slug: string;
  /** Canonical route path with a trailing slash */
  path: string;
  /** Full <title> tag */
  title: string;
  /** Short label for navigation menus and footer links */
  navLabel: string;
  /** One sentence summary for cards and menus */
  summary: string;
  /** Meta description, 140 to 160 characters */
  metaDescription: string;
  h1: string;
  eyebrow: string;
  /** The direct answer block shown under the H1 and reused by answer engines */
  answer: string;
  processTitle: string;
  processIntro: string;
  process: LandingProcessStep[];
  faqs: LandingFaq[];
  ctaHeadline: string;
  ctaDescription: string;
  /** Other hub pages worth linking to from the bottom of the page */
  explore: LandingTextItem[];
}

export interface IndustryPage extends LandingBase {
  serviceName: string;
  serviceType: string;
  areaServed: string[];
  /** Extra rows for the "At a glance" card beside the hero. Case study counts are added by the page itself. */
  quickFacts?: { label: string; value: string }[];
  /** A numbered list of practical ideas, each tied to a real case study. Rendered as a section and as ItemList schema. */
  ideas?: { title: string; intro: string; items: LandingTextItem[] };
  loss: { title: string; intro: string; items: LandingTextItem[] };
  build: { title: string; intro: string; items: LandingTextItem[] };
  proof: {
    title: string;
    intro: string;
    notes: LandingProofNote[];
    websiteRefs: LandingProjectRef[];
    seoTitle: string;
    seoIntro: string;
    seoRefs: LandingProjectRef[];
  };
}

export interface LocationPage extends LandingBase {
  about: { title: string; paragraphs: string[]; links: LandingLink[] };
  services: { title: string; intro: string; items: LandingTextItem[] };
  areas: { title: string; intro: string; places: string[]; note: string };
  /** Optional extra card section shown before the case study grid, for proof that is not a portfolio case study (for example talent campaign work). */
  highlights?: { eyebrow?: string; title: string; intro: string; items: LandingTextItem[] };
  /** Optional card section shown right after the services, for practical detail on how the work is done. */
  method?: { eyebrow: string; title: string; intro: string; items: LandingTextItem[] };
  /** Optional block that renders the selected influencer campaigns (logos, creators, outcomes) from src/data/influencerCampaigns.ts, shown before the case study grid. */
  influencerWork?: { eyebrow?: string; title: string; intro: string };
  /** Optional chip list linking to the city pages for influencer marketing. */
  cityLinks?: { title: string; intro: string };
  proof: { title: string; intro: string; refs: LandingProjectRef[] };
  quickFacts: { label: string; value: string }[];
  business: {
    name: string;
    telephone: string;
    email: string;
    /** Leave the address out where we have no office, so schema never claims one. */
    addressLocality?: string;
    addressRegion?: string;
    addressCountry?: string;
    areaServed: { type: 'City' | 'AdministrativeArea' | 'Country'; name: string }[];
    description: string;
  };
}

