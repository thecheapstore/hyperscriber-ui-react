import type { LocationPage } from "../../landingTypes";
import { AHMEDABAD_PATH, INDIA_PATH, MUMBAI_PATH, PUNE_PATH } from "../../landingPaths";

// Mumbai influencer marketing page. Angle: beauty, fashion and lifestyle launches, plus models and
// actors for ad films, in the city with the most creators competing for attention.
// Campaign facts come only from src/data/influencerCampaigns.ts. No Mumbai office, no Mumbai clients.
// Campaigns are run in hybrid mode by our Talent Manager. Visible copy carries no hyphens or dashes.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const mumbaiPage: LocationPage = {
  slug: "mumbai-india",
  path: MUMBAI_PATH,
  title: "Influencer Marketing Agency in Mumbai | Calibre Associates",
  navLabel: "Mumbai, India",
  summary:
    "Influencer marketing, UGC creators, models and actors for beauty, fashion and lifestyle brands in Mumbai, run in hybrid mode by our Talent Manager.",
  metaDescription:
    "Influencer marketing agency for Mumbai brands: beauty and fashion launches, UGC creators, models and actors for ad films, terms in writing. Book a free call.",
  h1: "Influencer Marketing Agency in Mumbai for Beauty, Fashion and Lifestyle Brands",
  eyebrow: "MUMBAI, MAHARASHTRA",
  answer:
    "An influencer marketing agency in Mumbai helps a brand stand out in a city crowded with creators, by picking the few whose followers actually buy, agreeing fees and usage rights, and managing the content until it is live. Calibre Associates does this for beauty, fashion, food and lifestyle brands across Mumbai, Thane and Navi Mumbai. We source influencers, UGC creators, models and actors, put every term in writing, coordinate shoots and approvals, and return content you can post or run as ads. Campaigns are led by Manasvi Pathak, our Co Founder and Talent Manager, and run in hybrid mode. Our selected work includes the Plum Jelly Serum launch, where creator content reached more than 1 crore people.",
  about: {
    title: "Getting noticed in a city full of creators",
    paragraphs: [
      "Mumbai is home to the Hindi film and television industry, many of India's fashion and beauty brands, and a creator scene that grew up around both. That makes it easy to find people willing to post about your product and hard to find the ones whose audience will actually act on it. In Mumbai, the work is mostly about choosing well, not finding more names.",
      "Every campaign is led by Manasvi Pathak, our Co Founder and Talent Manager, and run in hybrid mode. Her campaign work under Calibre Associates leans towards beauty and lifestyle launches: the Plum Jelly Serum launch, new lip tints, lipsticks and concealers for Ruby's Organics, a beauty influencer programme for Blue Heaven, and creator coverage of Nykaa sale campaigns. Some of this work was run directly with brands and some alongside agency partners.",
      "We do not have an office in Mumbai. Our head office is in Lucknow and it is our only office. Creators film where your product, store or set is, and the wider team can edit the videos into ads and build the page they send people to.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/services/video-editing/", label: "Video editing for Reels and ad cutdowns" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "What we do for Mumbai brands",
    intro:
      "A Mumbai campaign usually starts from a launch, a shoot or a sale. These are the services we put together around each.",
    items: [
      {
        title: "Beauty and skincare launch campaigns",
        text: "A new serum, shade range or fragrance needs to be seen by the right followers in the first weeks. We line up beauty creators for reviews, tutorials and get ready with me videos, through paid and barter partnerships, with disclosure in every brief.",
        link: { to: TALENT_SERVICE_PATH, label: "Beauty influencer marketing" },
      },
      {
        title: "Models and actors for ad films and shoots",
        text: "For catalogue shoots, ad films and brand campaigns we shortlist models, actors and brand ambassadors by look, screen presence and fit with the brand, then coordinate the shoot from casting to final approval.",
        link: { to: TALENT_SERVICE_PATH, label: "Model and actor casting" },
      },
      {
        title: "Fashion and lifestyle creator content",
        text: "Styling Reels, lookbooks and try on hauls for fashion labels and lifestyle brands, briefed so the clothes and the brand stay at the centre rather than the creator's usual routine.",
        link: { to: TALENT_SERVICE_PATH, label: "Fashion influencer marketing" },
      },
      {
        title: "Sale and festive season pushes",
        text: "Sale announcements and festive gifting content timed to the window you are selling in, with creators booked and scripts approved before the dates arrive, not during them.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
      },
      {
        title: "UGC creators for ad accounts",
        text: "Batches of talking head videos, unboxings and product demos made to run as Meta ads, so your ad account has fresh creative without paying for a creator's reach.",
        link: { to: "/services/video-editing/", label: "Video editing for ads" },
      },
      {
        title: "Ecommerce stores that campaign traffic lands on",
        text: "When creators send people to a link, the page has to load fast and sell. We build ecommerce stores and landing pages with tracking, so you can see which creators brought buyers.",
        link: { to: "/services/website-development/", label: "Website development services" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE PLAN",
    title: "How we plan a Mumbai launch with creators",
    intro:
      "Six decisions we make before a single creator is contacted. They matter more in Mumbai, where audiences see sponsored posts all day.",
    items: [
      {
        title: "Category credibility over celebrity",
        text: "A skincare creator whose followers ask about ingredients will usually do more for a serum launch than a bigger lifestyle name who posts about everything. We look at what a creator's audience trusts them on.",
      },
      {
        title: "Hindi, Marathi or English",
        text: "Mumbai audiences switch between languages. We choose the language of each video from the customer you want to reach, and brief creators who are natural in it rather than reading a translated script.",
      },
      {
        title: "Launch sequencing",
        text: "Teasers, launch day posts and the reviews that follow do different jobs. We plan which creators post when, so the launch builds over a fortnight instead of peaking for one afternoon.",
      },
      {
        title: "Casting before the brief is locked",
        text: "For ad films and shoots, the face sets the tone. We share a shortlist of models and actors with the brief, so the script can be written for the person who will deliver it.",
      },
      {
        title: "Usage rights for every cut",
        text: "A Mumbai shoot often produces an ad film, Reels and stills. Where each can be used, for how long, and whether it can run as a paid ad are agreed in writing before anyone is on set.",
      },
      {
        title: "Disclosure that holds up",
        text: "Every paid and gifted partnership is labelled under the ASCI influencer advertising guidelines. We write it into each brief so nothing has to be edited after the post is live.",
      },
    ],
  },
  areas: {
    title: "Mumbai areas we serve",
    intro: "We work with brands across Mumbai and the Mumbai Metropolitan Region.",
    places: [
      "South Mumbai",
      "Lower Parel",
      "Bandra",
      "Juhu",
      "Andheri",
      "Goregaon",
      "Powai",
      "Borivali",
      "Thane",
      "Navi Mumbai",
    ],
    note: "There is no Calibre Associates office in Mumbai. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Creator campaigns we have run for Indian brands",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, with a lean towards beauty, fashion and lifestyle. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We run creator campaigns for brands across India. Each city page covers the audiences, festivals and formats that matter there.",
  },
  proof: {
    title: "Ecommerce stores we built for Indian brands",
    intro:
      "A launch campaign only pays off if the store it sends people to can sell. These are stores we built for Indian brands in fashion, fragrance and mattresses, each one a page creator traffic can land on. Every card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "tulsi-online" },
      { serviceSlug: "website-development", slug: "scentira-india" },
      { serviceSlug: "website-development", slug: "flo-mattress" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Mumbai, Thane and Navi Mumbai" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Mumbai office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Mumbai",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Mumbai" },
      { type: "City", name: "Thane" },
      { type: "City", name: "Navi Mumbai" },
      { type: "AdministrativeArea", name: "Mumbai Metropolitan Region" },
      { type: "AdministrativeArea", name: "Maharashtra" },
    ],
    description:
      "Influencer marketing, UGC creators, models and actors for beauty, fashion and lifestyle brands in Mumbai, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Mumbai creator campaign runs",
  processIntro: "Planned around your launch date, with every term written down.",
  process: [
    { title: "Free call", description: "Tell us the product, the launch or shoot date, the customer you want and the budget you have in mind." },
    { title: "Creator and talent shortlist", description: "We shortlist influencers, UGC creators, models or actors by category credibility, language and audience fit." },
    { title: "Terms in writing", description: "Fees, deliverables, disclosure, usage rights for every cut and timelines are agreed with each creator before the shoot." },
    { title: "Shoots and approvals", description: "Product handover, scripts, shoots and drafts run through our Talent Manager, so feedback stays on brief and on schedule." },
    { title: "Launch, boost and review", description: "Posts go live in sequence, the strongest videos run as paid ads, and we review which creators brought buyers." },
  ],
  faqs: [
    {
      question: "How do I choose an influencer marketing agency in Mumbai?",
      answer:
        "Ask how they choose creators, who manages your campaign day to day, and how usage rights are agreed. At Calibre Associates every campaign is led by Manasvi Pathak, our Co Founder and Talent Manager, creators are picked for audience fit and category credibility, and every term is written down before anyone films.",
    },
    {
      question: "Do you have an office in Mumbai?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and it is our only office. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is, whether that is a studio, a store or your own premises in Mumbai.",
    },
    {
      question: "Can you cast models and actors for a Mumbai ad film or shoot?",
      answer:
        "Yes. We shortlist models, actors and brand ambassadors for ad films, catalogue shoots and campaigns, share the shortlist with the brief, and coordinate the shoot through to final approval, with fees and usage agreed in writing first.",
    },
    {
      question: "Do you run beauty and skincare influencer campaigns?",
      answer:
        "Yes, it is a large part of our work. Under Calibre Associates we have run the Plum Jelly Serum launch, launches of lip tints, lipsticks and concealers for Ruby's Organics, a beauty influencer programme for Blue Heaven and creator coverage of Nykaa sale campaigns.",
    },
    {
      question: "Should Mumbai content be in Hindi, Marathi or English?",
      answer:
        "It depends on who you are selling to. Many Mumbai audiences are comfortable in all three, but a video in the language a customer thinks in usually feels more natural. We pick the language per video and brief creators who speak it naturally.",
    },
    {
      question: "How much does influencer marketing cost in Mumbai?",
      answer:
        "It depends on the number of creators, their audience size, the formats and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "Can you plan creator content for Ganesh Chaturthi and Diwali?",
      answer:
        "Yes. Festive content works best when creators are booked and scripts approved well before the dates. We plan the calendar backwards from the festival or sale window, so posts go live when people are buying, not after.",
    },
    {
      question: "How do I start an influencer campaign in Mumbai?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the date and the customer, and we will send a talent plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Planning a Launch or Shoot in Mumbai?",
  ctaDescription:
    "Book a free call and get a creator and talent plan for your Mumbai launch, with fees, deliverables and usage set out before anything is booked.",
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
      title: "Influencer marketing in Pune",
      text: "Creator campaigns for startups, D2C and education brands in Pune.",
      link: { to: PUNE_PATH, label: "Pune influencer marketing" },
    },
    {
      title: "Influencer marketing in Ahmedabad",
      text: "Gujarati creators and festive campaigns for Ahmedabad brands.",
      link: { to: AHMEDABAD_PATH, label: "Ahmedabad influencer marketing" },
    },
    {
      title: "Video editing for Reels and ads",
      text: "Creator footage cut into Reels, ad variations and launch edits.",
      link: { to: "/services/video-editing/", label: "Video editing services" },
    },
    {
      title: "Website and SEO case studies",
      text: "Every project we have documented, grouped by service.",
      link: { to: "/portfolio/", label: "See the case studies" },
    },
  ],
};
