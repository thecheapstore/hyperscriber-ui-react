import type { LucideIcon } from 'lucide-react';

export interface TeamProjectRef {
  serviceSlug: string;
  slug: string;
}

/** A labeled group of project refs, used to render a tabbed project switcher (e.g. "Web Development" / "Brand Identity"). */
export interface TeamProjectGroup {
  label: string;
  projects: TeamProjectRef[];
}

export interface DoCard {
  title: string;
  description: string;
}

export interface CtaLink {
  label: string;
  href: string;
  external?: boolean;
}

export interface ExperienceItem {
  role: string;
  org: string;
  /** Display period, for example "Sep 2026 to present". */
  period?: string;
  /** Optional location shown beside the period. */
  location?: string;
  /** Optional one or two sentence summary of the role. */
  detail?: string;
}

/** A press release placement or news feature that mentions the member. */
export interface PressFeature {
  outlet: string;
  title: string;
  url: string;
  /** Display date, for example "24 Sep 2026". */
  date: string;
  /** ISO date (YYYY-MM-DD) used for datePublished in structured data. */
  isoDate?: string;
  note?: string;
}

/** A crawlable related link rendered in the "Explore more" section of a profile. */
export interface RelatedLink {
  label: string;
  href: string;
  description: string;
  external?: boolean;
}

/** A verified certification, used for hasCredential structured data. */
export interface ProfileCredential {
  name: string;
  issuer: string;
  /** Month and year or year, for display only. */
  date?: string;
}

/** Another organization the member works for, used for worksFor structured data. */
export interface OtherEmployer {
  name: string;
  url?: string;
  locality?: string;
  region?: string;
  country?: string;
}

export interface ProfileFAQItem {
  question: string;
  answer: string;
}

export type ProjectsVariant = 'cards' | 'portfolio' | 'linkedin';

export interface TalentCategory {
  title: string;
  description: string;
}

export interface TalentIntro {
  heading: string;
  description: string;
}

export interface TalentWorkflowStep {
  label: string;
  icon: LucideIcon;
}

export interface FoundingTeamMember {
  slug: string;
  name: string;
  roleLine?: string;
  title: string;
  image: string;
  imagePosition?: string;
  heroImageAlt?: string;
  /** Optional override for the Founding Team grid card only, falls back to `image` when omitted. */
  listingImage?: string;
  listingImagePosition?: string;
  cardIntro: string;
  cardBadges: string[];
  heroBadges: string[];
  heroTagline?: string;
  /** Optional short supporting line rendered under the hero tagline, e.g. a secondary role summary. */
  heroSupportingLine?: string;
  primaryCta: CtaLink;
  secondaryCta: CtaLink;
  aboutHeading: string;
  aboutParagraphs: string[];
  journey: string[];
  whatIDo: DoCard[];
  techStack: string[];
  techStackHeading?: string;
  projectsVariant: ProjectsVariant;
  projects?: TeamProjectRef[];
  /** When set (2+ groups), the 'cards' variant renders a tabbed switcher instead of a single flat grid. */
  projectGroups?: TeamProjectGroup[];
  portfolioUrl?: string;
  portfolioImage?: string;
  /** Descriptive alt text for the portfolio preview image. */
  portfolioImageAlt?: string;
  /** Optional second CTA shown alongside the portfolio link (e.g. "Work With Manasvi" -> /contact). */
  secondaryPortfolioCta?: CtaLink;
  /** Adds a Talent Manager tab (Calibre influencer campaigns) beside the personal portfolio preview. */
  showTalentCampaigns?: boolean;
  philosophyHeading: string;
  philosophyPoints: string[];
  beyondHeading: string;
  beyondItems: string[];
  funFacts: string[];
  finalCtaHeading: string;
  finalCtaButtons: CtaLink[];
  achievements?: string[];
  achievementsHeading?: string;
  achievementsPosition?: 'after-journey' | 'after-beyond';
  experience?: ExperienceItem[];
  industries?: string[];
  faqs?: ProfileFAQItem[];
  /** Optional talent management / creator representation capability section. */
  talentIntro?: TalentIntro;
  talentCategories?: TalentCategory[];
  talentWorkflow?: TalentWorkflowStep[];
  /** schema.org Person "knowsAbout" values, omitted from structured data when unset. */
  knowsAbout?: string[];
  /** Short schema.org jobTitle, for example "Founder and CEO". Falls back to roleLine. */
  jobTitle?: string;
  /** Home city for schema.org address, for example "Lucknow". Omitted from structured data when unset. */
  locality?: string;
  region?: string;
  country?: string;
  /** Extra profile URLs for schema.org sameAs (LinkedIn, Instagram, personal site). Press links never go here. */
  sameAs?: string[];
  /** Other organizations the member currently works for, added to worksFor alongside Calibre Associates. */
  otherEmployers?: OtherEmployer[];
  credentials?: ProfileCredential[];
  /** Press release features and news mentions, rendered in an "In the News" section and added to Person JSON-LD as subjectOf. */
  pressFeatures?: PressFeature[];
  relatedLinks?: RelatedLink[];
  /** Shows the 2026 Meta Ads results report (src/data/portfolio/tejMetaAds2026.ts) after "What I Do". */
  showMetaAdsReport2026?: boolean;
  relatedLinksHeading?: string;
  /** Overrides the default "{name} | Founding Team | Calibre Associates" page title. */
  metaTitle?: string;
  /** Overrides cardIntro as the meta/OG description when a longer, SEO-specific description is needed. */
  metaDescription?: string;
}
