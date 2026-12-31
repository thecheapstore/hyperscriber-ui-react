import type { LocationPage } from "../../landingTypes";
import { BENGALURU_PATH, CHENNAI_PATH, HYDERABAD_PATH, INDIA_PATH } from "../../landingPaths";

// Chennai influencer marketing page. Angle: Tamil first campaigns for festive and wedding season
// retail (silk, sarees, jewellery), plus automobile and long term ambassador work.
// No Chennai office, so the business block carries no address. Campaign facts come only from
// src/data/influencerCampaigns.ts, rendered by the influencerWork block. Never claim a local client.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";
const MANASVI_PATH = "/our-team/manasvi-pathak/";

export const chennaiPage: LocationPage = {
  slug: "chennai-india",
  path: CHENNAI_PATH,
  title: "Influencer Marketing Agency in Chennai | Calibre Associates",
  navLabel: "Chennai, India",
  summary:
    "Tamil creator campaigns, UGC and talent management for Chennai brands in silk, jewellery, retail and automobiles, planned around the festive and wedding seasons.",
  metaDescription:
    "Influencer marketing agency for Chennai brands: Tamil creators for silk, jewellery and wedding season retail, auto launches, UGC and talent. Book a free call.",
  h1: "Influencer Marketing Agency in Chennai",
  eyebrow: "CHENNAI, TAMIL NADU",
  answer:
    "An influencer marketing agency in Chennai finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. For most Chennai brands that means Tamil first creators and a calendar built around Pongal, Deepavali and the wedding season, when silk, saree and jewellery buying peaks. Calibre Associates plans those campaigns end to end: try on and draping videos, showroom visits, launch content for automobile and two wheeler brands, and ambassadors who stay with a brand for a whole season. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led festive campaigns such as Carlton London's Diwali and Bhai Dooj work. We have no Chennai office; creators film in your store or showroom.",
  about: {
    title: "Chennai campaigns follow the festive and wedding calendar",
    paragraphs: [
      "Much of Chennai's retail year is shaped by a few moments: Pongal, Deepavali and the wedding season. Silk and saree stores, jewellers and family retailers do a large part of their selling then, and a creator campaign that goes live a week late misses the point entirely. Timing is the first thing we plan.",
      "Language comes next. Chennai audiences respond to creators who speak Tamil the way they do, and a translated script rarely survives contact with them. We shortlist Tamil creators by audience fit, give them the facts and the offer, and let them present the collection or the showroom in their own words. Formats matter as much: a draping video sells a saree, and a close up try on sells a necklace.",
      "Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager. Our wider team edits the footage, runs the ads and builds the online store or collection page, so a festive campaign has somewhere to send people who cannot visit in person.",
    ],
    links: [
      { to: MANASVI_PATH, label: "Meet Manasvi Pathak, Co Founder and Talent Manager" },
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Chennai brands",
    intro:
      "Chennai brands often sell high consideration products to families who take their time. These are the campaign types we plan most often.",
    items: [
      {
        title: "Tamil influencer campaigns",
        text: "Creators who make content in Tamil, shortlisted by where their followers live and what they buy, for brands that want to sound local rather than translated.",
        link: { to: TALENT_SERVICE_PATH, label: "Regional language creators" },
      },
      {
        title: "Silk and saree try on content",
        text: "Draping, styling and try on videos for silk and saree collections, filmed in the store or at home, so viewers can see the drape, the border and the colour before they visit.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Jewellery creators for festive and bridal collections",
        text: "Close up try on and styling content for festive and bridal jewellery, with every claim about purity, weight and offers checked with the brand before filming.",
        link: { to: TALENT_SERVICE_PATH, label: "Jewellery influencer campaigns" },
      },
      {
        title: "Wedding season and Pongal campaigns",
        text: "Campaigns planned back from Pongal, Deepavali and the wedding months, with creators booked early so the content is live while families are still choosing where to shop.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "Automobile and two wheeler launches",
        text: "Test drive, walkaround and first ride videos with auto and lifestyle creators, briefed on the exact features and specifications so nothing in the video overstates the vehicle.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
      },
      {
        title: "Brand ambassadors for a whole season",
        text: "Models, actors and creators who front a brand across a full festive or wedding season, so the same faces appear in catalogue shoots, Reels and ads from the first post to the last.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management for brands" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE PLAN THE SEASON",
    title: "How we plan a festive or wedding season campaign in Chennai",
    intro:
      "Six things we settle early, because a season campaign cannot be fixed once the season has started.",
    items: [
      {
        title: "Work back from the date",
        text: "Pongal, Deepavali or the first wedding muhurtham sets the deadline. Creator bookings, shoots and approvals are scheduled back from it, with time left for a reshoot.",
      },
      {
        title: "Tamil in the creator's own words",
        text: "We give creators the collection details, the offer and the points they must mention. They say it in their own Tamil, which is what their followers trust.",
      },
      {
        title: "Formats that show the product",
        text: "Draping for sarees, close ups for jewellery, walkarounds for vehicles. We choose the format that answers the buyer's real question before we write the brief.",
      },
      {
        title: "Showroom visits that look real",
        text: "For stores in T Nagar, Anna Nagar or anywhere else, creators film the actual floor, staff and collection, so viewers know what to expect when they walk in.",
      },
      {
        title: "Claims and offers checked",
        text: "Purity, pricing, discounts and festive offers change quickly. Every claim is confirmed with the brand before filming, and paid posts are labelled under the ASCI influencer advertising guidelines.",
      },
      {
        title: "Usage for the whole season",
        text: "Season campaigns reuse content across Reels, ads and in store screens. How long and where the brand may use each video is agreed in writing before the shoot.",
      },
    ],
  },
  areas: {
    title: "Chennai areas we serve",
    intro: "We work with brands across Chennai, from the old retail streets to the newer corridors.",
    places: [
      "T Nagar",
      "Anna Nagar",
      "Adyar",
      "Mylapore",
      "Velachery",
      "Nungambakkam",
      "Besant Nagar",
      "OMR",
    ],
    note: "There is no Calibre Associates office in Chennai. Campaigns are run in hybrid mode by our Talent Manager, and creators film wherever your store, showroom or product is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Festive, launch and event campaigns we have led",
    intro:
      "Campaigns run under Calibre Associates and led by our Talent Manager, including festive gifting work for Carlton London across Diwali and Bhai Dooj and beauty launches for Plum and Ruby's Organics. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "Selling beyond Chennai? See how we plan creator campaigns in other Indian cities, all run in hybrid mode by our Talent Manager.",
  },
  proof: {
    title: "Online stores we built for Indian brands",
    intro:
      "A festive campaign reaches people who cannot visit the store, so the online store has to sell too. These are ecommerce builds for Indian brands in designer textiles, jewellery and fragrance, the kind of store a Chennai campaign can send traffic to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "tulsi-online" },
      { serviceSlug: "website-development", slug: "gemennial" },
      { serviceSlug: "website-development", slug: "scentira-india" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Chennai and the wider city" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Chennai office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Chennai",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Chennai" },
      { type: "AdministrativeArea", name: "Tamil Nadu" },
    ],
    description:
      "Tamil influencer marketing, UGC creators and talent management for retail, jewellery, textile and automobile brands in Chennai, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Chennai influencer campaign runs",
  processIntro: "Planned back from the season, with every claim and every date written down.",
  process: [
    { title: "Season and goal call", description: "Book a free call and tell us the collection or product, the customer and the festival or launch date you are working towards." },
    { title: "Tamil creator shortlist", description: "We shortlist Tamil creators by audience fit and format, and share why each one suits the collection." },
    { title: "Terms, claims and usage", description: "Fees, deliverables, disclosure and season long usage are agreed in writing, and every claim and offer is confirmed with you." },
    { title: "Store shoots and approvals", description: "Creators film in your store, showroom or at home, and drafts come back through our Talent Manager for approval." },
    { title: "Go live before the rush", description: "Content goes live ahead of the season, the strongest videos run as paid ads, and we review which creators brought visits and orders." },
  ],
  faqs: [
    {
      question: "Can you find Tamil speaking influencers for a Chennai brand?",
      answer:
        "Yes. We shortlist creators who make content in Tamil, chosen by where their followers live and what they buy. Creators present the product in their own words, which works far better with Chennai audiences than a translated script.",
    },
    {
      question: "Do you run influencer campaigns for silk saree and jewellery stores?",
      answer:
        "Yes. Draping and try on videos suit sarees and silk, and close up styling suits jewellery. We check every claim about purity, weight and offers with the brand before filming, and creators can shoot in your store so viewers see the real collection.",
    },
    {
      question: "When should a Chennai brand plan its Deepavali or wedding season campaign?",
      answer:
        "Well before the season starts. Creators get booked early in festive months, and content has to be live while families are still deciding where to shop. We schedule bookings, shoots and approvals back from your date, with time left for a reshoot.",
    },
    {
      question: "Do you work with automobile and two wheeler brands?",
      answer:
        "Yes. Auto and lifestyle creators can film test drives, walkarounds and first ride videos. We brief them on the exact features and specifications, so the content is accurate and can safely run as a paid ad.",
    },
    {
      question: "Can a creator be our brand ambassador for a whole season?",
      answer:
        "Yes. We can manage models, actors and creators as brand ambassadors across a festive or wedding season, so the same faces appear in your catalogue shoot, Reels and ads. Usage and exclusivity are agreed in writing upfront.",
    },
    {
      question: "Do you have an office in Chennai?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and it is our only office. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is, usually your store, showroom or product.",
    },
    {
      question: "How much does influencer marketing cost in Chennai?",
      answer:
        "It depends on the number of creators, their audience size, the formats, how long the season runs and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "How do I start an influencer campaign in Chennai with Calibre Associates?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the collection or product, the customer and the date you are working towards, and we will send a creator plan and a quote before anything is booked.",
    },
  ],
  ctaHeadline: "Ready to Plan Your Chennai Season Campaign?",
  ctaDescription:
    "Book a free call and get a Tamil creator plan for your Chennai brand, with dates, formats, fees and usage set out before anything is booked.",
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
      title: "Influencer marketing in Bengaluru",
      text: "Testable creator content for startups, apps and D2C brands.",
      link: { to: BENGALURU_PATH, label: "Bengaluru influencer marketing" },
    },
    {
      title: "Influencer marketing in Hyderabad",
      text: "Telugu, Hindi and Urdu creator campaigns for Hyderabad brands.",
      link: { to: HYDERABAD_PATH, label: "Hyderabad influencer marketing" },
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
