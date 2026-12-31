import type { LocationPage } from "../landingTypes";
import {
  BUFFALO_PATH,
  BUFFALO_ADS_PATH,
  ROCHESTER_PATH,
  USA_PATH,
  CANADA_PATH,
  TREE_PATH,
  LANDSCAPING_PATH,
  HOME_SERVICES_PATH,
} from "../landingPaths";

// North America hub pages: the USA national hub, the Canada page and the Buffalo Google Ads
// and lead generation page. Every fact comes from SOURCES.md, the services data or the case
// studies in src/data/portfolio. No office address is claimed in the USA or Canada, no Canadian
// client is implied, and no ad results or ROI figures are published.
// Visible copy follows the site rule: no hyphens or dashes, no invented numbers.

const usaPage: LocationPage = {
  slug: "united-states",
  path: USA_PATH,
  title: "Home Service Marketing Agency in the USA | Calibre Associates",
  navLabel: "United States",
  summary:
    "Web design, local SEO, Google Ads and lead generation, AI receptionist and CRM follow up for tree service, landscaping, lawn care and other home service companies across the USA.",
  metaDescription:
    "Home service marketing agency for US tree service, landscaping and lawn care companies: web design, local SEO, Google Ads and CRM follow up. Book a free call.",
  h1: "Home Service Marketing Agency in the USA for Tree Service, Landscaping and Lawn Care Companies",
  eyebrow: "UNITED STATES",
  answer:
    "Calibre Associates is a home service marketing agency for tree service, landscaping, lawn care and other home service companies in the USA. We design websites with a page for every service and every town you work in, run local SEO and Google Business Profile management, manage Google Ads, Local Services Ads and Meta Ads, and connect every call and form to a CRM with automatic follow up and an AI receptionist. Projects run remotely from our head office in Lucknow, India, and US clients reach us on our Buffalo line, +1 716 355 1231. Our case studies are home service businesses in Western New York, and our founder works inside one: Abhijeet Jain is Managing Director of 716 Lawn Care in Buffalo.",
  about: {
    title: "A marketing agency that also runs a home service company",
    paragraphs: [
      "Most agencies learn the home service trades from client calls. Our Founder and CEO, Abhijeet Jain, is Managing Director of 716 Lawn Care, a Buffalo landscaping, lawn care and snow plowing company, with ownership of its operations, crews, sales and marketing. Before that role, his consultant work for the same company covered website development, organic lead generation, paid campaigns, high converting pages and local SEO, delivered through Calibre Associates.",
      "That shapes what we build. A homeowner with a split oak or a buried driveway is on a phone, comparing two or three listings, and calls whoever looks trustworthy and answers first. So every project ends in the same place: a site and a Google Business Profile that answer the job and the town, ads that only pay for the searches that become work, and a follow up system that replies while the crew is still on the roof or up the tree.",
      "We have no office in the USA. Calibre Associates is run from Lucknow, Uttar Pradesh, India, and US clients reach us on +1 716 355 1231, by email or through a booked call. Our proof sits in New York, around Buffalo, Rochester and Syracuse, and the same remote process works for a lawn care company in any state.",
    ],
    links: [
      { to: "/our-team/abhijeet-jain/", label: "Meet Abhijeet Jain, Founder and CEO" },
      { to: LANDSCAPING_PATH, label: "Marketing for landscapers in New York" },
      { to: "/portfolio/", label: "Browse home service case studies" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Home service marketing services for US companies",
    intro:
      "Hire us for one piece or for the whole system. Each card links to the service behind it.",
    items: [
      {
        title: "Home service web design",
        text: "Fast, mobile first websites with a page for each service and each town, an emergency path for urgent jobs and an estimate form on every page. Arborix Tree Services links six service pages to 62 community pages through a mega menu that still works on a phone.",
        link: { to: "/services/website-development/", label: "Home service website design" },
      },
      {
        title: "Local SEO and Google Business Profile",
        text: "Technical fixes, schema, town pages written from real local detail, and a profile with the right primary category for the season. For 716 Lawn Care we rebuilt 30 near identical location pages and made Snow Removal Service the primary category before winter.",
        link: { to: "/services/seo/", label: "Local SEO for home service companies" },
      },
      {
        title: "Google Ads and Local Services Ads",
        text: "Search and local campaigns aimed at the jobs you most want, such as tree removal, sod installation or snow plowing, plus Local Services Ads for eligible categories, where you pay per lead instead of per click.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Google Ads and lead generation" },
      },
      {
        title: "Meta Ads for seasonal demand",
        text: "Facebook and Instagram campaigns with lead forms and retargeting that reach homeowners before they search, useful for spring cleanup offers, patio season and early snow contract signups.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Meta Ads for home service companies" },
      },
      {
        title: "AI receptionist and CRM follow up",
        text: "Every call, form and message in one pipeline, with automatic text and email follow up, missed call text back, reminders and an AI receptionist that answers around the clock and books estimates. We work with CRM platforms such as GoHighLevel.",
        link: { to: "/services/ai-automation-solutions/", label: "AI receptionist and CRM automation" },
      },
    ],
  },
  highlights: {
    eyebrow: "TRADES",
    title: "Home service trades we know best",
    intro:
      "Our case studies cluster in a few trades. Each industry page explains the full approach and shows the matching work.",
    items: [
      {
        title: "Tree service companies",
        text: "Looking for a tree service SEO company? Our tree page covers local SEO, web design and lead generation for removal, trimming, stump grinding and storm work, with the sites we have built from Buffalo to Rochester.",
        link: { to: TREE_PATH, label: "Tree service SEO company" },
      },
      {
        title: "Landscaping and lawn care companies",
        text: "If you are comparing lawn care marketing agencies, start here. Our landscaping and lawn care page explains the SEO, website and lead generation work for mowing, hardscaping and snow plowing, with 716 Lawn Care as the working example.",
        link: { to: LANDSCAPING_PATH, label: "Lawn care marketing agency" },
      },
      {
        title: "Decks, fencing, snow and other home services",
        text: "Deck builders, fence and patio contractors and snow removal companies need the same foundation: a page per service and town, an honest service area and fast follow up.",
        link: { to: HOME_SERVICES_PATH, label: "Home services marketing agency" },
      },
    ],
  },
  areas: {
    title: "Where our US home service work is",
    intro:
      "We take on home service companies anywhere in the USA. These are the places our published case studies cover, all in New York State.",
    places: [
      "Buffalo",
      "Amherst",
      "North Tonawanda",
      "Erie County",
      "Niagara County",
      "Rochester",
      "Monroe County",
      "Batavia",
      "Syracuse",
      "Finger Lakes",
      "Western New York",
    ],
    note: "Outside New York, projects follow the same remote process: a discovery call on our Buffalo line, a written audit and plan, then a phased build. Every town page is written from the places your crews actually work.",
  },
  proof: {
    title: "US home service companies we have built for",
    intro:
      "Real website and local SEO projects for tree service, landscaping, lawn care, deck building and snow removal companies in New York. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "716-lawn-care" },
      { serviceSlug: "website-development", slug: "wny-tree-specialists" },
      { serviceSlug: "website-development", slug: "arborix-tree-services" },
      { serviceSlug: "website-development", slug: "apex-tree-service" },
      { serviceSlug: "website-development", slug: "tree-craft-tree-services" },
      { serviceSlug: "website-development", slug: "buffalo-deck-builders" },
      { serviceSlug: "website-development", slug: "meta-services-ny" },
      { serviceSlug: "website-development", slug: "kp-landscaping" },
      { serviceSlug: "seo", slug: "meta-tree-services-ny" },
    ],
  },
  quickFacts: [
    { label: "North America phone", value: "+1 716 355 1231" },
    { label: "Email", value: "info@calibreassociates.com" },
    { label: "Head office", value: "Lucknow, Uttar Pradesh, India (no US office)" },
    { label: "Founder", value: "Abhijeet Jain, also Managing Director of 716 Lawn Care, Buffalo NY" },
    { label: "Trades", value: "Tree service, landscaping, lawn care, decks and snow removal" },
  ],
  business: {
    name: "Calibre Associates, United States",
    telephone: "+1 716 355 1231",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "Country", name: "United States" },
      { type: "AdministrativeArea", name: "New York" },
      { type: "City", name: "Buffalo" },
      { type: "City", name: "Rochester" },
      { type: "City", name: "Syracuse" },
    ],
    description:
      "Home service marketing agency for US tree service, landscaping, lawn care and contractor companies: web design, local SEO, Google Ads, Local Services Ads, Meta Ads, AI receptionist and CRM follow up, run remotely with a North America phone line in Buffalo.",
  },
  processTitle: "How a US home service project works",
  processIntro: "Remote from the first call, with a written plan before anything is built.",
  process: [
    { title: "Call or book", description: "Call +1 716 355 1231 or book a free strategy call. Tell us your trade, your towns and which jobs pay best." },
    { title: "Audit the lead path", description: "We follow a lead from search to booked estimate: your site, your Google Business Profile, your ads and what happens to calls and forms." },
    { title: "Service and town map", description: "We list every service and every town worth winning, then plan one page for each before any design starts." },
    { title: "Build and connect", description: "We build or fix the site, the profile, the tracking and the CRM pipeline, then launch in phases." },
    { title: "Ads and seasons", description: "Where ads make sense we launch them around your busy season and the jobs with the best margin." },
    { title: "Report and improve", description: "We review calls, forms and search data with you and move effort toward what books real work." },
  ],
  faqs: [
    {
      question: "What does a home service marketing agency do?",
      answer:
        "It gets a home service company found, called and booked. That means a website with a page for each service and town, local SEO and Google Business Profile management for the map results, paid ads such as Google Ads, Local Services Ads and Meta Ads for demand you want now, and CRM follow up so every call and form gets a fast answer. Calibre Associates does all four and connects them.",
    },
    {
      question: "Do you work with home service companies outside New York?",
      answer:
        "Yes. We take on tree service, landscaping, lawn care and contractor businesses anywhere in the USA. Our published case studies are in New York, around Buffalo, Rochester and Syracuse, and the same remote process applies in every state.",
    },
    {
      question: "Do you have an office in the USA?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, India. US clients reach us on our Buffalo line, +1 716 355 1231, by email at info@calibreassociates.com or through a booked call, and projects are managed remotely through scheduled calls and shared updates.",
    },
    {
      question: "How much does home service marketing cost?",
      answer:
        "There is no fixed price on this page, because cost depends on how many service and town pages you need, whether ads are included and how much CRM and automation work is involved. Ad spend depends on your market and your average job value. Book a free strategy call and we will send a scoped quote.",
    },
    {
      question: "Which is better for a landscaping or tree company, SEO or Google Ads?",
      answer:
        "Most need both. Google Ads and Local Services Ads can bring calls soon after launch, while local SEO and a strong Google Business Profile build over months and keep working when ad spend stops. We usually fix the site and profile first, then add ads for the services and seasons with the best margin.",
    },
    {
      question: "How do you make sure leads are not lost after they come in?",
      answer:
        "Every call, form and message lands in one CRM pipeline with automatic text and email follow up, missed call text back and reminders, and an AI receptionist can answer and book estimates around the clock. On one site we audited, Ashton Services NY, an old form script was forwarding real inquiries to a former vendor's inbox, so we check the whole path, not only the ads.",
    },
  ],
  ctaHeadline: "Ready to Book More Home Service Jobs?",
  ctaDescription:
    "Book a free strategy call or ring our Buffalo line and we will show you where your website, profile and follow up are losing jobs today.",
  explore: [
    {
      title: "Digital marketing agency in Buffalo NY",
      text: "Our North America line and our Western New York work.",
      link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
    },
    {
      title: "Google Ads and lead generation in Buffalo",
      text: "PPC management, landing pages and follow up for Western New York companies.",
      link: { to: BUFFALO_ADS_PATH, label: "Buffalo Google Ads and lead generation" },
    },
    {
      title: "Web design and SEO in Rochester NY",
      text: "Our Rochester and Monroe County work, including Apex Tree Service.",
      link: { to: ROCHESTER_PATH, label: "Rochester NY web design and local SEO" },
    },
    {
      title: "Home service marketing in Canada",
      text: "Web design, local SEO and lead generation for Ontario contractors.",
      link: { to: CANADA_PATH, label: "Home service marketing in Canada" },
    },
  ],
};

