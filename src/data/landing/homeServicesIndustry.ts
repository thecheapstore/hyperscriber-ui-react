import type { IndustryPage } from "../landingTypes";
import {
  HOME_SERVICES_PATH,
  TREE_PATH,
  LANDSCAPING_PATH,
  BUFFALO_PATH,
  BUFFALO_ADS_PATH,
  USA_PATH,
} from "../landingPaths";

// Home services industry hub. Every case study fact below comes from src/data/portfolio
// (websiteDevelopmentProjects.ts and seoProjects.ts) or SOURCES.md. We have no fence, roofing,
// HVAC or plumbing clients: those trades are named only as businesses we can serve.
// The insights guides are linked only from the loss cards, which are not turned into JSON-LD URLs.
const INSIGHTS = "https://insights.calibreassociates.com/articles";

export const homeServicesIndustry: IndustryPage = {
  slug: "home-services-marketing",
  path: HOME_SERVICES_PATH,
  title: "Home Services Marketing in Buffalo NY | Calibre Associates",
  navLabel: "Home Services Marketing",
  summary:
    "Home services marketing for contractors around Buffalo, Rochester and Syracuse NY: websites, contractor SEO, Google Business Profile, paid ads and lead follow up.",
  metaDescription:
    "Home services marketing in Buffalo NY: contractor SEO, websites, Google Business Profile and home service lead generation. See case studies and book a call.",
  h1: "Home Services Marketing: Contractor SEO, Websites and Lead Generation in Buffalo NY",
  eyebrow: "HOME SERVICES MARKETING",
  serviceName: "Home Services Marketing, Contractor SEO and Lead Generation",
  serviceType: "Digital marketing for home service businesses and contractors",
  answer:
    "Home services marketing means that when a homeowner near you searches for a fence installer, a deck builder, a roofer or a lawn crew, your business shows up, looks trustworthy and gets the call. Calibre Associates is a home service marketing agency for Buffalo NY, Rochester and Syracuse contractors. We build websites with a page for every service and town, run contractor SEO and Google Business Profile management, set up paid ads for home service lead generation, and connect every call and form to a CRM so estimates get followed up. Our case studies are local home service businesses in Western New York, and our founder, Abhijeet Jain, is Managing Director of 716 Lawn Care in Buffalo, so we see lead handling and seasonality from inside a working crew.",
  loss: {
    title: "Where home service businesses lose leads online",
    intro:
      "Contractors rarely lose jobs on workmanship. They lose them between the search and the estimate, in places the owner never looks. These are the leaks we find most often on home service websites and profiles.",
    items: [
      {
        title: "Too few pages, or too many weak ones",
        text: "Fence installation, deck repair, gutter cleaning and roof replacement are separate searches. One catch all services page cannot rank for all of them, and a pile of thin near copies splits the signal instead. On Ashton Services NY five overlapping deck and fence pages were merged into two stronger ones, with a redirect from every retired URL.",
        link: { to: `${INSIGHTS}/fence-company-seo/`, label: "Read the fence company SEO guide" },
      },
      {
        title: "A Google Business Profile that disagrees with the website",
        text: "Most home service calls start in the map results. Ashton Services NY showed a Buffalo address in its footer and schema and a North Tonawanda address in its header. We unified it to one verified address, checked against the real profile pin, before changing anything else.",
        link: {
          to: `${INSIGHTS}/fence-company-google-business-profile/`,
          label: "Read the Google Business Profile guide for fence companies",
        },
      },
      {
        title: "Forms that send leads somewhere you never see",
        text: "A form can look fine and still fail. On Ashton Services NY a leftover script from the original template was forwarding real customer inquiries to an old vendor's inbox. Nobody notices until someone asks why the phone went quiet.",
      },
      {
        title: "Renting leads you share with competitors",
        text: "Lead marketplaces often pass one request to several contractors, so you pay to race the others to the phone. A website, profile and ads that you own produce inquiries that come to you alone, and they keep working after a campaign ends.",
        link: {
          to: `${INSIGHTS}/deck-fence-contractor-lead-generation/`,
          label: "Read the deck and fence lead generation guide",
        },
      },
      {
        title: "Town pages with only the name swapped",
        text: "Homeowners search with a town attached, but copy that changes only the town name reads as duplicate content. Branch Experts covers Buffalo and Rochester from one domain with 61 location pages, each with its own local content, split across two metro hubs.",
      },
      {
        title: "Estimates that go cold after the visit",
        text: "A quote sent with no follow up is a job handed to the next company. Our founder deals with this every season as Managing Director of 716 Lawn Care, which is why we treat follow up as part of the marketing, not an afterthought.",
        link: { to: `${INSIGHTS}/landscaping-estimate-follow-up/`, label: "Read the estimate follow up guide" },
      },
    ],
  },
  build: {
    title: "What we build for home service companies",
    intro:
      "Home service lead generation works when the website, the map listing, the ads and the follow up tell the same story. This is the system we put in place for contractors.",
    items: [
      {
        title: "Contractor websites with service and town pages",
        text: "A fast, mobile first site with a page for each service you sell and each area you cover, written so every page reads differently. TMP Landscaping runs 35 service pages, 6 regional hubs and 62 community pages, and each region states which services run there.",
        link: { to: "/services/website-development/", label: "Contractor website design" },
      },
      {
        title: "Contractor SEO and technical checks",
        text: "Titles, headings, schema, internal links and a crawl of the live site, not the editor. On Buffalo Deck Builders a full crawl found an SEO plugin defect that had blanked meta descriptions and Open Graph tags across all 772 pages, which we traced and fixed.",
        link: { to: "/services/seo/", label: "Contractor SEO services" },
      },
      {
        title: "Google Business Profile management",
        text: "Categories that match the work you want more of, services described one by one, an accurate service area and a posting calendar. For 716 Lawn Care we broadened the profile beyond lawn care to cover landscaping, tree, fence, deck and snow work.",
        link: { to: "/services/seo/", label: "Google Business Profile management" },
      },
      {
        title: "Paid ads for home service lead generation",
        text: "Google Ads and Meta Ads aimed at the jobs with the best margin, sent to landing pages built for one action: call, or request an estimate. Call and form tracking shows which campaigns bring booked work.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Home service lead generation" },
      },
      {
        title: "CRM pipeline and estimate follow up",
        text: "Every call, form and message lands in one pipeline with automatic text and email follow up, estimate reminders and appointment booking. We build on CRM platforms such as GoHighLevel and embed the estimate form in the site.",
        link: { to: "/services/ai-automation-solutions/", label: "CRM and automation for contractors" },
      },
      {
        title: "AI receptionist for busy crews",
        text: "An AI receptionist answers when the crew is up a ladder or behind a mower, handles common questions, qualifies the job, books an estimate and passes urgent calls to the right person.",
        link: { to: "/services/ai-automation-solutions/", label: "AI receptionist setup" },
      },
    ],
  },
  quickFacts: [
    { label: "Markets", value: "Buffalo, Rochester, Syracuse and Western New York, plus home service companies across the USA" },
    { label: "Case study trades", value: "Tree service, landscaping, lawn care, snow plowing, deck building and property services" },
    { label: "Also a fit for", value: "Fence, roofing, HVAC, plumbing and other home service contractors" },
    { label: "Inside knowledge", value: "Founder Abhijeet Jain is Managing Director of 716 Lawn Care in Buffalo" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  ideas: {
    title: "Home services marketing ideas from real Western New York projects",
    intro:
      "Practical moves for contractors that want more calls from Google, the map pack and AI assistants. Each one comes from a home service site we built or optimized, and each links to the case study behind it.",
    items: [
      {
        title: "Group services the way customers search",
        text: "A long services list confuses people and search engines alike. Meta Services NY sells close to two dozen services, so we organized 37 service URLs under five group hubs, with each page aimed at one main search so no two compete.",
        link: { to: "/services/seo/projects/meta-services-ny/", label: "Meta Services NY SEO case study" },
      },
      {
        title: "Merge pages that compete with each other",
        text: "Separate pages for wood decks, composite decks, wood fences, vinyl fences and chain link fences were splitting one keyword focus on Ashton Services NY. They became two complete pages, with a 301 redirect from every old URL and no content lost.",
        link: { to: "/services/seo/projects/ashton-services-ny/", label: "Ashton Services NY SEO case study" },
      },
      {
        title: "Say plainly where you do and do not work",
        text: "Wasted calls cost crew time. TMP Landscaping offers lawn mowing and snow plowing only in Erie and Niagara counties, and the homepage, regional cards and every regional hub say so before anyone picks up the phone.",
        link: { to: "/services/website-development/projects/tmp-landscaping/", label: "TMP Landscaping website case study" },
      },
      {
        title: "Keep the phone one tap away",
        text: "Homeowners with a problem call rather than fill in forms. Branch Experts puts a tap to call button in the hero beside the estimate request, and repeats the number in the footer and on the contact page.",
        link: { to: "/services/website-development/projects/branch-experts-rochester/", label: "Branch Experts website case study" },
      },
      {
        title: "Answer the questions people ask before they call",
        text: "Every core service page on TMP Landscaping follows one answer first template: what the service is, what is included, signs you may need it, what to know before you call and service specific FAQs.",
        link: { to: "/services/website-development/projects/tmp-landscaping/", label: "How the TMP service pages work" },
      },
      {
        title: "Check the live site, not the editor",
        text: "Problems hide where the dashboard looks fine. On 716 Lawn Care a blank Site Title field in WordPress was overriding the page titles on 24 pages, and only a live render check showed it.",
        link: { to: "/services/seo/projects/716-lawn-care/", label: "716 Lawn Care SEO case study" },
      },
      {
        title: "Plan the profile around the season",
        text: "Seasonal trades need their profile ready before demand arrives. Before winter, 716 Lawn Care moved Snow Removal Service to its primary category, backed by a 32 post calendar scheduled across all 13 towns it serves.",
        link: { to: "/services/seo/projects/716-lawn-care/", label: "716 Lawn Care Google Business Profile work" },
      },
      {
        title: "Give search engines and AI one clear business",
        text: "Hundreds of pages should point to one business, not repeat it. Buffalo Deck Builders uses one HomeAndConstructionBusiness entity referenced by ID across 696 town and service pages, plus an llms.txt file for AI answer engines.",
        link: { to: "/services/seo/projects/buffalo-deck-builders/", label: "Buffalo Deck Builders SEO case study" },
      },
    ],
  },
  proof: {
    title: "Home service websites we have built in Western New York",
    intro:
      "Real home service and outdoor property businesses around Buffalo and Rochester. Each card opens the full case study, including what we built and why.",
    notes: [
      {
        anchor: "Buffalo Deck Builders",
        to: "/services/website-development/projects/buffalo-deck-builders/",
        text: "sells decks, fences and porches across 29 Western New York towns, with a sticky mobile call bar and a quick quote popup on every page.",
      },
      {
        anchor: "TMP Landscaping",
        to: "/services/website-development/projects/tmp-landscaping/",
        text: "covers outdoor construction, tree care, cleanups, mowing and snow plowing, and tells each region exactly which of those it offers there.",
      },
      {
        anchor: "Meta Services NY",
        to: "/services/website-development/projects/meta-services-ny/",
        text: "sells lawn care, landscaping, tree work, outdoor living and seasonal services under one crew and one phone number.",
      },
      {
        anchor: "716 Lawn Care",
        to: "/services/website-development/projects/716-lawn-care/",
        text: "is the Buffalo landscaping, lawn care and snow plowing company our founder runs as Managing Director, organized into four real service groups.",
      },
      {
        anchor: "Branch Experts Rochester",
        to: "/services/website-development/projects/branch-experts-rochester/",
        text: "competes in Buffalo and Rochester from one domain, with a separate hub and its own location pages for each metro.",
      },
    ],
    websiteRefs: [
      { serviceSlug: "website-development", slug: "buffalo-deck-builders" },
      { serviceSlug: "website-development", slug: "tmp-landscaping" },
      { serviceSlug: "website-development", slug: "meta-services-ny" },
      { serviceSlug: "website-development", slug: "716-lawn-care" },
      { serviceSlug: "website-development", slug: "branch-experts-rochester" },
      { serviceSlug: "website-development", slug: "kp-landscaping" },
    ],
    seoTitle: "Contractor SEO and Google Business Profile case studies",
    seoIntro:
      "The search side of the same work: technical fixes, page consolidation, local page structure and profile management for home service companies.",
    seoRefs: [
      { serviceSlug: "seo", slug: "716-lawn-care" },
      { serviceSlug: "seo", slug: "buffalo-deck-builders" },
      { serviceSlug: "seo", slug: "ashton-services-ny" },
      { serviceSlug: "seo", slug: "meta-services-ny" },
      { serviceSlug: "seo", slug: "kp-landscaping" },
      { serviceSlug: "seo", slug: "wny-tree-specialists" },
    ],
  },
  processTitle: "How we work with home service companies",
  processIntro:
    "A plain sequence from the first call to regular reporting, planned around the jobs you want more of and the months they sell.",
  process: [
    { title: "Discovery call", description: "We learn which jobs carry your best margin, which towns you want to win, and how calls and estimate requests are handled today." },
    { title: "Lead leak audit", description: "We check your website, Google Business Profile, listings, forms and phone handling on the live site to find where inquiries drop out." },
    { title: "Service and area plan", description: "We map one page per service and per area worth ranking in, and note where each service is and is not offered." },
    { title: "Build and fix", description: "We build or repair the site with schema, tracking, fast mobile pages and a one tap call and estimate path." },
    { title: "Profile, search and ads", description: "We run your Google Business Profile, contractor SEO and paid ads against the same plan, timed to your busy seasons." },
    { title: "Follow up and report", description: "We connect your CRM and AI receptionist, then review calls, forms and booked estimates with you regularly." },
  ],
  faqs: [
    {
      question: "What is a good digital marketing agency in Buffalo or Syracuse for a home services company?",
      answer:
        "Look for an agency whose case studies are home service businesses in Upstate New York, that handles the website, Google Business Profile, ads and lead follow up together, and that is open about where it is based. Calibre Associates is built for that kind of company. Our case studies are tree service, landscaping, lawn care, deck building and property service businesses around Buffalo and Rochester, we take on Syracuse contractors with the same approach, and our founder is Managing Director of 716 Lawn Care in Buffalo. Our head office is in Lucknow, India, projects run remotely through scheduled calls, and North American clients reach us on +1 716 355 1231.",
    },
    {
      question: "What does home services marketing include?",
      answer:
        "It covers everything between a homeowner's search and a booked estimate: a website with a page for each service and area, contractor SEO, Google Business Profile management, paid ads, reviews and listings that agree with each other, and a CRM that makes sure every call and form gets an answer. We build and connect all of these as one system.",
    },
    {
      question: "How do home service companies get more leads?",
      answer:
        "Home service lead generation comes down to four things: show up in the map results and organic search for the jobs you sell, make calling or requesting an estimate one tap on a phone, add paid ads for high value or urgent work, and follow up on every inquiry the same day. Leads from your own website and profile are not shared with competitors, which makes them cheaper over time than bought leads.",
    },
    {
      question: "What is contractor SEO, and is it different from regular SEO?",
      answer:
        "Contractor SEO, sometimes called construction SEO, is local SEO for trades. People search by job and by town, so it relies on a page per service and per area, a complete Google Business Profile, consistent business details everywhere and schema that describes one real business. For a contractor in Buffalo NY that means competing in the map pack and the organic results for searches like deck builder near me or fence installation in your town.",
    },
    {
      question: "Do you do SEO for fence companies?",
      answer:
        "Yes. Fence company SEO uses the same local playbook: separate pages for installation, repair and each fence type that is a real search, town pages with genuine local detail and a profile in the right category. Our closest proof is deck and fence work. Buffalo Deck Builders sells decks, fences and porches, and on Ashton Services NY we merged five deck and fence pages into two. We do not have a dedicated fence company case study yet, and we will say so on the first call.",
    },
    {
      question: "Do you work with roofing, HVAC and plumbing companies?",
      answer:
        "Yes, we can. Our published case studies are outdoor and property service businesses, so we will not pretend to have roofing, HVAC or plumbing results to show. The structure that works for them carries over directly: a page per service and per area, a correct Google Business Profile, a fast call path for urgent jobs and quick follow up on every estimate.",
    },
    {
      question: "How much does home services marketing cost?",
      answer:
        "We scope each project to the number of services and towns you want to rank for and whether you need a new website, ongoing SEO, ads or CRM setup, so there is no fixed price on this page. Book a free strategy call and we will send a scoped quote.",
    },
    {
      question: "How long does contractor SEO take to bring in calls?",
      answer:
        "Paid ads can produce calls within days of launch. Local SEO builds over months and depends on how competitive your towns are and how much needs fixing. We start with fixes that move quickly, such as profile categories, broken forms and missing titles, then add pages and content that build over time.",
    },
  ],
  areaServed: ["Buffalo, New York", "Rochester, New York", "Syracuse, New York", "Western New York", "United States"],
  ctaHeadline: "Ready to Turn More Searches Into Booked Jobs?",
  ctaDescription:
    "Book a free strategy call and we will show you where your website, Google Business Profile and follow up are losing home service leads.",
  explore: [
    {
      title: "Tree service marketing",
      text: "Websites, local SEO and lead generation for tree removal and tree care companies.",
      link: { to: TREE_PATH, label: "Tree service marketing" },
    },
    {
      title: "Landscaping and lawn care marketing",
      text: "Seasonal SEO and websites for landscaping, lawn care, hardscaping and snow plowing companies.",
      link: { to: LANDSCAPING_PATH, label: "Landscaping and lawn care marketing" },
    },
    {
      title: "Digital marketing agency in Buffalo NY",
      text: "How we work with Buffalo, Rochester and Syracuse businesses from a Buffalo phone line.",
      link: { to: BUFFALO_PATH, label: "Digital marketing in Buffalo NY" },
    },
    {
      title: "Google Ads lead generation in Buffalo NY",
      text: "Paid search campaigns that bring Western New York contractors calls and estimate requests.",
      link: { to: BUFFALO_ADS_PATH, label: "Google Ads lead generation in Buffalo" },
    },
    {
      title: "Digital marketing for US businesses",
      text: "Web design, SEO and automation for local service companies anywhere in the United States.",
      link: { to: USA_PATH, label: "Digital marketing across the USA" },
    },
    {
      title: "All case studies",
      text: "Every website, SEO and brand project we have documented, in one place.",
      link: { to: "/portfolio/", label: "Website design and SEO case studies" },
    },
  ],
};
