import type { LocationPage } from "../../landingTypes";
import { INDIA_PATH, MUMBAI_PATH, PUNE_PATH, BENGALURU_PATH } from "../../landingPaths";

// Pune influencer marketing page. Angle: startups, D2C, education and automobile brands that need
// creator content they can test as ads, aimed at students, young professionals and families.
// Campaign facts come only from src/data/influencerCampaigns.ts. No Pune office, no Pune clients.
// Campaigns are run in hybrid mode by our Talent Manager. Visible copy carries no hyphens or dashes.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const punePage: LocationPage = {
  slug: "pune-india",
  path: PUNE_PATH,
  title: "Influencer Marketing Agency in Pune | Calibre Associates",
  navLabel: "Pune, India",
  summary:
    "Influencer marketing and UGC creator content for startups, D2C, education and automobile brands in Pune, run in hybrid mode by our Talent Manager.",
  metaDescription:
    "Influencer marketing agency for Pune startups, D2C and education brands: UGC creators, ad ready videos and campaigns at scale, run in hybrid mode. Book a call.",
  h1: "Influencer Marketing Agency in Pune for Startups and D2C Brands",
  eyebrow: "PUNE, MAHARASHTRA",
  answer:
    "An influencer marketing agency in Pune helps startups and growing brands turn creator content into something they can measure: videos that run as ads, links that bring signups, and posts that reach students and young professionals where they already scroll. Calibre Associates does this for D2C, app, education, fitness and automobile brands across Pune and Pimpri Chinchwad. We source influencers and UGC creators, agree fees, deliverables and usage rights in writing, manage briefs and approvals, and hand back content ready to test in your ad account. Campaigns are led by Manasvi Pathak, our Co Founder and Talent Manager, and run in hybrid mode. Our largest campaign to date sourced and onboarded more than 1,000 creators for O'Shea Herbals.",
  about: {
    title: "Creator content a Pune startup can actually test",
    paragraphs: [
      "Pune is a city of IT parks, colleges, startups and automobile companies, with a large population of students and young professionals who discover products on Instagram and YouTube. For a young brand selling to them, one big influencer post is often less useful than twenty short videos it can run as ads, compare, and keep the winners.",
      "Every campaign is led by Manasvi Pathak, our Co Founder and Talent Manager, and run in hybrid mode. Her work under Calibre Associates includes creator sourcing at scale, with more than 1,000 creators onboarded in one campaign for O'Shea Herbals, product led creator content for the fitness and activewear brand Boldfit, and creator experiences for the travel community Togetha Club. Some campaigns were run directly with brands and some alongside agency partners.",
      "We do not have an office in Pune. Our head office is in Lucknow and it is our only office. Creators film where your product or premises are, and the same wider team can edit the footage into ad variations, run the ads and build the landing page the traffic arrives on.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "What we do for Pune brands",
    intro:
      "Pune brands are often early stage and watching every rupee. These services are built around content you can measure.",
    items: [
      {
        title: "UGC creator batches for ad testing",
        text: "Talking head reviews, unboxings and problem and solution videos from several creators at once, each with a few opening lines to test, so your ad account learns quickly which message works.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with UGC content" },
      },
      {
        title: "App and startup launch campaigns",
        text: "For apps and new products, creators walk through the product on screen, explain the problem it solves and point viewers to a download or signup link that can be tracked.",
        link: { to: TALENT_SERVICE_PATH, label: "Startup influencer marketing" },
      },
      {
        title: "Education and student audience campaigns",
        text: "Colleges, coaching institutes and edtech brands reach students through creators they already follow, timed to admission and exam seasons rather than spread thinly across the year.",
        link: { to: TALENT_SERVICE_PATH, label: "Education influencer marketing" },
      },
      {
        title: "Automobile and fitness creator content",
        text: "Test rides, accessory reviews, workout routines and gear demos, briefed so the product is shown in use and the creator speaks to what an enthusiast actually wants to know.",
        link: { to: TALENT_SERVICE_PATH, label: "Creator content for product brands" },
      },
      {
        title: "Creator sourcing at scale",
        text: "When a campaign needs dozens or hundreds of creators rather than five, we handle sourcing, onboarding, product dispatch and tracking, the same work we did for more than 1,000 creators in one campaign.",
        link: { to: TALENT_SERVICE_PATH, label: "Large scale creator campaigns" },
      },
      {
        title: "Landing pages that track signups",
        text: "Creator links should land on a page built for that campaign, with tracking in place, so you can see cost per signup or sale by creator and not only views.",
        link: { to: "/services/website-development/", label: "Website development services" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE TEST",
    title: "How we make creator spend measurable in Pune",
    intro:
      "Six habits that turn influencer marketing from a guess into something a founder can review on a spreadsheet.",
    items: [
      {
        title: "One goal per campaign",
        text: "Installs, signups, sales or awareness each need different creators and formats. We agree the single number that matters before anyone is briefed, and report against it.",
      },
      {
        title: "Several hooks per video",
        text: "The first three seconds decide most results. We ask creators for alternative opening lines on the same video, so the ad account can test them without paying for a new shoot.",
      },
      {
        title: "Small creators in volume",
        text: "For many Pune brands, a batch of smaller creators with close followings gives more usable content and more honest reviews than one large account for the same spend.",
      },
      {
        title: "Tracked links and codes",
        text: "Each creator gets their own link or discount code, so sales and signups can be traced back to the person who drove them and the next round of booking is based on results.",
      },
      {
        title: "Ad usage agreed upfront",
        text: "If a video may run as a paid ad, that is written into the agreement with the creator from the start, along with how long and on which platforms, so a winning video can be scaled at once.",
      },
      {
        title: "ASCI disclosure in every brief",
        text: "Paid and gifted posts are labelled under the ASCI influencer advertising guidelines. It is part of the brief, so there is no rework after the content is live.",
      },
    ],
  },
  areas: {
    title: "Pune areas we serve",
    intro: "We work with brands across Pune city and Pimpri Chinchwad.",
    places: [
      "Koregaon Park",
      "Kalyani Nagar",
      "Viman Nagar",
      "Kharadi",
      "Hinjewadi",
      "Wakad",
      "Baner",
      "Aundh",
      "Kothrud",
      "Hadapsar",
      "Pimpri Chinchwad",
    ],
    note: "There is no Calibre Associates office in Pune. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Creator campaigns we have run, from one evening to 1,000 creators",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, from large scale creator activations to product led campaigns. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We run creator campaigns for brands across India, from Pune's startups to Mumbai's beauty labels. Each city page covers what matters locally.",
  },
  proof: {
    title: "Stores we built for Indian D2C brands",
    intro:
      "Creator traffic needs somewhere to convert. These are ecommerce stores we built for Indian brands in specialty coffee, mattresses and fragrance, the kind of page a campaign can send people to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "hatti-kaapi" },
      { serviceSlug: "website-development", slug: "flo-mattress" },
      { serviceSlug: "website-development", slug: "scentira-india" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Pune city and Pimpri Chinchwad" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Pune office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Pune",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Pune" },
      { type: "City", name: "Pimpri Chinchwad" },
      { type: "AdministrativeArea", name: "Pune district" },
      { type: "AdministrativeArea", name: "Maharashtra" },
    ],
    description:
      "Influencer marketing and UGC creator content for startups, D2C, education and automobile brands in Pune, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Pune creator campaign runs",
  processIntro: "Built around one measurable goal, with results reviewed at the end.",
  process: [
    { title: "Goal and budget call", description: "A free call to agree the single goal, the audience, the budget and how results will be measured." },
    { title: "Creator mix", description: "We propose the mix of influencers and UGC creators, with the formats and hooks each will deliver." },
    { title: "Agreements and tracking", description: "Fees, deliverables, ad usage, disclosure and a tracked link or code are set up for every creator." },
    { title: "Content and approvals", description: "Briefs, product dispatch, drafts and revisions run through our Talent Manager until every video is approved." },
    { title: "Test, scale and report", description: "Videos go live and into ads, the winners get more budget, and we report results by creator against the goal." },
  ],
  faqs: [
    {
      question: "Is influencer marketing worth it for a Pune startup?",
      answer:
        "It can be, if it is measured. For most startups the value is in creator videos that can be tested as ads and in tracked links that show which creators bring signups. We set one goal per campaign and report against it, so you can decide whether to spend more.",
    },
    {
      question: "Do you have an office in Pune?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and it is our only office. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is, at your premises, a venue or their own space.",
    },
    {
      question: "What is the difference between influencers and UGC creators?",
      answer:
        "Influencers post to their own followers, so you pay partly for their reach. UGC creators make videos for you to post or run as ads on your own accounts. Pune brands testing ads often get more from UGC batches, while launches and events benefit from influencer reach.",
    },
    {
      question: "Can you run campaigns with a large number of creators?",
      answer:
        "Yes. Our largest campaign to date sourced, onboarded and coordinated more than 1,000 creators for O'Shea Herbals. We handle sourcing, onboarding, product dispatch and tracking, so scale does not land on your team.",
    },
    {
      question: "Can creators make Marathi content for Pune audiences?",
      answer:
        "Yes. We brief creators in Marathi, Hindi or English depending on who you are selling to, and choose people who speak the language naturally, so the video does not sound like a translated script.",
    },
    {
      question: "Do you work with colleges and edtech brands?",
      answer:
        "Yes. We plan student focused creator campaigns timed to admission and exam seasons, with creators whose followers are the students or parents you want to reach, and tracked links so enquiries can be counted.",
    },
    {
      question: "How much does influencer marketing cost in Pune?",
      answer:
        "It depends on the number of creators, their audience size, the formats and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "How do I start a creator campaign in Pune with Calibre Associates?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the goal, the audience and the budget, and we will send a creator plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Want Creator Content You Can Measure in Pune?",
  ctaDescription:
    "Book a free call and get a creator plan for your Pune brand, with one clear goal, tracked links and every fee set out before anything is booked.",
  explore: [
    {
      title: "Influencer marketing agency in India",
      text: "Our national page for creator campaigns, UGC and talent management.",
      link: { to: INDIA_PATH, label: "Influencer marketing in India" },
    },
    {
      title: "Talent management and influencer marketing",
      text: "The full service: influencers, UGC creators, models and actors.",
      link: { to: TALENT_SERVICE_PATH, label: "Talent management service" },
    },
    {
      title: "Influencer marketing in Mumbai",
      text: "Beauty and fashion launches, models and actors for Mumbai brands.",
      link: { to: MUMBAI_PATH, label: "Mumbai influencer marketing" },
    },
    {
      title: "Influencer marketing in Bengaluru",
      text: "Creator campaigns for Bengaluru startups and consumer brands.",
      link: { to: BENGALURU_PATH, label: "Bengaluru influencer marketing" },
    },
    {
      title: "Paid ads with creator content",
      text: "Meta and Google Ads that put your best creator videos in front of buyers.",
      link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
    },
    {
      title: "Website and SEO case studies",
      text: "Every project we have documented, grouped by service.",
      link: { to: "/portfolio/", label: "See the case studies" },
    },
  ],
};