const canadaPage: LocationPage = {
  slug: "canada",
  path: CANADA_PATH,
  title: "Home Service Marketing Agency in Canada | Calibre Associates",
  navLabel: "Canada",
  summary:
    "Web design, local SEO and lead generation for Canadian landscaping, lawn care, tree service and contractor businesses, starting with Toronto, the GTA, Hamilton, Niagara and Ottawa.",
  metaDescription:
    "Home service marketing in Canada: web design, local SEO and lead generation for Ontario landscaping, lawn care and tree companies. Book a free strategy call.",
  h1: "Home Service Marketing in Canada: Web Design, Local SEO and Lead Generation for Ontario Contractors",
  eyebrow: "CANADA AND ONTARIO",
  answer:
    "Calibre Associates builds websites, runs local SEO and Google Business Profile work, and sets up lead generation and CRM follow up for landscaping, lawn care, tree service and contractor businesses in Canada, starting with Ontario: Toronto and the GTA, Hamilton, the Niagara Region and Ottawa. We are open about our proof. Every case study we publish is a home service company in Western New York, a short drive across the Niagara River from the Ontario border, and we have no Canadian case studies yet. Canadian projects follow the same remote process, written with Canadian spelling, Ontario place names and the units your customers use. Call +1 716 355 1231 or book a free strategy call.",
  about: {
    title: "Why we are starting with Ontario",
    paragraphs: [
      "Our home service work is concentrated around Buffalo, which faces Fort Erie across the Niagara River. The climate, the trades and the seasons on the Ontario side look a lot like the ones we already market for: spring cleanups, a long mowing season, fall work and then snow. A landscaping company in Hamilton or St. Catharines sells to homeowners with the same questions as one in Amherst or North Tonawanda.",
      "What changes is the detail. Canadian customers notice American spelling, a service area written with the wrong municipality names or prices that read as US dollars. A Google Business Profile for a Mississauga or Ottawa company should list the places your customers actually type into search, and the website should match it word for word. We plan for those details before a page is written.",
      "We have no office in Canada, and no Canadian clients to point to yet. Calibre Associates is run from Lucknow, India, and North American clients reach us on our Buffalo line, +1 716 355 1231. Ontario and our Buffalo line share Eastern Time, so call times are easy to line up. Our founder, Abhijeet Jain, is Managing Director of 716 Lawn Care in Buffalo, so the seasonal side of the work is something we run, not only something we write about.",
    ],
    links: [
      { to: "/our-team/abhijeet-jain/", label: "Meet Abhijeet Jain, Founder and CEO" },
      { to: BUFFALO_PATH, label: "Our Buffalo and Western New York work" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Web design, local SEO and lead generation for Canadian companies",
    intro:
      "The same system we build for Western New York, adjusted for Canadian customers, Canadian places and Canadian search.",
    items: [
      {
        title: "Website design for Ontario contractors",
        text: "Fast, mobile first sites with a page for each service and each municipality you serve, a call first path for urgent jobs and an estimate form on every page. TMP Landscaping shows the pattern: 35 service pages, 6 regional hubs and 62 community pages that each state what is offered where.",
        link: { to: "/services/website-development/", label: "Website design and development" },
      },
      {
        title: "Local SEO for Canadian towns",
        text: "Town pages written from real local detail, schema with Canadian addresses and postal codes, and internal links between every service and every place. Toronto searches often name a district such as Etobicoke, North York or Scarborough, so the page plan follows how people search, not only city limits.",
        link: { to: "/services/seo/", label: "Local SEO services" },
      },
      {
        title: "Google Business Profile for Canadian service areas",
        text: "Categories, written service descriptions and a service area built from the Ontario municipalities your crews really drive to. For KP Landscaping in New York we replaced a duplicated town list with verified towns, and we apply the same check to every Canadian profile.",
        link: { to: "/services/seo/projects/kp-landscaping/", label: "KP Landscaping profile case study" },
      },
      {
        title: "Lead generation with Google Ads and Meta Ads",
        text: "Search campaigns aimed at the jobs you want, Facebook and Instagram lead forms for seasonal offers, and landing pages built for one action. Budgets run in the currency of your own ad account and targeting follows your service area, not a radius drawn across the border.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
      },
      {
        title: "CRM follow up and AI receptionist",
        text: "Every call, form and message in one pipeline, with automatic text and email follow up, reminders and an AI receptionist that answers and books estimates around the clock.",
        link: { to: "/services/ai-automation-solutions/", label: "CRM and AI receptionist setup" },
      },
    ],
  },
  highlights: {
    eyebrow: "CANADIAN DETAILS",
    title: "What a Canadian home service website needs that a US template misses",
    intro:
      "None of these are hard. They are simply the details that tell an Ontario homeowner the company is local.",
    items: [
      {
        title: "Canadian spelling throughout",
        text: "Colour, neighbourhood, centre and metre in the copy, the headings, the alt text and the Google Business Profile, so nothing reads as imported.",
      },
      {
        title: "The units your customers use",
        text: "Metric or imperial, whichever your customers actually quote in, used the same way on every page, estimate form and ad.",
      },
      {
        title: "Provinces, municipalities and postal codes",
        text: "Addresses written as city, province and postal code, service areas named the way Ontario names them, and schema that matches the profile exactly.",
      },
      {
        title: "Prices and offers in Canadian dollars",
        text: "If you show starting prices or seasonal offers, they are written as Canadian dollars so no one has to guess.",
      },
      {
        title: "Regional structure for big service areas",
        text: "The GTA, Hamilton, Niagara and Ottawa are separate searches. Like the Buffalo and Rochester hubs we built for Branch Experts, each region gets its own hub and its own town pages.",
        link: { to: "/services/website-development/projects/branch-experts-rochester/", label: "Branch Experts two market build" },
      },
      {
        title: "Seasonal services in the right months",
        text: "Spring cleanups, mowing, fall work and snow removal shown when customers search for them, with snow pages ready before winter bookings open.",
      },
    ],
  },
  areas: {
    title: "Ontario markets we are taking on first",
    intro:
      "These are the Ontario areas we are focusing on first. We do not have Canadian case studies here yet, so this list is our starting plan, not a client map.",
    places: [
      "Toronto",
      "Mississauga",
      "Brampton",
      "Vaughan",
      "Markham",
      "Oakville",
      "Burlington",
      "Hamilton",
      "St. Catharines",
      "Niagara Falls",
      "Welland",
      "Fort Erie",
      "Ottawa",
      "Ontario",
    ],
    note: "Outside Ontario, we take on Canadian home service companies through the same remote process. Tell us your province and towns and we will be straight with you about fit.",
  },
  proof: {
    title: "Our proof is across the border in Western New York",
    intro:
      "These are New York home service companies, not Canadian ones. They show the kind of sites and local SEO we would build for an Ontario company. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "tmp-landscaping" },
      { serviceSlug: "website-development", slug: "716-lawn-care" },
      { serviceSlug: "website-development", slug: "arborix-tree-services" },
      { serviceSlug: "website-development", slug: "branch-experts-rochester" },
      { serviceSlug: "seo", slug: "kp-landscaping" },
      { serviceSlug: "seo", slug: "meta-services-ny" },
    ],
  },
  quickFacts: [
    { label: "North America phone", value: "+1 716 355 1231" },
    { label: "Email", value: "info@calibreassociates.com" },
    { label: "Head office", value: "Lucknow, Uttar Pradesh, India (no Canadian office)" },
    { label: "Starting with", value: "Toronto, the GTA, Hamilton, Niagara Region and Ottawa" },
    { label: "Case studies", value: "Western New York home service companies, none in Canada yet" },
  ],
  business: {
    name: "Calibre Associates, serving Canada",
    telephone: "+1 716 355 1231",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "Country", name: "Canada" },
      { type: "AdministrativeArea", name: "Ontario" },
      { type: "City", name: "Toronto" },
      { type: "City", name: "Hamilton" },
      { type: "AdministrativeArea", name: "Niagara Region" },
      { type: "City", name: "Ottawa" },
    ],
    description:
      "Web design, local SEO, Google Business Profile management, lead generation and CRM follow up for Canadian landscaping, lawn care, tree service and contractor businesses, starting with Ontario, run remotely with a North America phone line.",
  },
  processTitle: "How a Canadian project works",
  processIntro: "Remote, on Eastern Time, and written for Canadian customers from the first draft.",
  process: [
    { title: "Call or book", description: "Call +1 716 355 1231 or book a free strategy call. Tell us your trade, your province and the municipalities you serve." },
    { title: "Audit", description: "We review your site, your Google Business Profile and how you show up for searches in your own towns and districts." },
    { title: "Service and place map", description: "We plan one page per service and per place worth winning, grouped into regional hubs where the service area is large." },
    { title: "Build in Canadian English", description: "We build or fix the site and profile with Canadian spelling, local place names, postal codes and your units." },
    { title: "Launch and follow up", description: "We submit the new pages to search engines, connect your CRM and follow up, and add ads where they make sense." },
  ],
  faqs: [
    {
      question: "Do you do marketing for landscaping companies in Canada?",
      answer:
        "Yes. We build websites, run local SEO and Google Business Profile work, and set up lead generation and CRM follow up for landscaping, lawn care, tree service and contractor businesses in Canada, starting with Ontario. Projects run remotely, with calls booked on Eastern Time.",
    },
    {
      question: "Do you have Canadian clients or case studies?",
      answer:
        "Not yet, and we will not pretend otherwise. Our published case studies are home service companies in Western New York, around Buffalo and Rochester, a short drive from the Ontario border. They show exactly how we would plan and build for an Ontario company.",
    },
    {
      question: "Will my website use Canadian spelling and metric units?",
      answer:
        "Yes. We write in Canadian English, with colour, neighbourhood and centre, use the units your customers quote in, and format addresses as city, province and postal code. The same wording goes into your Google Business Profile, so the site and the listing match.",
    },
    {
      question: "Can you do local SEO for Toronto, the GTA and Hamilton?",
      answer:
        "Yes. A large service area like the GTA works best split into regional hubs with a page for each municipality or district people search for, such as Mississauga, Oakville or North York, each written from real local detail. Nobody can honestly promise a ranking position in a market that competitive, but a structure like that competes properly.",
    },
    {
      question: "How do I contact you from Canada?",
      answer:
        "Call our North America line on +1 716 355 1231, email info@calibreassociates.com or book a free strategy call online. Ontario and our Buffalo line share Eastern Time, so calls fit your working day.",
    },
    {
      question: "Can you run Google Ads for a Canadian home service business?",
      answer:
        "Yes. We set up Google Ads and Meta Ads aimed at your own service area, send them to landing pages built for one action and connect every lead to a CRM for fast follow up. Budgets run in the currency of your own ad account, and we track which leads turn into booked jobs.",
    },
  ],
  ctaHeadline: "Ready to Win More Home Service Work in Ontario?",
  ctaDescription:
    "Book a free strategy call and we will review how your business shows up in Canadian local search today, and tell you honestly where we can help.",
  explore: [
    {
      title: "Home service marketing in the USA",
      text: "Our national page for US tree, landscaping and lawn care companies.",
      link: { to: USA_PATH, label: "Home service marketing agency in the USA" },
    },
    {
      title: "Digital marketing agency in Buffalo NY",
      text: "Our North America line, just across the Niagara River.",
      link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
    },
    {
      title: "Landscaping and lawn care marketing",
      text: "Website design, SEO and lead generation for landscapers and lawn care companies.",
      link: { to: LANDSCAPING_PATH, label: "Landscaping and lawn care marketing" },
    },
    {
      title: "Tree service marketing",
      text: "Website design, SEO and lead generation for tree companies.",
      link: { to: TREE_PATH, label: "Tree service marketing" },
    },
  ],
};

