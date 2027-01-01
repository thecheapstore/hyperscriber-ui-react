// Copy and structure for the industry and location hub pages.
// Every fact here comes from SOURCES.md or from the case study data in src/data/portfolio.
// Visible copy follows the site rule: no hyphens or dashes, no invented numbers, no invented addresses.
import type { IndustryPage, LocationPage } from "./landingTypes";
import {
  TREE_PATH,
  LANDSCAPING_PATH,
  HOME_SERVICES_PATH,
  LUCKNOW_PATH,
  INDIA_PATH,
  AGRA_PATH,
  DELHI_NCR_PATH,
  BUFFALO_PATH,
  BUFFALO_ADS_PATH,
  ROCHESTER_PATH,
  USA_PATH,
  CANADA_PATH,
} from "./landingPaths";

import { homeServicesIndustry } from "./landing/homeServicesIndustry";
import { indiaLocations } from "./landing/indiaLocations";
import { metroLocations } from "./landing/metro";
import { northAmericaLocations } from "./landing/northAmericaLocations";

export * from "./landingTypes";
export * from "./landingPaths";
const coreIndustryPages: IndustryPage[] = [
  {
    slug: "tree-service-marketing",
    path: TREE_PATH,
    title: "Tree Service Website Design and SEO | Calibre Associates",
    navLabel: "Tree Service Marketing",
    summary:
      "Tree service website design, local SEO and lead generation for tree companies around Buffalo, Rochester and Syracuse NY.",
    metaDescription:
      "Tree service website design, local SEO and lead generation for Buffalo and Rochester NY tree companies. See real case studies, then book a free strategy call.",
    h1: "Tree Service Marketing: Website Design, SEO and Lead Generation for Tree Companies",
    eyebrow: "TREE SERVICE MARKETING",
    serviceName: "Tree Service Marketing, Website Design and SEO",
    serviceType: "Digital marketing for tree service companies",
    answer:
      "Tree service web design is a fast, mobile first website built around the way homeowners search for tree work: a page for every service, a page for every town you cover, a storm line one tap away and real job photos that show the crew is real. Calibre Associates designs and builds tree service websites that way, then adds local SEO, Google Business Profile management, paid search for storm and emergency demand, and a CRM with an AI receptionist so every call and form gets answered. We have built tree service websites for companies across Buffalo, Rochester and the rest of Western New York, including Apex Tree Service, Buffalo Tree Specialists, TreeCraft Tree Service and WNY Tree Specialists.",
    loss: {
      title: "Why local service businesses like tree companies lose leads online",
      intro:
        "Local service businesses rarely lose leads because of the quality of their work. They lose them in the few seconds a homeowner spends comparing options on a phone. These are the leaks we find most often when we audit a tree service website.",
      items: [
        {
          title: "One services page for every job",
          text: "A single page cannot rank for tree removal, trimming, stump grinding, storm cleanup and land clearing at the same time. Each job a homeowner searches for needs its own page, with its own process, photos and answers.",
        },
        {
          title: "No pages for the towns you actually serve",
          text: "People search with a town name attached. If your site never mentions the towns you work in, a competitor that does gets the call. The fix is real town pages with real local detail, not one paragraph with the town name swapped, which is the pattern Google treats as duplicate content.",
        },
        {
          title: "A Google Business Profile that is wrong or quiet",
          text: "Most tree calls start in the map results. Mismatched phone numbers, thin categories and no recent activity cost you visibility before anyone reaches your site. On RR Landscaping and Tree Services we corrected a Google Business Profile phone number so it matched the website, Yelp and Nextdoor.",
        },
        {
          title: "Storm and emergency searches that go unanswered",
          text: "Emergency demand arrives after a storm, at night, on a phone. If the emergency page is buried, the form goes to an inbox nobody checks or the call rolls to voicemail, the job goes to the next listing.",
        },
        {
          title: "Trust signals hidden in the footer",
          text: "Crane ownership, credentials and a no subcontractor policy are the reasons a homeowner picks one crew over another. On Buffalo Tree Specialists those points became the central argument of the site instead of a line of fine print.",
        },
        {
          title: "Leads with no follow up",
          text: "A form submission that sits for a day is a lost estimate. Leads need to be captured, tracked and answered fast, including when the whole crew is up in a tree.",
        },
      ],
    },
    build: {
      title: "What we build for tree service companies",
      intro:
        "Marketing for tree service companies is a system, not a single deliverable. Here is what we put in place and how each piece connects to the next.",
      items: [
        {
          title: "Website architecture with service and location pages",
          text: "A fast, mobile first site with a dedicated page for each service, a page for each town and county you cover, an emergency page and a gallery of real job photos. TreeCraft Tree Service renders 62 towns and 5 services from two data files, which produced 310 town and service pages that each read differently.",
          link: { to: "/services/website-development/", label: "Tree service website design" },
        },
        {
          title: "Local SEO for tree removal and related searches",
          text: "Title and heading structure, schema, internal linking, technical fixes and citation cleanup aimed at the searches that turn into jobs, such as tree removal in your town, stump grinding and emergency tree service.",
          link: { to: "/services/seo/", label: "Tree service SEO" },
        },
        {
          title: "Google Business Profile management",
          text: "Primary and secondary categories, a service list with real descriptions, an accurate service area and a steady posting calendar timed to storm season and fall pruning demand, written in a human voice.",
          link: { to: "/services/seo/", label: "Google Business Profile and local SEO" },
        },
        {
          title: "Paid ads for tree service lead generation",
          text: "Google Ads and Meta Ads aimed at removal, storm damage and emergency searches, with call tracking and landing pages built for one action: call or request a quote.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Tree service lead generation" },
        },
        {
          title: "CRM follow up and appointment booking",
          text: "Every call, form and message lands in one pipeline with automatic text and email follow up, reminders and estimate scheduling. We work with CRM platforms such as GoHighLevel.",
          link: { to: "/services/ai-automation-solutions/", label: "CRM and automation for local business" },
        },
        {
          title: "AI receptionist",
          text: "An AI receptionist answers around the clock, handles common questions, qualifies the job, books a call and routes true emergencies to your crew lead, so storm night calls are not lost.",
          link: { to: "/services/ai-automation-solutions/", label: "AI receptionist and automation" },
        },
      ],
    },
    quickFacts: [
      { label: "Markets", value: "Buffalo, Rochester, Syracuse and Western New York" },
      { label: "Founder", value: "Abhijeet Jain, Founder and CEO, also Managing Director of 716 Lawn Care in Buffalo" },
    ],
    ideas: {
      title: "Tree service marketing ideas we use on real sites",
      intro:
        "Practical moves that win tree jobs from search and AI assistants. Each one comes from a tree service site we built or optimized, so you can open the case study and see it working.",
      items: [
        {
          title: "Give every service its own page",
          text: "Tree removal, trimming, stump grinding, land clearing, storm cleanup and emergency work are six different searches. WNY Tree Specialists now has a page for each, plus separate Buffalo and Rochester city pages.",
          link: { to: "/services/seo/projects/wny-tree-specialists/", label: "WNY Tree Specialists SEO case study" },
        },
        {
          title: "Make the storm line one tap away on every page",
          text: "Emergency callers do not fill in forms. On Apex Tree Service the 24/7 storm line is a tap to call link in the top bar, header, hero, storm band, every service and town page and the footer.",
          link: { to: "/services/website-development/projects/apex-tree-service/", label: "Apex Tree Service website case study" },
        },
        {
          title: "Lead with the trust signals that win the job",
          text: "Homeowners pick a crew on safety and accountability. Buffalo Tree Specialists turned crane ownership and a no subcontractor policy into the main argument of the site.",
          link: { to: "/services/website-development/projects/buffalo-tree-specialists/", label: "Buffalo Tree Specialists website case study" },
        },
        {
          title: "Build town pages from real local data",
          text: "Swapping the town name into one template reads as duplicate content. Apex town pages draw on each town's own ZIP codes, roads and neighbouring towns, and the highest overlap between any two pages is 0.25, down from 0.51.",
          link: { to: "/services/website-development/projects/apex-tree-service/", label: "How the Apex town pages were built" },
        },
        {
          title: "Use one phone number everywhere",
          text: "A mismatched number confuses Google and customers. For RR Landscaping and Tree Services we corrected the Google Business Profile number to match the website, Yelp and Nextdoor.",
          link: { to: "/services/seo/projects/rr-landscaping/", label: "RR Landscaping SEO case study" },
        },
        {
          title: "Give AI assistants something clear to read",
          text: "ChatGPT, Perplexity and Google's AI answers quote sites they can parse. TreeCraft publishes a dynamic llms.txt, and Apex ships schema, an llms.txt file and a robots.txt that welcomes AI crawlers.",
          link: { to: "/services/seo/projects/tree-craft-tree-services/", label: "TreeCraft SEO case study" },
        },
        {
          title: "Tell search engines about new pages on launch day",
          text: "New town and service pages can sit undiscovered for weeks. Apex submitted 48 URLs through IndexNow on launch day, so Bing and the engines that share its index heard about them at once.",
          link: { to: "/services/website-development/projects/apex-tree-service/", label: "Apex Tree Service launch" },
        },
        {
          title: "Answer every lead fast, even from the top of a tree",
          text: "A quote request that waits a day goes to the next company. A CRM pipeline with automatic text and email follow up and an AI receptionist keeps every call and form answered while the crew is working.",
          link: { to: "/services/ai-automation-solutions/", label: "CRM and AI receptionist setup" },
        },
      ],
    },
    proof: {
      title: "Tree service websites we have built",
      intro:
        "These are real tree service engagements around Buffalo, Rochester and Western New York. Each card opens the full case study, including what we built and why.",
      notes: [
        {
          anchor: "WNY Tree Specialists",
          to: "/services/website-development/projects/wny-tree-specialists/",
          text: "covers five counties, with a visible 24/7 emergency process and dedicated Buffalo and Amherst location pages.",
        },
        {
          anchor: "Buffalo Tree Specialists",
          to: "/services/website-development/projects/buffalo-tree-specialists/",
          text: "turned crane ownership and a no subcontractor policy into its main trust argument.",
        },
        {
          anchor: "Meta Tree Services NY",
          to: "/services/website-development/projects/meta-tree-services-ny/",
          text: "gave each of six services its own page across a service area of more than 60 towns.",
        },
        {
          anchor: "TreeCraft Tree Service",
          to: "/services/website-development/projects/tree-craft-tree-services/",
          text: "serves Buffalo, Rochester and Batavia from a build that renders 62 towns and 5 services from two data files.",
        },
      ],
      websiteRefs: [
        { serviceSlug: "website-development", slug: "wny-tree-specialists" },
        { serviceSlug: "website-development", slug: "buffalo-tree-specialists" },
        { serviceSlug: "website-development", slug: "meta-tree-services-ny" },
        { serviceSlug: "website-development", slug: "tree-craft-tree-services" },
        { serviceSlug: "website-development", slug: "arborix-tree-services" },
        { serviceSlug: "website-development", slug: "branch-experts-rochester" },
        { serviceSlug: "website-development", slug: "ashton-tree-services-ny" },
        { serviceSlug: "website-development", slug: "apex-tree-service" },
      ],
      seoTitle: "Tree service SEO and Google Business Profile case studies",
      seoIntro:
        "The search side of the same work. These case studies cover audits, technical fixes, location pages and profile management for tree companies.",
      seoRefs: [
        { serviceSlug: "seo", slug: "wny-tree-specialists" },
        { serviceSlug: "seo", slug: "buffalo-tree-specialists" },
        { serviceSlug: "seo", slug: "meta-tree-services-ny" },
        { serviceSlug: "seo", slug: "tree-craft-tree-services" },
        { serviceSlug: "seo", slug: "a-one-tree-services" },
        { serviceSlug: "seo", slug: "rr-landscaping" },
      ],
    },
    processTitle: "How we work with tree service companies",
    processIntro:
      "A short, clear sequence from the first call to monthly reporting, with no surprises about what is being built or why.",
    process: [
      { title: "Discovery call", description: "We learn which services earn you the most, which towns you want to win and where leads are slipping away today." },
      { title: "Audit", description: "We review your website, Google Business Profile, listings and phone and form handling to find the real leaks." },
      { title: "Service and town map", description: "We plan the pages you need, one per service and one per town worth ranking in, before anything is designed." },
      { title: "Build", description: "We design and develop the site, set up schema, tracking and your lead capture, and tune it for speed on a phone." },
      { title: "Search and profile", description: "We optimize your Google Business Profile, fix local SEO foundations and start a steady posting calendar." },
      { title: "Follow up and report", description: "We connect your CRM and AI receptionist, add paid ads where they make sense and review results with you regularly." },
    ],
    faqs: [
      {
        question: "What should a tree service website design include?",
        answer:
          "A tree service web design that brings in calls has a separate page for each service, such as tree removal, trimming, stump grinding, land clearing and storm cleanup, a page for each town you want work from, an emergency page with a storm line that is one tap away, real photos of your crews and jobs, and the trust points homeowners compare, such as crane ownership or a no subcontractor policy. On our builds that meant 34 town pages and a tap to call storm line on every page for Apex Tree Service, and 62 towns and 5 services rendered from two data files for TreeCraft Tree Service. Every site also gets schema, fast loading on a phone and forms that go straight into a CRM.",
      },
      {
        question: "How much does tree service website design cost?",
        answer:
          "We scope each project to the number of services and towns you want to rank for, so there is no fixed price on this page. The biggest drivers are how many service and town pages you need, whether you want CRM and booking set up, and whether ongoing SEO or ads are included. Book a free strategy call and we will send a scoped quote.",
      },
      {
        question: "How do tree service companies get more leads online?",
        answer:
          "They combine four things: a fast website with a page for each service and town, a complete and active Google Business Profile, paid search for emergency and storm demand, and quick follow up on every call and form. Missing any one of these usually leaves jobs on the table. We build and connect all four.",
      },
      {
        question: "Does tree service SEO work for a company in Buffalo or Rochester?",
        answer:
          "Yes. Local SEO is built around the towns you serve, and we have built and optimized sites for tree companies working across Buffalo, Rochester and Western New York. Nobody can honestly promise a ranking position, but a site with real service pages, real town pages and a healthy Google Business Profile is competing properly for the searches that bring tree jobs.",
      },
      {
        question: "How long does tree service SEO take to show results?",
        answer:
          "Paid ads can produce calls within days of launch, while local SEO builds over months and depends on how competitive your towns are and how much needs fixing. We start with technical and profile fixes that can move quickly, then add pages and content that compound over time.",
      },
      {
        question: "Do I need a separate page for each town and each service?",
        answer:
          "For the services and towns that matter to your business, yes. Each page should carry real local detail such as the crews, jobs, soil, weather or neighborhoods involved, not copy that is identical apart from the town name. Pages built that way answer searches properly and avoid duplicate content problems.",
      },
      {
        question: "Can you manage my Google Business Profile and ads together?",
        answer:
          "Yes. The profile, the website and the ads should all tell the same story, with the same phone number, services and service area. We manage them as one system so your map listing, your landing pages and your ad copy support each other instead of competing.",
      },
      {
        question: "What does a tree service SEO company do?",
        answer:
          "A tree service SEO company makes your business show up when people near you search for tree removal, trimming, stump grinding or emergency tree work. That covers a page for each service and town, schema, technical fixes, Google Business Profile management, consistent listings and content that answers real homeowner questions. Calibre Associates does this for tree companies in Buffalo, Rochester and across Western New York.",
      },
    ],
    areaServed: ["Buffalo, New York", "Rochester, New York", "Syracuse, New York", "Western New York"],
    ctaHeadline: "Ready to Get More Tree Jobs From Search?",
    ctaDescription:
      "Book a free consultation and we will show you where your tree service website and Google Business Profile are losing leads.",
    explore: [
      {
        title: "Landscaping and lawn care marketing",
        text: "The same system applied to landscaping, lawn care, snow plowing and hardscaping companies.",
        link: { to: LANDSCAPING_PATH, label: "Landscaping and lawn care marketing" },
      },
      {
        title: "Digital marketing agency in Buffalo NY",
        text: "How we work with Buffalo, Rochester and Syracuse businesses.",
        link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
      },
      {
        title: "Web design and SEO in Rochester NY",
        text: "Our Rochester and Monroe County work, including Apex Tree Service and Branch Experts.",
        link: { to: ROCHESTER_PATH, label: "Rochester NY web design and local SEO" },
      },
      {
        title: "All case studies",
        text: "Browse every website, SEO and brand project we have documented.",
        link: { to: "/portfolio/", label: "Website design and SEO case studies" },
      },
    ],
  },
  {
    slug: "landscaping-and-lawn-care-marketing",
    path: LANDSCAPING_PATH,
    title: "Landscaper SEO and Web Design in Buffalo NY | Calibre Associates",
    navLabel: "Landscaping and Lawn Care Marketing",
    summary:
      "Landscaping website design, lawn care SEO and lead generation, including snow plowing and hardscaping, for companies around Buffalo, Rochester and Syracuse NY.",
    metaDescription:
      "SEO for landscapers and lawn care companies in Buffalo and Rochester NY: website design, local search and lead generation, including snow plowing. Book a call.",
    h1: "Landscaping and Lawn Care Marketing: SEO, Website Design and Lead Generation for Landscapers in Buffalo and Rochester NY",
    eyebrow: "LANDSCAPING AND LAWN CARE MARKETING",
    serviceName: "Landscaping and Lawn Care Marketing, Website Design and SEO",
    serviceType: "Digital marketing for landscaping and lawn care companies",
    answer:
      "SEO for landscapers in Buffalo NY means ranking in Google and the map pack for each service you sell, in each town you serve, before its season starts. Landscaping and lawn care marketing works when your website, Google Business Profile and follow up match how the business really earns money across the year: mowing and landscaping in summer, hardscaping and decks in spring and fall, snow plowing in winter. Calibre Associates builds landscaping websites with a page for each service and each town, runs lawn care SEO and Google Business Profile management timed to the season, adds paid ads for landscaping lead generation, and connects every inquiry to a CRM and an AI receptionist. Our proof comes from landscaping, lawn care and outdoor construction companies across Buffalo, Rochester and Syracuse, including 716 Lawn Care, where our founder is Managing Director.",
    loss: {
      title: "Why local service businesses like landscapers lose leads online",
      intro:
        "Landscaping and lawn care companies sell several different businesses on one calendar, and most websites flatten that into one list of services. That is where the leads leak.",
      items: [
        {
          title: "Seasonal services buried in one paragraph",
          text: "716 Lawn Care sells landscaping in summer and snow plowing in winter. Before our work, snow plowing lived in a single paragraph on a services page, so the site gave its most seasonal service no page of its own for a customer to land on. A service that lives in one paragraph is easy to miss.",
        },
        {
          title: "Town pages that all say the same thing",
          text: "Thirty near identical location pages shared one paragraph with only the town name swapped. We rewrote them with town specific detail and measured the result at 17.5 percent average similarity across the set, so each page earns its place.",
        },
        {
          title: "A Google Business Profile in the wrong category",
          text: "A profile categorized as general lawn care, with no posts, cannot compete for snow removal, hardscaping or tree searches. Categories, services and posting have to match the work you want more of.",
        },
        {
          title: "Quote requests that take too many steps",
          text: "Long forms and no click to call button on mobile lose jobs from people standing in their yard. Buffalo Deck Builders carries a quick quote popup on every page and a sticky call to action bar on mobile.",
        },
        {
          title: "Proof that does not look like proof",
          text: "A gallery of perfect finished shots feels like stock photography. Real job photos, honest service areas and plain language build trust. Meta Services NY states that snow plowing is limited to a narrower set of ZIP codes instead of overselling coverage.",
        },
        {
          title: "Leads with no follow up",
          text: "Spring quote requests arrive in bursts. Without tracking and automatic follow up, half of them go cold while crews are on site, and nobody knows which marketing channel sent the good ones.",
        },
      ],
    },
    build: {
      title: "What we build for landscaping and lawn care companies",
      intro:
        "Landscaping lead generation needs the website, search presence and follow up to work as one system. This is what we build.",
      items: [
        {
          title: "Landscaping website design with service and town pages",
          text: "A fast, mobile first site organized around your real service groups, such as lawn care, landscaping, hardscaping, and tree and seasonal work, with a gallery of real projects. KP Landscaping runs 1,612 pages across 24 services and 62 towns, and Buffalo Deck Builders runs 772 pages including 696 hyperlocal landing pages across 29 towns and 24 services.",
          link: { to: "/services/website-development/", label: "Landscaping website design" },
        },
        {
          title: "Lawn care SEO with seasonal planning",
          text: "Technical fixes, titles, headings, schema and internal linking, plus a calendar that pushes the right service at the right time, such as snow plowing and snow removal before winter bookings open.",
          link: { to: "/services/seo/", label: "Lawn care SEO" },
        },
        {
          title: "Google Business Profile management",
          text: "Correct primary and secondary categories, individually described services, a verified service area and a hand written posting calendar. For KP Landscaping we built a ten week calendar of three posts a week around the services that drive calls in each metro.",
          link: { to: "/services/seo/", label: "Google Business Profile and local SEO" },
        },
        {
          title: "Paid ads for landscaping lead generation",
          text: "Google Ads and Meta Ads for landscaping, hardscaping, snow plowing and deck projects, sent to landing pages that make requesting a quote a one step action.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Landscaping lead generation" },
        },
        {
          title: "CRM follow up and reminders",
          text: "Every inquiry is captured in one pipeline with automatic text and email follow up, estimate reminders and appointment scheduling, so seasonal rushes do not overwhelm the office.",
          link: { to: "/services/ai-automation-solutions/", label: "CRM and automation for landscaping companies" },
        },
        {
          title: "AI receptionist",
          text: "An AI receptionist answers questions, qualifies the job, books a visit and routes urgent calls to the right person, including during the busy weeks when nobody can pick up the phone.",
          link: { to: "/services/ai-automation-solutions/", label: "AI receptionist and automation" },
        },
      ],
    },
    quickFacts: [
      { label: "Markets", value: "Buffalo, Rochester, Syracuse and Western New York" },
      { label: "Inside knowledge", value: "Our founder is Managing Director of 716 Lawn Care, a Buffalo landscaping, lawn care and snow plowing company" },
    ],
    ideas: {
      title: "Landscaping and lawn care marketing ideas for Buffalo and Rochester NY",
      intro:
        "Western New York landscapers sell lawn care, hardscaping and snow plowing on one calendar. These landscaping business marketing ideas, lawn care marketing ideas and landscaping advertising ideas come from sites we built or optimized around Buffalo, Rochester and Syracuse, and each links to the case study or service behind it.",
      items: [
        {
          title: "Give every seasonal service its own page",
          text: "A service that lives in one paragraph is easy to miss. 716 Lawn Care's snow plowing used to sit in a single paragraph on a services page, so the busiest winter service had no page of its own for customers to land on.",
          link: { to: "/services/website-development/projects/716-lawn-care/", label: "716 Lawn Care website case study" },
        },
        {
          title: "Switch your Google Business Profile category before the season",
          text: "Map results follow your primary category. On 716 Lawn Care we made Snow Removal Service the primary category before winter, with a calendar of snow posts behind it, instead of leaving the profile as general lawn care.",
          link: { to: "/services/seo/projects/716-lawn-care/", label: "716 Lawn Care SEO case study" },
        },
        {
          title: "Write town pages that really differ",
          text: "Copy with only the town name swapped gets treated as duplicate content. KP Landscaping runs more than 1,600 pages, and we cut the similarity between them from 93 to 95 percent down to 8 to 16 percent.",
          link: { to: "/services/website-development/projects/kp-landscaping/", label: "KP Landscaping website case study" },
        },
        {
          title: "Post on a calendar, not when you remember",
          text: "A quiet profile loses ground in the map pack. For KP Landscaping we wrote a ten week Google Business Profile calendar of three posts a week, built around the services that drive calls in each metro.",
          link: { to: "/services/seo/projects/kp-landscaping/", label: "KP Landscaping SEO case study" },
        },
        {
          title: "Make a quote one tap away on a phone",
          text: "People ask for quotes standing in their yard. Buffalo Deck Builders carries a quick quote popup on every page and a sticky call to action bar on mobile.",
          link: { to: "/services/website-development/projects/buffalo-deck-builders/", label: "Buffalo Deck Builders website case study" },
        },
        {
          title: "Be honest about where you work",
          text: "Clear service areas build trust and stop wasted calls. Meta Services NY states that snow plowing covers a narrower set of ZIP codes instead of overselling its coverage.",
          link: { to: "/services/website-development/projects/meta-services-ny/", label: "Meta Services NY website case study" },
        },
        {
          title: "Answer the local questions customers ask",
          text: "Useful local articles earn search traffic and AI citations. The 716 Lawn Care blog covers practical topics such as hydroseeding versus sod and when to lay sod.",
          link: { to: "/services/website-development/projects/716-lawn-care/", label: "716 Lawn Care content" },
        },
        {
          title: "Say which services run in which region",
          text: "A customer outside your mowing area should learn that before they call. TMP Landscaping offers lawn mowing and snow plowing only in Erie and Niagara counties, and the site states that rule on the pages where it matters.",
          link: { to: "/services/website-development/projects/tmp-landscaping/", label: "TMP Landscaping website case study" },
        },
        {
          title: "Give urgent jobs a call first path",
          text: "A fallen tree or a blocked driveway is a phone call, while a patio is a planned estimate. TMP Landscaping sends storm, tree and snow problems to a call first route and planned projects to a dedicated estimate form.",
          link: { to: "/services/website-development/projects/tmp-landscaping/", label: "TMP Landscaping website case study" },
        },
        {
          title: "Advertise the season that is about to start",
          text: "Landscaping advertising works best when the ad, the landing page and the budget follow the calendar: spring cleanup and hardscaping before the thaw, snow contracts before the first storm. Send each ad to the page for that service, not the homepage.",
          link: { to: BUFFALO_ADS_PATH, label: "Google Ads and lead generation in Buffalo" },
        },
        {
          title: "Follow up on every spring quote the same day",
          text: "Spring requests arrive in bursts while crews are on site. A CRM pipeline with automatic text and email follow up, reminders and an AI receptionist stops them going cold.",
          link: { to: "/services/ai-automation-solutions/", label: "CRM and AI receptionist setup" },
        },
      ],
    },
    proof: {
      title: "Landscaping and lawn care websites we have built",
      intro:
        "Real landscaping, lawn care and outdoor construction businesses in Western New York and Syracuse. Each card opens the full case study.",
      notes: [
        {
          anchor: "TMP Landscaping",
          to: "/services/website-development/projects/tmp-landscaping/",
          text: "was planned in 12 Markdown specification files and built with AI into a custom WordPress theme with 35 service pages, 6 regional hubs and 62 community pages.",
        },
        {
          anchor: "716 Lawn Care",
          to: "/services/website-development/projects/716-lawn-care/",
          text: "is organized into four real service groups, with a projects gallery and a blog on practical local topics such as hydroseeding versus sod.",
        },
        {
          anchor: "KP Landscaping",
          to: "/services/website-development/projects/kp-landscaping/",
          text: "was rebuilt with more than 1,600 pages, with cross page similarity cut from 93 to 95 percent down to 8 to 16 percent.",
        },
        {
          anchor: "RR Landscaping and Tree Services",
          to: "/services/website-development/projects/rr-landscaping/",
          text: "covers 21 service lines across 11 towns around Syracuse, with a media library cut by 87 percent.",
        },
        {
          anchor: "Buffalo Deck Builders",
          to: "/services/website-development/projects/buffalo-deck-builders/",
          text: "is a 772 page site with 696 hyperlocal landing pages, generated by a repeatable build pipeline.",
        },
        {
          anchor: "Meta Services NY",
          to: "/services/website-development/projects/meta-services-ny/",
          text: "bundles lawn care, landscaping, tree work and outdoor living under one crew and one phone number.",
        },
      ],
      websiteRefs: [
        { serviceSlug: "website-development", slug: "tmp-landscaping" },
        { serviceSlug: "website-development", slug: "716-lawn-care" },
        { serviceSlug: "website-development", slug: "kp-landscaping" },
        { serviceSlug: "website-development", slug: "rr-landscaping" },
        { serviceSlug: "website-development", slug: "buffalo-deck-builders" },
        { serviceSlug: "website-development", slug: "meta-services-ny" },
      ],
      seoTitle: "Lawn care and landscaping SEO case studies",
      seoIntro:
        "The search work behind those sites, from fixing a sitewide title bug to building seasonal Google Business Profile calendars.",
      seoRefs: [
        { serviceSlug: "seo", slug: "716-lawn-care" },
        { serviceSlug: "seo", slug: "kp-landscaping" },
        { serviceSlug: "seo", slug: "rr-landscaping" },
        { serviceSlug: "seo", slug: "buffalo-deck-builders" },
        { serviceSlug: "seo", slug: "meta-services-ny" },
        { serviceSlug: "seo", slug: "ashton-services-ny" },
      ],
    },
    processTitle: "How we work with landscaping and lawn care companies",
    processIntro:
      "We plan around your seasons, so the right service is promoted before demand arrives, not after.",
    process: [
      { title: "Discovery call", description: "We map your service groups, your busiest and most profitable seasons and the towns you want to win." },
      { title: "Audit", description: "We review your website, titles, location pages, Google Business Profile and how quote requests are handled." },
      { title: "Seasonal plan", description: "We schedule the work so snow plowing, hardscaping and lawn care each get attention ahead of their peak." },
      { title: "Build and fix", description: "We build or repair the site, service pages and town pages, with schema, speed and mobile quote flow done properly." },
      { title: "Profile, search and ads", description: "We run your Google Business Profile, local SEO and paid ads against the same plan and the same message." },
      { title: "Follow up and report", description: "We connect your CRM and AI receptionist and review calls, forms and results with you regularly." },
    ],
    faqs: [
      {
        question: "What does SEO for landscapers in Buffalo NY include?",
        answer:
          "Landscaper SEO in Buffalo covers four things: a technical audit checked against the live site, a page for each service and each town that genuinely differ, a Google Business Profile whose categories and posts follow the season, and schema and internal links that tie it together. For 716 Lawn Care in Buffalo we traced a blank Site Title field that was overriding 24 page titles, rewrote 30 location pages to an average similarity of 17.5 percent, moved schema from Article to Service on 31 pages and set Snow Removal Service as the primary profile category with a 32 post calendar across 13 towns.",
      },
      {
        question: "How much does landscaping website design cost?",
        answer:
          "It depends on the number of services and towns you want pages for, plus whether you need a gallery, quote flow, CRM setup or ongoing SEO. We do not publish a flat price because a five page site and a 700 page local search build are very different projects. Book a free strategy call and we will scope it and send a quote.",
      },
      {
        question: "What is the best way to get more landscaping leads?",
        answer:
          "Start with a website that has a page for each service and each town, a complete Google Business Profile in the right categories, and a fast way to request a quote on a phone. Then add paid ads for the seasonal services you most want to sell and follow up quickly on every inquiry. We build and connect all of these.",
      },
      {
        question: "How is lawn care SEO different from general SEO?",
        answer:
          "Lawn care SEO is local and seasonal. Customers search by town and by season, and the map results matter as much as the website. That means service area pages, a well managed Google Business Profile, and a plan that promotes snow plowing, hardscaping or lawn care ahead of the months when each one sells.",
      },
      {
        question: "Can you market snow plowing and hardscaping, not only lawn care?",
        answer:
          "Yes. Seasonal and project based services need their own pages, their own profile categories and their own timing. On 716 Lawn Care we made snow removal the primary Google Business Profile category ahead of peak season, and on KP Landscaping we built posting themes around hardscaping and snow plowing.",
      },
      {
        question: "Do you build WordPress websites for landscaping companies?",
        answer:
          "Most of our landscaping builds are custom WordPress sites, several on hand coded themes with no heavy page builder, so they load fast and can grow to hundreds of pages. We choose the platform that fits the business and explain the tradeoffs on the discovery call.",
      },
      {
        question: "Do you work with landscaping companies outside Buffalo?",
        answer:
          "Yes. Our landscaping and outdoor service clients include businesses around Buffalo, Rochester and Syracuse, and we work with local service companies across the USA. The method is the same wherever you are: real service pages, real town pages and a profile that matches the business.",
      },
      {
        question: "What are good landscaping marketing ideas for a Buffalo business?",
        answer:
          "Give each seasonal service, especially snow plowing, its own page. Switch your Google Business Profile primary category before each season, write town pages that genuinely differ, post to your profile on a fixed calendar, make a quote one tap away on mobile, be clear about the ZIP codes you cover and follow up on every request the same day. Each idea on this page links to a Western New York case study where we did it.",
      },
      {
        question: "What are the best landscaping and lawn care advertising ideas?",
        answer:
          "Run ads by season and by service. Put Google Ads and Local Services Ads budget behind the work that is about to start, such as spring cleanup, hardscaping or snow contracts, send each ad to the page for that exact service, track calls and forms, and follow up every enquiry the same day. Meta Ads with before and after photos work well for design and hardscape projects, while search ads suit urgent jobs people look for on a phone.",
      },
      {
        question: "Do you offer SEO for landscapers in Rochester NY?",
        answer:
          "Yes. KP Landscaping serves Rochester, Buffalo and Batavia, and we rebuilt its Google Business Profile with seven categories, a written description for more than 30 services and a service area of 11 Rochester area towns and 9 Buffalo area towns. Our Rochester page lists the rest of our Rochester and Monroe County work.",
      },
    ],
    areaServed: ["Buffalo, New York", "Rochester, New York", "Syracuse, New York", "Western New York"],
    ctaHeadline: "Ready to Fill Your Landscaping Calendar?",
    ctaDescription:
      "Book a free consultation and we will show you where your landscaping website and Google Business Profile are leaving jobs behind.",
    explore: [
      {
        title: "Tree service marketing",
        text: "Website design, SEO and lead generation for tree removal and arborist companies.",
        link: { to: TREE_PATH, label: "Tree service marketing" },
      },
      {
        title: "Digital marketing agency in Buffalo NY",
        text: "How we work with Buffalo, Rochester and Syracuse businesses.",
        link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
      },
      {
        title: "Landscaping SEO in Rochester NY",
        text: "Our Rochester and Monroe County work, including the KP Landscaping profile rebuild.",
        link: { to: ROCHESTER_PATH, label: "Rochester NY web design and local SEO" },
      },
      {
        title: "All case studies",
        text: "Browse every website, SEO and brand project we have documented.",
        link: { to: "/portfolio/", label: "Website design and SEO case studies" },
      },
    ],
  },
];

