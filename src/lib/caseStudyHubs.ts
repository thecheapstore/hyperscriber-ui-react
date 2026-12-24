// Links every case study to the industry and location hubs that match its client, so the hub
// pages (which earn most of the site's impressions) get contextual internal links with
// descriptive anchors, and the case studies stop being dead ends.
// Copy rule: no hyphens or dashes in visible text, no invented facts.
import type { Project } from '@/data/portfolio/types';
import type { LandingTextItem } from '@/data/landingTypes';
import {
  TREE_PATH,
  LANDSCAPING_PATH,
  HOME_SERVICES_PATH,
  BUFFALO_PATH,
  ROCHESTER_PATH,
  USA_PATH,
  INDIA_PATH,
  AGRA_PATH,
  LUCKNOW_PATH,
} from '@/data/landingPaths';

const SERVICE_LINKS: Record<string, LandingTextItem> = {
  'website-development': {
    title: 'Website design and development',
    text: 'Fast, search ready websites for service businesses and brands, built to turn visitors into calls and enquiries.',
    link: { to: '/services/website-development/', label: 'Website design services' },
  },
  seo: {
    title: 'SEO and local SEO services',
    text: 'Technical SEO, service and area pages and Google Business Profile work for businesses that need local calls.',
    link: { to: '/services/seo/', label: 'SEO and local SEO services' },
  },
  'brand-identity-development': {
    title: 'Brand identity development',
    text: 'Logo systems, colour, type and packaging direction for brands that want to look established from day one.',
    link: { to: '/services/brand-identity-development/', label: 'Brand identity services' },
  },
};

const TREE: LandingTextItem = {
  title: 'Tree service website design and SEO',
  text: 'How we plan websites, service pages and local SEO for tree removal, trimming and arborist companies.',
  link: { to: TREE_PATH, label: 'Tree service marketing' },
};

const LANDSCAPING: LandingTextItem = {
  title: 'Landscaper SEO and web design',
  text: 'Websites, local SEO and lead generation for landscaping, lawn care, hardscaping and snow plowing companies.',
  link: { to: LANDSCAPING_PATH, label: 'Landscaping and lawn care marketing' },
};

const HOME_SERVICES: LandingTextItem = {
  title: 'Home services marketing',
  text: 'One system for contractors and home service companies: website, local SEO, Google Ads and follow up.',
  link: { to: HOME_SERVICES_PATH, label: 'Home services marketing' },
};

const BUFFALO: LandingTextItem = {
  title: 'Digital marketing agency in Buffalo NY',
  text: 'Our Western New York work for local service businesses in Buffalo, Erie County and nearby towns.',
  link: { to: BUFFALO_PATH, label: 'Buffalo NY digital marketing' },
};

const ROCHESTER: LandingTextItem = {
  title: 'Rochester NY web design and local SEO',
  text: 'Websites and local SEO for service businesses in Rochester and Monroe County.',
  link: { to: ROCHESTER_PATH, label: 'Rochester NY web design' },
};

const USA: LandingTextItem = {
  title: 'Home service marketing in the USA',
  text: 'How we plan websites, local SEO and lead generation for home service businesses across the United States.',
  link: { to: USA_PATH, label: 'Marketing agency for the USA' },
};

const INDIA: LandingTextItem = {
  title: 'Digital and influencer marketing in India',
  text: 'Websites, SEO, social media and influencer campaigns for Indian brands and D2C businesses.',
  link: { to: INDIA_PATH, label: 'Digital marketing in India' },
};

const AGRA: LandingTextItem = {
  title: 'Influencer and digital marketing in Agra',
  text: 'Creator led campaigns, websites and local visibility for brands and businesses in Agra.',
  link: { to: AGRA_PATH, label: 'Agra digital marketing' },
};

const LUCKNOW: LandingTextItem = {
  title: 'Digital marketing agency in Lucknow',
  text: 'Our home base: websites, SEO, social media and lead generation for businesses in Lucknow.',
  link: { to: LUCKNOW_PATH, label: 'Lucknow digital marketing' },
};

/** Up to 4 hub links that genuinely match this project's industry, location and service. */
export function caseStudyHubLinks(project: Project): LandingTextItem[] {
  const industry = project.about?.industry ?? '';
  const location = project.about?.location ?? '';
  const out: LandingTextItem[] = [];
  const push = (item?: LandingTextItem) => {
    if (item && !out.some((o) => o.link?.to === item.link?.to)) out.push(item);
  };

  const isTree = /tree|arbor/i.test(industry);
  const isLandscaping = /landscap|lawn|hardscap|snow/i.test(industry);
  const isHomeService = isTree || isLandscaping || /property|home improvement|construction|deck|fence|roof/i.test(industry);

  if (isTree) push(TREE);
  if (isLandscaping) push(LANDSCAPING);
  if (isHomeService) push(HOME_SERVICES);

  if (/buffalo|tonawanda|batavia|erie|amherst/i.test(location)) push(BUFFALO);
  if (/rochester/i.test(location)) push(ROCHESTER);
  if (/agra/i.test(location)) push(AGRA);
  if (/lucknow/i.test(location)) push(LUCKNOW);
  if (/india/i.test(location)) push(INDIA);
  if (/new york|usa/i.test(location)) push(USA);

  push(SERVICE_LINKS[project.serviceSlug]);

  return out.slice(0, 4).map((item) => {
    const label = item.link && project.hubLinkLabels?.[item.link.to];
    return label && item.link ? { ...item, link: { ...item.link, label } } : item;
  });
}

const industryWords = (p: Project) =>
  new Set(
    (p.about?.industry ?? '')
      .toLowerCase()
      .split(/[^a-z]+/)
      .filter((w) => w.length > 3 && !['services', 'service', 'concept'].includes(w)),
  );

/**
 * Related projects ranked by shared industry words, then same service, so a tree service case
 * study links to other tree service work instead of always the same first three projects.
 */
export function rankRelatedProjects(current: Project, all: Project[], count = 3): Project[] {
  const words = industryWords(current);
  return all
    .filter((p) => !(p.slug === current.slug && p.serviceSlug === current.serviceSlug))
    .map((p, index) => {
      const shared = [...industryWords(p)].filter((w) => words.has(w)).length;
      const sameService = p.serviceSlug === current.serviceSlug ? 1 : 0;
      const sameClient = p.slug === current.slug ? 1 : 0;
      return { p, score: sameClient * 4 + shared * 2 + sameService, index };
    })
    .sort((a, b) => b.score - a.score || a.index - b.index)
    .slice(0, count)
    .map((x) => x.p);
}