const buffaloAdsPage: LocationPage = {
  slug: "google-ads-lead-generation-buffalo-ny",
  path: BUFFALO_ADS_PATH,
  title: "Buffalo NY Google Ads and Lead Generation | Calibre Associates",
  navLabel: "Google Ads and Lead Generation, Buffalo NY",
  summary:
    "Google Ads, Local Services Ads, Meta Ads, landing pages, call tracking and CRM follow up for home service companies in Buffalo and Western New York.",
  metaDescription:
    "Google Ads management and lead generation in Buffalo NY for home service companies: PPC, Local Services Ads, landing pages and CRM follow up. Book a free call.",
  h1: "Google Ads and Lead Generation in Buffalo NY for Home Service Companies",
  eyebrow: "BUFFALO PPC AND LEAD GENERATION",
  answer:
    "Calibre Associates is a Google Ads and PPC agency for home service companies in Buffalo NY. We handle lead generation in Buffalo from the first click to the booked job: we run Google Ads, Local Services Ads and Meta Ads across Western New York, and build the landing pages, call and form tracking and CRM follow up that turn those clicks into booked jobs. Campaigns are targeted to the Erie and Niagara county towns your crews actually serve and budgeted around the WNY year: snow plowing contracts before winter, spring cleanups, patio and deck season, and storm work when high wind brings trees down. Our founder, Abhijeet Jain, is Managing Director of 716 Lawn Care in Buffalo, where his earlier consultant role covered paid campaigns, high converting pages and local SEO. Call +1 716 355 1231 or book a free strategy call.",
  about: {
    title: "Lead generation in WNY is a system, not an ad account",
    paragraphs: [
      "A Buffalo homeowner who searches for snow plowing in Amherst or emergency tree removal in Orchard Park is ready to call today. Whether that call reaches you depends on more than the ad: the landing page has to match the search, the phone number has to be tappable, the form has to reach a real inbox, and someone, or something, has to answer within minutes.",
      "That is why we treat PPC management in Buffalo as one piece of a lead path. We audit it end to end before we touch budgets. On Ashton Services NY, a North Tonawanda and Buffalo property service company, we found a leftover form script quietly forwarding real customer inquiries to an old vendor's inbox. No amount of ad spend fixes a leak like that.",
      "We also know the local calendar from the inside. Abhijeet Jain, our Founder and CEO, is Managing Director of 716 Lawn Care, a Buffalo landscaping, lawn care and snow plowing company. Paid campaigns are managed by Tej Pratap, our Performance Manager, who handles Google Ads, Meta Ads, conversion tracking and reporting.",
    ],
    links: [
      { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid advertising" },
      { to: "/our-team/tej-pratap/", label: "Meet Tej Pratap, Performance Manager" },
      { to: "/our-team/abhijeet-jain/", label: "Meet Abhijeet Jain, Founder and CEO" },
    ],
  },
  services: {
    title: "Google Ads management and lead generation services in Buffalo",
    intro:
      "Each piece below is something we set up and run for Western New York home service companies. Together they cover the whole path from search to booked estimate.",
    items: [
      {
        title: "Google Ads management",
        text: "Search, local and Performance Max campaigns built around the jobs you want, such as tree removal, lawn care, snow plowing or patio installs, with location targeting set to your real service area and negative keywords that keep out job seekers and do it yourself searches.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Google Ads management" },
      },
      {
        title: "Local Services Ads",
        text: "For eligible home service categories, Local Services Ads place you at the top of Google with a Google Guaranteed badge and charge per lead instead of per click. We set them up beside your search campaigns and track which leads become jobs.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Local Services Ads setup" },
      },
      {
        title: "Meta Ads for Buffalo homeowners",
        text: "Facebook and Instagram campaigns with lead forms, retargeting and lookalike audiences, useful for demand people do not search for yet: early snow contract signups, spring cleanup slots and fall landscaping.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Meta Ads management" },
      },
      {
        title: "Landing pages built for one action",
        text: "A page per campaign that matches the search, names the town, shows real job photos and asks for one thing: a call or an estimate request. On Apex Tree Service the 24/7 storm line is a tap to call link on every page.",
        link: { to: "/services/website-development/", label: "Landing page design" },
      },
      {
        title: "Call and form tracking",
        text: "Conversion tracking through Google Ads, Google Analytics and Google Tag Manager on every call button and form, so you can see which campaign and which keyword produced each lead, and judge spend by booked jobs rather than clicks.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Conversion tracking setup" },
      },
      {
        title: "CRM follow up and AI receptionist",
        text: "Every lead lands in one pipeline with instant text and email follow up, missed call text back, reminders and review requests. An AI receptionist answers around the clock, so a storm night call is booked, not lost.",
        link: { to: "/services/ai-automation-solutions/", label: "CRM and AI receptionist" },
      },
    ],
  },
  method: {
    eyebrow: "PPC BY TRADE",
    title: "PPC management in Buffalo, planned trade by trade",
    intro:
      "A tree company and a lawn care company should not run the same account. This is how we separate campaigns for each trade, so every search lands on a page about that exact job.",
    items: [
      {
        title: "Tree service PPC",
        text: "Emergency and storm removal go in their own campaign, built around phone calls. Planned work such as trimming, pruning and stump grinding gets a separate campaign that asks for an estimate request, because those customers compare quotes first.",
        link: { to: TREE_PATH, label: "Tree service marketing in Buffalo NY" },
      },
      {
        title: "Landscaping and hardscaping ads",
        text: "Patios, retaining walls and full landscape projects are bigger decisions, so the ad leads to real project photos and an estimate form. We keep them apart from mowing searches, which would otherwise use up the same budget on much smaller jobs.",
        link: { to: LANDSCAPING_PATH, label: "Landscape marketing in Buffalo NY" },
      },
      {
        title: "Lawn care and snow plowing ads",
        text: "These are recurring services, so the goal is a season of work and not a single visit. The two run as opposite halves of one calendar, each with its own landing page, and location targeting stays close to the routes your crews already drive.",
        link: { to: LANDSCAPING_PATH, label: "Lawn care marketing agency" },
      },
      {
        title: "Decks, fences and other contractors",
        text: "Deck builders, fence companies, electricians and other trades start from the same base: one campaign per service, one landing page per campaign and tracked calls and forms. Our published case studies cover tree, landscaping, lawn care and deck companies.",
        link: { to: HOME_SERVICES_PATH, label: "Home services marketing in Buffalo NY" },
      },
    ],
  },
  highlights: {
    eyebrow: "SEASONAL BUDGETS",
    title: "A Western New York ad calendar for home service companies",
    intro:
      "Search demand in Buffalo swings hard with the weather. We plan budgets and ad copy around the season each service sells in, instead of spending the same amount every month.",
    items: [
      {
        title: "Late summer and fall: sell snow contracts",
        text: "Snow plowing and snow removal contracts are decided before the first storm. Ads, landing pages and profile posts go live while homeowners and property managers are still choosing. For 716 Lawn Care we made Snow Removal Service the primary profile category ahead of winter.",
        link: { to: "/services/seo/projects/716-lawn-care/", label: "716 Lawn Care seasonal SEO case study" },
      },
      {
        title: "Winter: emergency and storm response",
        text: "Lake effect storms bring urgent plowing, ice and fallen limb calls. Campaigns shift to call focused ads and an emergency landing page, with the AI receptionist covering nights and weekends.",
      },
      {
        title: "Spring: cleanups and lawn startups",
        text: "Spring cleanup, mulching, aeration and new lawn searches arrive in a rush once the snow melts. Budget moves here early so the schedule fills before competitors wake their accounts.",
      },
      {
        title: "Summer: hardscaping, decks and patios",
        text: "Bigger tickets with longer decisions. Meta Ads and retargeting keep you in front of homeowners while they compare quotes, and search ads catch the ones ready to book.",
      },
      {
        title: "After high wind: storm budget on standby",
        text: "Tree removal and storm cleanup searches spike after a wind event. We keep a storm campaign built and paused, ready to switch on the same day.",
        link: { to: TREE_PATH, label: "Tree service marketing" },
      },
    ],
  },
  areas: {
    title: "Western New York towns your campaigns can target",
    intro:
      "Location targeting should match the towns your crews really drive to. These are the Buffalo area places home service campaigns most often need to cover.",
    places: [
      "Buffalo",
      "Amherst",
      "Williamsville",
      "Cheektowaga",
      "Tonawanda",
      "North Tonawanda",
      "Kenmore",
      "West Seneca",
      "Orchard Park",
      "Hamburg",
      "Lancaster",
      "Clarence",
      "East Aurora",
      "Grand Island",
      "Lockport",
      "Niagara Falls",
      "Erie County",
      "Niagara County",
      "Batavia",
    ],
    note: "We can also run campaigns for companies that cover Rochester and Monroe County, or both cities at once, with each market kept in its own campaign and landing pages.",
  },
  proof: {
    title: "Western New York lead paths we have built",
    intro:
      "These are website and local SEO case studies, not ad campaign reports: we do not publish ad results we cannot verify. They show the kind of landing pages, call paths, forms and profiles a campaign should send traffic to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "seo", slug: "716-lawn-care" },
      { serviceSlug: "seo", slug: "ashton-services-ny" },
      { serviceSlug: "website-development", slug: "tmp-landscaping" },
      { serviceSlug: "website-development", slug: "wny-tree-specialists" },
      { serviceSlug: "website-development", slug: "buffalo-tree-specialists" },
      { serviceSlug: "website-development", slug: "apex-tree-service" },
      { serviceSlug: "website-development", slug: "branch-experts-rochester" },
      { serviceSlug: "website-development", slug: "buffalo-deck-builders" },
      { serviceSlug: "website-development", slug: "kp-landscaping" },
    ],
  },
  quickFacts: [
    { label: "North America phone", value: "+1 716 355 1231" },
    { label: "Email", value: "info@calibreassociates.com" },
    { label: "Ad platforms", value: "Google Ads, Local Services Ads, Meta Ads" },
    { label: "Campaigns managed by", value: "Tej Pratap, Performance Manager" },
    { label: "Serves", value: "Buffalo, Erie and Niagara counties and Western New York" },
  ],
  business: {
    name: "Calibre Associates, Google Ads and Lead Generation in Buffalo NY",
    telephone: "+1 716 355 1231",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Buffalo" },
      { type: "AdministrativeArea", name: "Erie County" },
      { type: "AdministrativeArea", name: "Niagara County" },
      { type: "AdministrativeArea", name: "Western New York" },
    ],
    description:
      "Google Ads management, Local Services Ads, Meta Ads, landing pages, call and form tracking and CRM follow up for home service companies in Buffalo and Western New York, run remotely with a Buffalo phone line.",
  },
  processTitle: "How a Buffalo lead generation project works",
  processIntro: "We fix the lead path first, then spend money on traffic.",
  process: [
    { title: "Call or book", description: "Call +1 716 355 1231 or book a free strategy call. Tell us which jobs pay best and which towns you want more of." },
    { title: "Lead path audit", description: "We review your ad account if you have one, your landing pages, your Google Business Profile and what happens to every call and form." },
    { title: "Tracking first", description: "We set up call and form conversion tracking so every lead can be traced to a campaign before budget goes up." },
    { title: "Pages and campaigns", description: "We build landing pages for each service, then launch Google Ads, Local Services Ads or Meta Ads around your season." },
    { title: "Follow up", description: "We connect the CRM, instant follow up and the AI receptionist so no lead waits." },
    { title: "Optimize by booked jobs", description: "We review cost per lead and cost per booked job with you and move budget toward the campaigns that fill the schedule." },
  ],
  faqs: [
    {
      question: "What should I ask a PPC agency in Buffalo before hiring one?",
      answer:
        "Ask who will manage the account day to day, which towns and services the first campaigns will target, which landing page each ad will open, how calls and forms will be tracked, and what happens to a lead that arrives at night. At Calibre Associates, campaigns are managed by Tej Pratap, our Performance Manager, tracking is set up before budget goes up, and leads go into a CRM with instant follow up. We work remotely, with a Buffalo phone line on +1 716 355 1231.",
    },
    {
      question: "How much does Google Ads management cost in Buffalo NY?",
      answer:
        "We quote after a free strategy call, because the work depends on how many services and towns you advertise, how many landing pages are needed and whether CRM follow up is included. Ad spend is a separate decision based on your market and your average job value. We recommend a starting budget and scale only what books profitable work.",
    },
    {
      question: "What does a lead generation company in Buffalo NY do for home service businesses?",
      answer:
        "It brings in people who need your service and makes sure they become booked estimates. For a home service company that means Google Ads, Local Services Ads and Meta Ads, landing pages built for calls and quote requests, call and form tracking, and CRM follow up that answers every lead fast. Calibre Associates builds and runs all of it for Western New York companies.",
    },
    {
      question: "Should a Buffalo contractor use Google Ads or Local Services Ads?",
      answer:
        "Often both. Local Services Ads charge per lead and show a Google Guaranteed badge for eligible categories, while Google Ads search campaigns give more control over keywords, towns and landing pages. We usually run them side by side and compare which one produces booked jobs at the better cost.",
    },
    {
      question: "How do you track calls and forms from ads?",
      answer:
        "We set up conversion tracking in Google Ads, Google Analytics and Google Tag Manager on every call button and form, and connect leads to your CRM. That shows which campaign, keyword and landing page produced each lead and which leads turned into jobs.",
    },
    {
      question: "How should a Western New York company budget ads across the seasons?",
      answer:
        "Follow the work. Push snow plowing contracts in late summer and fall, shift to emergency and storm calls in winter, move budget to spring cleanups as the snow melts, and to hardscaping and decks in summer. Keep a storm campaign ready to switch on after high wind.",
    },
    {
      question: "Do you guarantee a number of leads or a cost per lead?",
      answer:
        "No. Anyone who guarantees lead numbers before seeing your market, your offer and your follow up is guessing. We guarantee the work: honest tracking, landing pages built for your services and towns, fast follow up and regular reporting on what is and is not booking jobs. We do not publish ad results we cannot verify.",
    },
  ],
  ctaHeadline: "Ready for More Booked Jobs From Your Ad Spend?",
  ctaDescription:
    "Book a free strategy call or ring our Buffalo line and we will walk through your current lead path, from the first search to the booked estimate.",
  explore: [
    {
      title: "Digital marketing agency in Buffalo NY",
      text: "Web design and local SEO for Buffalo, Rochester and Syracuse businesses.",
      link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
    },
    {
      title: "Web design and SEO in Rochester NY",
      text: "Our Rochester and Monroe County work.",
      link: { to: ROCHESTER_PATH, label: "Rochester NY web design and local SEO" },
    },
    {
      title: "Landscaping and lawn care marketing",
      text: "Website design, SEO and lead generation for landscapers and snow removal companies.",
      link: { to: LANDSCAPING_PATH, label: "Landscaping and lawn care marketing" },
    },
    {
      title: "Home service marketing in the USA",
      text: "Our national page for US tree, landscaping and lawn care companies.",
      link: { to: USA_PATH, label: "Home service marketing agency in the USA" },
    },
  ],
};

export const northAmericaLocations: LocationPage[] = [usaPage, canadaPage, buffaloAdsPage];