const coreLocationPages: LocationPage[] = [
  {
    slug: "lucknow-india",
    path: LUCKNOW_PATH,
    title: "Calibre Associates Lucknow: Digital Marketing Agency",
    navLabel: "Lucknow, India",
    summary:
      "Our head office: a digital marketing, website development, SEO and AI automation agency in Lucknow, Uttar Pradesh, serving India and the USA.",
    metaDescription:
      "Calibre Associates is a digital marketing agency in Lucknow offering website development, SEO and AI automation across India and the USA. Book a free call.",
    h1: "Digital Marketing Agency in Lucknow for Websites, SEO and AI Automation",
    eyebrow: "LUCKNOW, UTTAR PRADESH, INDIA",
    answer:
      "Calibre Associates is a digital marketing agency with its head office in Lucknow, Uttar Pradesh, India. Founded by Abhijeet Jain, we build websites and ecommerce stores, run SEO and Google Business Profile work, manage paid ads and social media, create brand identities and video, and build AI automation and CRM systems for businesses across India and the USA. If you are searching for a website development company in Lucknow, an SEO company in Lucknow or an AI automation agency in India, this page explains what we do, who does it and how to start.",
    about: {
      title: "A digital marketing agency headquartered in Lucknow",
      paragraphs: [
        "Calibre Associates was founded in December 2025 in Lucknow, Uttar Pradesh, as an end to end digital growth and technology agency. Our head office is here, and so is our founder, Abhijeet Jain, who leads the agency as Founder and CEO.",
        "The idea came from a pattern Abhijeet kept seeing. Businesses were managing branding, marketing, communication, website development and internal processes through separate vendors, which made consistency and coordination hard. Calibre puts those pieces under one team, so the website, the search presence, the ads, the CRM and the follow up all work from the same plan.",
        "We work with startups and emerging brands, small and medium businesses, local and home service companies, ecommerce brands and service based businesses. Our clients are in India and the USA, and our strongest case studies come from local service businesses in Western New York and ecommerce brands in India.",
      ],
      links: [
        { to: "/our-team/abhijeet-jain/", label: "Meet Abhijeet Jain, Founder and CEO" },
        { to: "/our-team/", label: "Meet the Calibre Associates team" },
      ],
    },
    services: {
      title: "Digital marketing services we offer from Lucknow",
      intro:
        "One team, several disciplines. You can hire us for a single service or for the whole system.",
      items: [
        {
          title: "Website development company in Lucknow",
          text: "Custom websites and ecommerce stores built mobile first, fast and ready for search. Our India portfolio includes brands in mattresses, designer apparel, fragrance, specialty coffee and jewellery.",
          link: { to: "/services/website-development/", label: "Website development services" },
        },
        {
          title: "SEO company in Lucknow",
          text: "Technical SEO, on page work, local SEO and Google Business Profile management, with structured data so answer engines can read your pages. Our deepest proof is local SEO for service businesses in the USA, and the same method applies to Indian businesses that depend on local search.",
          link: { to: "/services/seo/", label: "SEO services" },
        },
        {
          title: "Lead generation and paid advertising",
          text: "Google Ads and Meta Ads, landing pages and conversion tracking, built to bring in enquiries you can measure instead of clicks you cannot.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
        },
        {
          title: "AI automation agency in India",
          text: "CRM workflow automation, AI lead qualification, an AI receptionist, and automatic follow up, reminders and appointment scheduling that remove manual work from your week.",
          link: { to: "/services/ai-automation-solutions/", label: "AI automation services" },
        },
        {
          title: "Social media marketing and content",
          text: "Social media management, content creation, video editing and creator led campaigns through our talent management team.",
          link: { to: "/services/social-media-marketing/", label: "Social media marketing" },
        },
        {
          title: "Brand identity development",
          text: "Brand identity, visual systems and campaign concepts that keep your website, ads and social profiles looking like one business.",
          link: { to: "/services/brand-identity-development/", label: "Brand identity development" },
        },
      ],
    },
    areas: {
      title: "Areas we serve from Lucknow",
      intro: "Our head office is in Lucknow, and we work with clients in these places.",
      places: ["Lucknow", "Uttar Pradesh", "India", "United States"],
      note: "Work for clients in the USA is run remotely from Lucknow, with a Buffalo, New York phone line for North American clients. See our Buffalo page for how that works.",
    },
    proof: {
      title: "Websites we have built for businesses in India",
      intro:
        "A selection of ecommerce and personal brand projects for Indian businesses and creators. Each card opens the full case study.",
      refs: [
        { serviceSlug: "website-development", slug: "flo-mattress" },
        { serviceSlug: "website-development", slug: "tulsi-online" },
        { serviceSlug: "website-development", slug: "scentira-india" },
        { serviceSlug: "website-development", slug: "hatti-kaapi" },
        { serviceSlug: "website-development", slug: "gemennial" },
        { serviceSlug: "website-development", slug: "manasvi-pathak" },
      ],
    },
    quickFacts: [
      { label: "Head office", value: "Lucknow, Uttar Pradesh, India" },
      { label: "Founder and CEO", value: "Abhijeet Jain" },
      { label: "India phone", value: "+91 9792848868" },
      { label: "Email", value: "info@calibreassociates.com" },
      { label: "Serves", value: "India and the USA" },
    ],
    business: {
      name: "Calibre Associates, Lucknow Head Office",
      telephone: "+91 9792848868",
      email: "info@calibreassociates.com",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
      areaServed: [
        { type: "City", name: "Lucknow" },
        { type: "AdministrativeArea", name: "Uttar Pradesh" },
        { type: "Country", name: "India" },
        { type: "Country", name: "United States" },
      ],
      description:
        "Digital marketing agency with its head office in Lucknow, Uttar Pradesh, offering website development, SEO, paid advertising, social media marketing, brand identity and AI automation for businesses in India and the USA.",
    },
    processTitle: "How to start working with us",
    processIntro: "A simple path from first conversation to a scoped plan.",
    process: [
      { title: "Book a call", description: "Use our calendar, phone or email to book a free strategy call." },
      { title: "Review", description: "We look at your website, search presence, ads and tools, and ask what you want to change." },
      { title: "Scoped proposal", description: "You receive a clear plan with what will be built, in what order and what each phase includes." },
      { title: "Build and launch", description: "We design, develop and launch in phases, with regular check ins and shared progress." },
      { title: "Grow and support", description: "We keep improving search, ads, automation and content based on real results." },
    ],
    faqs: [
      {
        question: "Which digital marketing agency should I choose in Lucknow?",
        answer:
          "Choose on evidence, not on promises. Calibre Associates is a digital marketing agency in Lucknow that combines website development, SEO, paid ads, social media, branding and AI automation in one team, which suits businesses tired of coordinating several vendors. Ask any agency for real case studies, and ours are on our portfolio page.",
      },
      {
        question: "Do you offer website development in Lucknow for small businesses?",
        answer:
          "Yes. We build custom websites and ecommerce stores for startups, small and medium businesses and creators, with a focus on mobile speed, clean structure for search and clear lead capture. We scope each project to your needs instead of selling a fixed package.",
      },
      {
        question: "Can you do SEO for a business outside Lucknow?",
        answer:
          "Yes. We are based in Lucknow but serve clients across India and the USA. Our local SEO case studies are mostly for service businesses in Western New York, so we regularly work on Google Business Profile, service area pages and local search for businesses in other cities and countries.",
      },
      {
        question: "What does an AI automation agency do for a business in India?",
        answer:
          "It connects your tools and removes repetitive work. For example, a lead fills a form, the CRM records it, an automatic message goes out, an AI receptionist answers questions and books a call, and your team gets a reminder. We design and build those workflows around how your business already runs.",
      },
      {
        question: "How do I contact Calibre Associates in Lucknow?",
        answer:
          "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call through our calendar. If you are a North American business, you can also call our Buffalo line on +1 716 355 1231.",
      },
    ],
    ctaHeadline: "Ready to Grow With a Lucknow Digital Agency?",
    ctaDescription:
      "Book a free consultation and tell us what you want your website, search presence and automation to do for your business.",
    explore: [
      {
        title: "Digital marketing agency in Buffalo NY",
        text: "Our North America line and Western New York work.",
        link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
      },
      {
        title: "Website design and SEO case studies",
        text: "Every project we have documented, grouped by service.",
        link: { to: "/portfolio/", label: "Website design and SEO case studies" },
      },
      {
        title: "Tree service marketing",
        text: "Our strongest niche proof, local service businesses in New York.",
        link: { to: TREE_PATH, label: "Tree service marketing" },
      },
      {
        title: "Influencer marketing in Delhi NCR",
        text: "Creator and UGC campaigns for brands in Delhi, Noida and Gurugram, run in hybrid mode by our Talent Manager.",
        link: { to: DELHI_NCR_PATH, label: "Influencer marketing agency in Delhi NCR" },
      },
      {
        title: "Influencer marketing across India",
        text: "Our national page for creator campaigns, UGC and talent management.",
        link: { to: INDIA_PATH, label: "Influencer marketing agency in India" },
      },
      {
        title: "Influencer marketing in Agra",
        text: "Where our Co Founder and Talent Manager, Manasvi Pathak, is based.",
        link: { to: AGRA_PATH, label: "Influencer marketing in Agra" },
      },
    ],
  },
  {
    slug: "buffalo-new-york",
    path: BUFFALO_PATH,
    title: "Digital Marketing Agency in Buffalo NY | Calibre Associates",
    navLabel: "Buffalo, New York",
    summary:
      "Web design, local SEO and lead generation for Buffalo, Rochester and Syracuse businesses, with a North America phone line in Buffalo.",
    metaDescription:
      "SEO company and digital marketing agency for Buffalo and Erie County NY: local SEO, web design and lead generation. See real case studies and book a free call.",
    h1: "Digital Marketing Agency in Buffalo NY for Web Design and Local SEO",
    eyebrow: "BUFFALO AND WESTERN NEW YORK",
    answer:
      "Calibre Associates is an SEO company and digital marketing agency for businesses in Buffalo, Erie County and Western New York. We handle local SEO, web design, Google Business Profile management, paid ads and automation. Our head office is in Lucknow, India, with a Buffalo phone line on +1 716 355 1231 for North American clients, and our founder Abhijeet Jain is Managing Director of 716 Lawn Care in Buffalo. Most of our case studies are local service businesses around Buffalo, Rochester and Syracuse, so we know how search works for tree service, landscaping, lawn care and home service companies in this region.",
    about: {
      title: "Why Buffalo and Western New York businesses work with us",
      paragraphs: [
        "Calibre Associates is run from Lucknow, Uttar Pradesh, India, and serves businesses in India and the USA. For North American clients we keep a Buffalo phone line, +1 716 355 1231, so you can reach us on a local number. We do not list a street address, and projects are managed remotely through scheduled calls.",
        "What ties us to this region is the work. Abhijeet Jain, our Founder and CEO, is also Managing Director of 716 Lawn Care, a Buffalo landscaping, lawn care and snow plowing company, where he oversees operations, strategy, marketing and technology. That means we see the seasonal swings and lead handling problems of a local service business from the inside, not only from a spreadsheet.",
        "The case studies below show the pattern. We have built websites and run local SEO for tree service, landscaping, lawn care, deck building and property service companies serving Buffalo, Rochester, Syracuse and the towns between them.",
        "Buffalo sits across the Niagara River from Ontario, and the same remote process and Buffalo line serve home service companies on the Canadian side. Our page on home service marketing in Canada explains what we offer there and is open that our case studies so far are all in Western New York.",
      ],
      links: [
        { to: "/our-team/abhijeet-jain/", label: "Meet Abhijeet Jain, Founder and CEO" },
        { to: HOME_SERVICES_PATH, label: "Home services marketing in Buffalo NY" },
        { to: CANADA_PATH, label: "Home service marketing in Canada and Ontario" },
        { to: "/contact/", label: "Contact Calibre Associates" },
      ],
    },
    services: {
      title: "Local SEO and web design for Buffalo businesses",
      intro:
        "Western New York has real seasons, and they shape what people search for and when. Here is how we turn that into leads.",
      items: [
        {
          title: "Web design for Buffalo businesses",
          text: "Fast, mobile first websites with a page for each service and each town you serve. We have built service area structures covering Buffalo, Amherst, Rochester, Batavia and Syracuse, including sites with more than 60 towns.",
          link: { to: "/services/website-development/", label: "Web design and development" },
        },
        {
          title: "Local SEO in Buffalo NY",
          text: "Local SEO starts with the map results and the pages behind them: accurate listings, service area pages with real local detail, schema and internal linking. We write for local conditions such as lake effect snow, clay soil and freeze thaw cycles instead of generic copy.",
          link: { to: "/services/seo/", label: "Local SEO and Google Business Profile" },
        },
        {
          title: "Seasonal search planning",
          text: "Snow plowing and snow removal need attention before winter bookings open, storm cleanup after high wind, and landscaping and hardscaping in spring. We plan content, profile posts and ads around that calendar.",
          link: { to: "/services/seo/", label: "Seasonal local SEO planning" },
        },
        {
          title: "Lead generation and paid ads",
          text: "Google Ads and Meta Ads aimed at the services you most want to sell, with call tracking and landing pages that make it easy to request a quote on a phone.",
          link: { to: BUFFALO_ADS_PATH, label: "Lead generation in Buffalo NY" },
        },
        {
          title: "CRM, AI receptionist and follow up",
          text: "One pipeline for calls, forms and messages, automatic follow up, and an AI receptionist that answers around the clock and books visits.",
          link: { to: "/services/ai-automation-solutions/", label: "AI automation for local business" },
        },
        {
          title: "Industry specific marketing",
          text: "If you run a landscaping business or lawn care service, start with our page on SEO for landscapers in Buffalo, which covers the full approach and the matching case studies. Tree companies and other home service trades have their own pages too.",
          link: { to: LANDSCAPING_PATH, label: "SEO for landscapers in Buffalo NY" },
        },
      ],
    },
    method: {
      eyebrow: "SEO WORK YOU CAN CHECK",
      title: "What an SEO company does for Buffalo and Erie County businesses",
      intro:
        "Most SEO proposals read the same, so here is the work itself: three Western New York projects, what we found and what we changed. We do not publish ranking claims until a site has at least six months of Search Console history.",
      items: [
        {
          title: "Fix what is holding the site back",
          text: "On 716 Lawn Care in Buffalo, a blank Site Title field was overriding the titles on 24 pages, and 30 location pages repeated one paragraph with only the town name changed. We fixed the bug at its source and rewrote all 30 pages with detail for each town.",
          link: { to: "/services/seo/projects/716-lawn-care/", label: "716 Lawn Care SEO case study" },
        },
        {
          title: "Build a page for each town you serve",
          text: "Meta Tree Services NY works from Buffalo and Erie County to the Finger Lakes. We gave it 63 town pages grouped by region, service pages and 21 project pages, so a search in one town lands on a page about that town.",
          link: { to: "/services/seo/projects/meta-tree-services-ny/", label: "Meta Tree Services NY SEO case study" },
        },
        {
          title: "Look after the Google Business Profile",
          text: "For KP Landscaping we set up the profile across 7 categories and more than 30 services, then scheduled a 10 week calendar of posts written by a person. The profile and the website now describe the same services.",
          link: { to: "/services/seo/projects/kp-landscaping/", label: "KP Landscaping SEO case study" },
        },
      ],
    },
    areas: {
      title: "Areas we serve in New York",
      intro: "These are the places our Western New York case studies cover.",
      places: [
        "Buffalo",
        "Amherst",
        "North Tonawanda",
        "Erie County",
        "Niagara County",
        "Rochester",
        "Batavia",
        "Syracuse",
        "Western New York",
      ],
      note: "We also work with local service businesses across the USA. Beyond New York, projects follow the same remote process.",
    },
    proof: {
      title: "Western New York businesses we have built for",
      intro:
        "Real projects for Buffalo, Rochester and Syracuse companies. Each card opens the full case study.",
      refs: [
        { serviceSlug: "website-development", slug: "716-lawn-care" },
        { serviceSlug: "website-development", slug: "wny-tree-specialists" },
        { serviceSlug: "website-development", slug: "buffalo-tree-specialists" },
        { serviceSlug: "website-development", slug: "buffalo-deck-builders" },
        { serviceSlug: "website-development", slug: "rr-landscaping" },
        { serviceSlug: "website-development", slug: "branch-experts-rochester" },
        { serviceSlug: "website-development", slug: "ashton-tree-services-ny" },
        { serviceSlug: "website-development", slug: "tmp-landscaping" },
      ],
    },
    quickFacts: [
      { label: "North America phone", value: "+1 716 355 1231" },
      { label: "Email", value: "info@calibreassociates.com" },
      { label: "Head office", value: "Lucknow, Uttar Pradesh, India" },
      { label: "Local leadership", value: "Abhijeet Jain, Managing Director of 716 Lawn Care, Buffalo NY" },
      { label: "Serves", value: "Buffalo, Rochester, Syracuse and Western New York" },
    ],
    business: {
      name: "Calibre Associates, North America",
      telephone: "+1 716 355 1231",
      email: "info@calibreassociates.com",
      addressLocality: "Buffalo",
      addressRegion: "New York",
      addressCountry: "US",
      areaServed: [
        { type: "City", name: "Buffalo" },
        { type: "City", name: "Rochester" },
        { type: "City", name: "Syracuse" },
        { type: "AdministrativeArea", name: "Niagara County" },
        { type: "AdministrativeArea", name: "Western New York" },
      ],
      description:
        "Digital marketing agency serving North America from a Buffalo phone line, offering web design, local SEO, Google Business Profile management, paid advertising and AI automation for Buffalo, Rochester and Syracuse businesses.",
    },
    processTitle: "How a Buffalo project works",
    processIntro: "Remote, clear and quick to start.",
    process: [
      { title: "Call or book", description: "Call +1 716 355 1231 or book a free strategy call and tell us about the business." },
      { title: "Local audit", description: "We review your site, your Google Business Profile and how you rank in the towns you serve." },
      { title: "Plan by season", description: "We build a plan around the services and months that matter most to your revenue." },
      { title: "Build and launch", description: "We build or fix the site, profile and tracking, and launch in phases." },
      { title: "Follow up and improve", description: "We connect CRM and automation, then keep improving based on calls, forms and search data." },
    ],
    faqs: [
      {
        question: "How do I choose an SEO company in Buffalo or Erie County?",
        answer:
          "Ask to see live local sites the company has worked on, ask what it will change in the first month, and check that you keep ownership of your website, Google Business Profile and Search Console. Be careful with anyone who guarantees a ranking, because no SEO company controls Google. Our Buffalo and Erie County case studies list the exact work we did, so you can compare it with any other quote.",
      },
      {
        question: "Do you have an office in Buffalo, New York?",
        answer:
          "Our head office is in Lucknow, Uttar Pradesh, India. For North American clients we run a Buffalo phone line on +1 716 355 1231, and our founder is Managing Director of 716 Lawn Care in Buffalo. We do not list a street address, and projects are managed remotely through scheduled calls and shared updates.",
      },
      {
        question: "What does local SEO for a Buffalo business include?",
        answer:
          "It includes a technical audit, service and town pages with real local detail, schema, internal linking, Google Business Profile optimization, listing cleanup and a steady posting calendar. The goal is to appear in the map results and in organic search for the services and towns you want to win.",
      },
      {
        question: "Can you help a business in Rochester or Syracuse, not only Buffalo?",
        answer:
          "Yes. Our case studies include companies serving Rochester and Syracuse as well as Buffalo and Batavia. The approach is the same in each market: pages and profiles that reflect the towns you genuinely serve.",
      },
      {
        question: "Do you only work with home service companies?",
        answer:
          "No, but local service businesses are where our proof is strongest, particularly tree service, landscaping, lawn care and deck building. We also build ecommerce sites and personal brand sites, and our case studies page shows all of it.",
      },
      {
        question: "How do I get a quote for web design in Buffalo?",
        answer:
          "Call +1 716 355 1231, email info@calibreassociates.com or book a free strategy call. We will ask about your services, towns and goals, then send a scoped quote based on the pages and systems you actually need.",
      },
    ],
    ctaHeadline: "Ready to Win More Local Customers in Western New York?",
    ctaDescription:
      "Book a free consultation or call our Buffalo line and we will review how your business shows up in local search today.",
    explore: [
      {
        title: "Home services marketing",
        text: "Websites, local SEO and lead generation for contractors and home service companies.",
        link: { to: HOME_SERVICES_PATH, label: "Home services marketing agency in Buffalo NY" },
      },
      {
        title: "Google Ads and lead generation in Buffalo",
        text: "Paid search, Meta Ads and follow up for Western New York service businesses.",
        link: { to: BUFFALO_ADS_PATH, label: "Google Ads and lead generation in Buffalo NY" },
      },
      {
        title: "Web design and SEO in Rochester NY",
        text: "Our Rochester and Monroe County clients and how we work with them.",
        link: { to: ROCHESTER_PATH, label: "Rochester NY web design and local SEO" },
      },
      {
        title: "Landscaping and lawn care marketing",
        text: "Website design, SEO and lead generation for landscapers and lawn care companies.",
        link: { to: LANDSCAPING_PATH, label: "Landscape marketing in Buffalo NY" },
      },
      {
        title: "Tree service marketing",
        text: "Website design, SEO and lead generation for tree companies.",
        link: { to: TREE_PATH, label: "Tree service marketing" },
      },
      {
        title: "Digital marketing agency in Lucknow",
        text: "Our head office in Lucknow, Uttar Pradesh.",
        link: { to: LUCKNOW_PATH, label: "Digital marketing agency in Lucknow" },
      },
    ],
  },
  {
    slug: "rochester-new-york",
    path: ROCHESTER_PATH,
    title: "Rochester NY Web Design and Local SEO | Calibre Associates",
    navLabel: "Rochester, New York",
    summary:
      "Web design, local SEO and Google Business Profile work for Rochester and Monroe County businesses, backed by real Rochester case studies.",
    metaDescription:
      "Web design, local SEO and Google Business Profile work for Rochester and Monroe County businesses, from tree service to landscaping. See real Rochester work.",
    h1: "Web Design and Local SEO for Rochester NY and Monroe County Businesses",
    eyebrow: "ROCHESTER AND MONROE COUNTY",
    answer:
      "Calibre Associates builds websites and runs local SEO, Google Business Profile management, paid ads and automation for businesses in Rochester and the Monroe County towns around it. We do not have a Rochester office: projects run remotely from our Lucknow head office, with a North America line in Buffalo on +1 716 355 1231. What we do have is Rochester work. We designed and built Apex Tree Service, a Rochester tree company with 34 town pages across Monroe County and its neighbours, built the 32 page Rochester hub for Branch Experts, organized A-One Tree Services around six Rochester area community clusters, and rebuilt the KP Landscaping Google Business Profile service area around 11 verified Rochester area towns.",
    about: {
      title: "Why Rochester needs its own pages, not a Buffalo page with a new name",
      paragraphs: [
        "Rochester is its own market. People here search for tree removal in Greece, a landscaper in Pittsford or storm cleanup in Webster, not for a Buffalo company that happens to mention Rochester once. A business that wants Rochester work needs Rochester pages written about Rochester places, and a Google Business Profile whose service area matches the towns its crews really drive to.",
        "That is how we build for Rochester clients. Every Apex Tree Service town page draws on that town's own ZIP codes, roads and neighbouring towns, and the highest overlap between any two of them is 0.25, down from 0.51 in the first draft. For Branch Experts, which works both Buffalo and Rochester, the Rochester area got its own hub, its own location pages and its own navigation group so it never blends into the Buffalo side.",
        "Our Founder and CEO, Abhijeet Jain, is also Managing Director of 716 Lawn Care in Buffalo. The seasonal side of Western New York service work, from spring cleanups to winter snow, is something we run every year, not only something we write about.",
      ],
      links: [
        { to: "/our-team/abhijeet-jain/", label: "Meet Abhijeet Jain, Founder and CEO" },
        { to: BUFFALO_PATH, label: "Our Buffalo and Western New York page" },
        { to: CANADA_PATH, label: "Home service marketing in Canada and Ontario" },
      ],
    },
    services: {
      title: "Web design and local SEO for Rochester businesses",
      intro: "You can hire us for one piece or for the whole system. Each item below points to the service behind it.",
      items: [
        {
          title: "Web design for Rochester businesses",
          text: "Fast, mobile first websites with a page for every service and every town you serve. Apex Tree Service runs five service pages and 34 town pages, with the 24/7 storm line as a one tap call on every page.",
          link: { to: "/services/website-development/", label: "Web design and development" },
        },
        {
          title: "Local SEO in Rochester NY",
          text: "Titles, headings, schema, internal links and town pages written from real local detail, so Rochester, Brighton, Greece or Henrietta each get a page that answers searches from that town.",
          link: { to: "/services/seo/", label: "Local SEO services" },
        },
        {
          title: "Google Business Profile management",
          text: "Categories, written service descriptions and a service area that matches where you really work. For KP Landscaping we replaced a duplicated 20 town list with 11 verified Rochester area towns and 9 Buffalo area towns.",
          link: { to: "/services/seo/projects/kp-landscaping/", label: "KP Landscaping profile case study" },
        },
        {
          title: "One site for Rochester and Buffalo",
          text: "Many Western New York companies work both cities, about 70 miles apart. Branch Experts serves both from one domain, with a Rochester hub of 32 location pages and a Buffalo hub of 29, kept clearly separate.",
          link: { to: "/services/website-development/projects/branch-experts-rochester/", label: "Branch Experts website case study" },
        },
        {
          title: "Lead generation and paid ads",
          text: "Google Ads and Meta Ads aimed at the services you most want to sell in the towns you want to win, sent to landing pages built for one action: call or request a quote.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
        },
        {
          title: "CRM, AI receptionist and follow up",
          text: "Every call and form in one pipeline, with automatic follow up and an AI receptionist that answers and books visits around the clock. Apex Tree Service takes estimate requests through a GoHighLevel form restyled to its brand.",
          link: { to: "/services/ai-automation-solutions/", label: "AI automation and CRM" },
        },
      ],
    },
    areas: {
      title: "Rochester area towns our client work covers",
      intro: "These are the Rochester area communities and regions named in our case studies.",
      places: [
        "Rochester",
        "Brighton",
        "Pittsford",
        "Greece",
        "Irondequoit",
        "Webster",
        "Penfield",
        "Henrietta",
        "Chili",
        "Fairport",
        "Perinton",
        "Monroe County",
        "Batavia",
        "Finger Lakes",
      ],
      note: "We also work with businesses in Buffalo, Syracuse and across the USA, all through the same remote process.",
    },
    proof: {
      title: "Rochester area businesses we have built for",
      intro: "Real projects for companies that work Rochester and Monroe County. Each card opens the full case study.",
      refs: [
        { serviceSlug: "website-development", slug: "apex-tree-service" },
        { serviceSlug: "website-development", slug: "branch-experts-rochester" },
        { serviceSlug: "seo", slug: "a-one-tree-services" },
        { serviceSlug: "seo", slug: "kp-landscaping" },
        { serviceSlug: "website-development", slug: "tree-craft-tree-services" },
        { serviceSlug: "website-development", slug: "ashton-tree-services-ny" },
        { serviceSlug: "website-development", slug: "tmp-landscaping" },
      ],
    },
    quickFacts: [
      { label: "North America phone", value: "+1 716 355 1231" },
      { label: "Email", value: "info@calibreassociates.com" },
      { label: "Head office", value: "Lucknow, Uttar Pradesh, India (no Rochester office)" },
      { label: "Rochester work", value: "Apex Tree Service, Branch Experts, A-One Tree Services, KP Landscaping" },
      { label: "Serves", value: "Rochester, Monroe County and Western New York" },
    ],
    business: {
      name: "Calibre Associates, serving Rochester NY",
      telephone: "+1 716 355 1231",
      email: "info@calibreassociates.com",
      areaServed: [
        { type: "City", name: "Rochester" },
        { type: "AdministrativeArea", name: "Monroe County" },
        { type: "AdministrativeArea", name: "Western New York" },
      ],
      description:
        "Web design, local SEO, Google Business Profile management, paid advertising and AI automation for Rochester and Monroe County businesses, run remotely with a North America phone line in Buffalo.",
    },
    processTitle: "How a Rochester project works",
    processIntro: "Remote, clear and built around the towns you really serve.",
    process: [
      { title: "Call or book", description: "Call +1 716 355 1231 or book a free strategy call and tell us which Rochester area towns you want to win." },
      { title: "Town and service map", description: "We list the towns your crews really cover and the services that earn the most, before any page is written." },
      { title: "Audit", description: "We check your site, your Google Business Profile service area and how you show up for searches in Rochester and nearby towns." },
      { title: "Build from local data", description: "Each town page is written from its own places, roads and neighbouring towns, then checked for overlap before launch." },
      { title: "Launch and submit", description: "We publish, submit the new pages through Search Console and IndexNow, and keep improving from calls, forms and search data." },
    ],
    faqs: [
      {
        question: "Do you have an office in Rochester, NY?",
        answer:
          "No. Our head office is in Lucknow, Uttar Pradesh, India, and North American clients reach us on our Buffalo line, +1 716 355 1231. Projects are managed remotely through scheduled calls and shared updates. Instead of an address we do not have, this page lists the Rochester work we have done.",
      },
      {
        question: "What does local SEO for a Rochester business include?",
        answer:
          "A technical audit, a page for each service and each Rochester area town you serve written from real local detail, schema and internal links, Google Business Profile categories, services and service area, listing cleanup and a posting calendar. The aim is to appear in the map results and the organic results in the towns that bring you work.",
      },
      {
        question: "Do you do SEO for landscapers in Rochester NY?",
        answer:
          "Yes. KP Landscaping serves Rochester, Buffalo and Batavia, and we rebuilt its Google Business Profile with seven categories, a written description for more than 30 services and a service area of 11 Rochester area towns and 9 Buffalo area towns. Our landscaping and lawn care page explains the full approach.",
      },
      {
        question: "Can one website rank in both Rochester and Buffalo?",
        answer:
          "Yes, if each market gets its own structure. Branch Experts serves both from one domain, with a Rochester hub of 32 location pages and a Buffalo hub of 29, each with its own navigation group, so neither market waters down the other.",
      },
      {
        question: "How do I get a quote for a Rochester website or SEO project?",
        answer:
          "Call +1 716 355 1231, email info@calibreassociates.com or book a free strategy call. We will ask about your services, the towns you cover and your goals, then send a scoped quote based on the pages and systems you actually need.",
      },
    ],
    ctaHeadline: "Ready to Win More Work in Rochester and Monroe County?",
    ctaDescription:
      "Book a free consultation or call our North America line and we will review how your business shows up in Rochester area search today.",
    explore: [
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
      {
        title: "Digital marketing agency in Buffalo NY",
        text: "Our North America line and the rest of our Western New York work.",
        link: { to: BUFFALO_PATH, label: "Digital marketing agency in Buffalo NY" },
      },
    ],
  },
];

export const industryPages: IndustryPage[] = [...coreIndustryPages, homeServicesIndustry];

export const locationPages: LocationPage[] = [
  ...coreLocationPages,
  ...indiaLocations,
  ...metroLocations,
  ...northAmericaLocations,
];

export const getIndustryPage = (slug: string | undefined): IndustryPage | undefined =>
  industryPages.find((p) => p.slug === slug);

export const getLocationPage = (slug: string | undefined): LocationPage | undefined =>
  locationPages.find((p) => p.slug === slug);

/** Every route this file powers, for the sitemap, navigation and footer. */
export const landingPagePaths: string[] = [
  ...industryPages.map((p) => p.path),
  ...locationPages.map((p) => p.path),
];
