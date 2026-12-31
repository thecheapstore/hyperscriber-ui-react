import type { LocationPage } from "../../landingTypes";
import { BENGALURU_PATH, CHENNAI_PATH, HYDERABAD_PATH, INDIA_PATH } from "../../landingPaths";

// Hyderabad influencer marketing page. Angle: language and culture led campaigns, choosing
// between Telugu, Hindi and Urdu creators, timed to the festival calendar, with food and
// wellness formats handled carefully.
// No Hyderabad office, so the business block carries no address. Campaign facts come only from
// src/data/influencerCampaigns.ts, rendered by the influencerWork block. Never claim a local client.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";
const MANASVI_PATH = "/our-team/manasvi-pathak/";

export const hyderabadPage: LocationPage = {
  slug: "hyderabad-india",
  path: HYDERABAD_PATH,
  title: "Influencer Marketing Agency in Hyderabad | Calibre Associates",
  navLabel: "Hyderabad, India",
  summary:
    "Telugu, Hindi and Urdu creator campaigns, UGC and talent management for Hyderabad brands, timed to the city's festivals and run in hybrid mode.",
  metaDescription:
    "Influencer marketing agency for Hyderabad brands: Telugu, Hindi and Urdu creators, food and festival campaigns, UGC and talent management. Book a free call.",
  h1: "Influencer Marketing Agency in Hyderabad",
  eyebrow: "HYDERABAD, TELANGANA",
  answer:
    "An influencer marketing agency in Hyderabad finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. In Hyderabad the first decision is usually language: Telugu, Hindi or Urdu, or a mix, depending on who you sell to. Calibre Associates plans that choice with you, then shortlists creators by audience fit, times the campaign to moments such as Sankranti and Bonalu, and keeps claims accurate for food, health and wellness brands. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led campaigns for brands such as Plum, O'Shea Herbals and Carlton London. We have no Hyderabad office; creators film where your restaurant, store or product is.",
  about: {
    title: "Hyderabad campaigns start with the right language",
    paragraphs: [
      "Hyderabad listens in more than one language. A creator who is loved by Telugu speaking families may mean little to a Hindi speaking tech professional in Gachibowli, and the reverse is just as true. Picking creators by follower count alone ignores that, which is why so many campaigns in the city reach plenty of people and persuade very few.",
      "We start by deciding who the campaign is for, then choose the language, the creators and the format to match. A restaurant in Banjara Hills, a sweet shop in Secunderabad and a skincare brand selling across Telangana need very different shortlists, and very different timing around the festival calendar.",
      "Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager. Our wider team edits the videos, runs the paid ads and builds the pages campaign traffic lands on, so a brand can hand the whole campaign to one team.",
    ],
    links: [
      { to: MANASVI_PATH, label: "Meet Manasvi Pathak, Co Founder and Talent Manager" },
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Hyderabad brands",
    intro:
      "Hyderabad brands sell to several audiences at once. These are the campaign types we plan for restaurants, retail, wellness and consumer brands in the city.",
    items: [
      {
        title: "Telugu influencer campaigns",
        text: "Creators who make content in Telugu for brands that want to reach families and customers across Hyderabad and the rest of Telangana, speaking in their own words rather than reading a dubbed script.",
        link: { to: TALENT_SERVICE_PATH, label: "Regional language creators" },
      },
      {
        title: "Hindi and Urdu speaking creators",
        text: "For brands whose customers follow Hindi and Urdu content, including many of the city's working professionals, we shortlist creators who speak naturally to them.",
        link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing in India" },
      },
      {
        title: "Food and restaurant creators",
        text: "Food creators who visit, taste and film, from biryani houses to new cafes, briefed on the dishes, the offer and the best time to post so the video lands when people are deciding where to eat.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Festival campaigns for Sankranti and Bonalu",
        text: "Creator content planned weeks ahead of the city's big festivals, with creators booked early and offers confirmed, so the posts go live when people are shopping, not after.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "Health, wellness and skincare brands",
        text: "Creators for wellness, personal care and skincare products, with scripts limited to claims the brand can support, so the content builds trust without overpromising.",
        link: { to: TALENT_SERVICE_PATH, label: "Beauty and wellness creators" },
      },
      {
        title: "Launches, events and ad film talent",
        text: "Creators to cover store openings, launches and brand events, plus models and actors for ad films and catalogue shoots, coordinated from casting to final approval.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management for brands" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE PLAN",
    title: "How we plan a multilingual campaign in Hyderabad",
    intro:
      "Six things we settle before a creator films. They matter more in a city that speaks several languages and celebrates several calendars.",
    items: [
      {
        title: "Language by audience",
        text: "We decide the language from the customer, not the other way round. Some campaigns need Telugu only, some need Hindi or Urdu, and many need a Telugu set and a Hindi set made side by side.",
      },
      {
        title: "Creators in their own voice",
        text: "A translated script reads as an advert. We give creators the facts, the offer and the must say points, and let them say it the way their followers expect to hear it.",
      },
      {
        title: "Festival timing",
        text: "Sankranti, Bonalu and the wedding season each have their own lead time. Creators are booked and briefed early, so content is live while people are still planning what to buy.",
      },
      {
        title: "Honest food content",
        text: "Restaurant videos work when they feel like a real visit. We brief creators on what to order and when to come, but never script their verdict on the food.",
      },
      {
        title: "Careful health claims",
        text: "Wellness and skincare content stays within what the brand can substantiate. We check every claim in the script before filming, which protects the creator and the brand.",
      },
      {
        title: "Film references done properly",
        text: "Telugu cinema shapes a lot of local content. Creators can borrow its style and energy, but we avoid copyrighted film clips and audio that the brand has no right to use, and label paid posts under the ASCI influencer advertising guidelines.",
      },
    ],
  },
  areas: {
    title: "Hyderabad areas we serve",
    intro: "We work with brands across Hyderabad and Secunderabad.",
    places: [
      "Banjara Hills",
      "Jubilee Hills",
      "Gachibowli",
      "HITEC City",
      "Madhapur",
      "Kondapur",
      "Kukatpally",
      "Secunderabad",
    ],
    note: "There is no Calibre Associates office in Hyderabad. Campaigns are run in hybrid mode by our Talent Manager, and creators film wherever your restaurant, store or product is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Creator campaigns we have led across India",
    intro:
      "The work a Hyderabad brand would be hiring: product launches, festive campaigns, premium events and large creator activations, all run under Calibre Associates and led by our Talent Manager. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "Planning a campaign beyond Hyderabad? These pages cover how we approach creators in other Indian cities, all run in hybrid mode by our Talent Manager.",
  },
  proof: {
    title: "Ecommerce stores we built for Indian brands",
    intro:
      "When a creator video works, people go looking for the product. These are stores we built for Indian brands in specialty coffee, mattresses and fragrance, the kind of store a Hyderabad campaign can send traffic to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "hatti-kaapi" },
      { serviceSlug: "website-development", slug: "flo-mattress" },
      { serviceSlug: "website-development", slug: "scentira-india" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Hyderabad, Secunderabad and the wider city" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Hyderabad office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Hyderabad",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Hyderabad" },
      { type: "City", name: "Secunderabad" },
      { type: "AdministrativeArea", name: "Telangana" },
    ],
    description:
      "Influencer marketing in Telugu, Hindi and Urdu, UGC creators and talent management for brands in Hyderabad, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Hyderabad influencer campaign runs",
  processIntro: "Language first, then creators, then a calendar everyone can see.",
  process: [
    { title: "Audience and language call", description: "Book a free call and tell us the product, the customer and the date. We agree which languages the campaign needs." },
    { title: "Shortlist by language and fit", description: "We shortlist Telugu, Hindi or Urdu creators whose audience matches your customer and share the reasons for each pick." },
    { title: "Written terms and claims check", description: "Fees, deliverables, usage rights and disclosure are agreed in writing, and every product claim is checked before the brief goes out." },
    { title: "Shoots timed to the calendar", description: "Shoots, drafts and approvals run through our Talent Manager on a schedule set back from the festival or launch date." },
    { title: "Publish, boost and review", description: "Content goes live, the strongest videos run as paid ads, and we review results by language and by creator." },
  ],
  faqs: [
    {
      question: "Should my Hyderabad campaign use Telugu or Hindi influencers?",
      answer:
        "It depends on who buys from you. Telugu creators reach families and customers across Telangana, while Hindi and Urdu creators speak to the many people in the city who follow content in those languages. Many brands need both, made as two sets of content, and we recommend the split after looking at your customer.",
    },
    {
      question: "Can you find Telugu speaking influencers in Hyderabad?",
      answer:
        "Yes. We shortlist creators who make content in Telugu, and in Hindi or Urdu where the audience calls for it. Creators speak in their own words with the facts and offer we provide, which sounds far more natural than a dubbed or translated script.",
    },
    {
      question: "Do you run influencer campaigns for restaurants and food brands in Hyderabad?",
      answer:
        "Yes. Food creators visit, order and film, briefed on the dishes, the offer and the timing. We never script their opinion of the food, because a visit video only works when viewers believe it.",
    },
    {
      question: "When should we start planning a Sankranti or Bonalu campaign?",
      answer:
        "Several weeks before the festival. Popular creators get booked early in festive periods, and content needs to be live while people are still deciding what to buy. We work back from the festival date to set the brief, shoot and approval deadlines.",
    },
    {
      question: "Can influencers promote health and wellness products?",
      answer:
        "Yes, with care. Scripts stay within the claims the brand can substantiate, and paid partnerships are labelled under the ASCI influencer advertising guidelines. We check every claim before the brief reaches the creator.",
    },
    {
      question: "Do you have an office in Hyderabad?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and it is our only office. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is, whether that is a restaurant, a store or your product at home.",
    },
    {
      question: "How much does influencer marketing cost in Hyderabad?",
      answer:
        "It depends on how many creators you need, how many languages, their audience size, the formats and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "How do I start an influencer campaign in Hyderabad with Calibre Associates?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the customer, the languages you think you need and your date, and we will send a creator plan and a quote before anything is booked.",
    },
  ],
  ctaHeadline: "Ready to Run Influencer Marketing in Hyderabad?",
  ctaDescription:
    "Book a free call and get a creator plan for your Hyderabad brand, with the language mix, festival timing, fees and usage set out before anything is booked.",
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
      title: "Influencer marketing in Chennai",
      text: "Tamil creator campaigns for festive, wedding and retail brands.",
      link: { to: CHENNAI_PATH, label: "Chennai influencer marketing" },
    },
    {
      title: "Video editing for creator content",
      text: "Raw creator footage cut into Reels, Shorts and ad variations.",
      link: { to: "/services/video-editing/", label: "Video editing services" },
    },
    {
      title: "Website and SEO case studies",
      text: "Every project we have documented, grouped by service.",
      link: { to: "/portfolio/", label: "See the case studies" },
    },
  ],
};
