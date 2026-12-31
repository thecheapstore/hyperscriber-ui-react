import type { LocationPage } from "../../landingTypes";
import { AHMEDABAD_PATH, INDIA_PATH, INDORE_PATH, KOLKATA_PATH } from "../../landingPaths";

// Indore influencer marketing page, with Bhopal as the nearby city.
// Angle: Hindi creators for food outlets, FMCG and retail brands reaching Madhya Pradesh, and creator
// campaigns for coaching and education around the admission season. General local knowledge only.
// No Indore office, no Indore clients claimed. Campaigns are run in hybrid mode by the Talent Manager.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const indorePage: LocationPage = {
  slug: "indore-india",
  path: INDORE_PATH,
  title: "Influencer Marketing Agency in Indore | Calibre Associates",
  navLabel: "Indore, India",
  summary:
    "Hindi creator campaigns, UGC and talent management for Indore food, retail, FMCG and education brands, with Bhopal and wider Madhya Pradesh covered.",
  metaDescription:
    "Influencer marketing in Indore and Bhopal: Hindi creators, UGC and talent for food outlets, retail, FMCG and coaching brands, run in hybrid mode. Book a call.",
  h1: "Influencer Marketing Agency in Indore",
  eyebrow: "INDORE, MADHYA PRADESH",
  answer:
    "An influencer marketing agency in Indore finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. Calibre Associates does that for Indore brands with Hindi speaking creators who know how the city eats, shops and studies. Food outlets and cafes get tasting and visit videos, retail and FMCG brands get product demos and UGC that can run as ads across Madhya Pradesh, and coaching institutes get creator content timed to the admission season. We cover Bhopal and the rest of the state as well. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led creator work for brands such as Plum, O'Shea Herbals, Nykaa and Boldfit.",
  about: {
    title: "Hindi creators for a city that loves food and trusts recommendations",
    paragraphs: [
      "Indore is known across India for its food, from the night stalls of Sarafa to Chappan Dukan, and for its reputation as one of the cleanest cities in the country. Both say something about the audience: people here try new things, talk about them, and take pride in where they live. Creators who reflect that, in Hindi and with local humour, tend to be trusted when they recommend something.",
      "The city is also a base for retail, FMCG distribution and a large education and coaching sector. Those businesses need more than reach. A snack or home care brand wants creator videos that show the product clearly and can run as ads across Madhya Pradesh. A coaching institute wants enquiries from students and parents during admissions, with claims it can stand behind.",
      "Calibre Associates does not have an office in Indore. Our head office is in Lucknow, and every influencer campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, while creators film at your outlet, store or campus. Our wider team edits the videos, runs the ads and builds the pages they lead to.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: INDIA_PATH, label: "Influencer marketing across India" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Indore brands",
    intro:
      "Food, retail, FMCG and education are the sectors we plan for most in Indore. Here is how creator work fits each one, and the support around it.",
    items: [
      {
        title: "Food creator campaigns",
        text: "Tasting videos, food walks and new menu Reels for restaurants, cafes, sweet shops and snack brands, with Indore food creators whose followers are likely to visit or order.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Retail and FMCG product campaigns",
        text: "Product demos, comparisons and everyday use videos for retail and FMCG brands, briefed for Hindi audiences and cut into ad variations that can run across Madhya Pradesh.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
      },
      {
        title: "Large creator batches for wide reach",
        text: "Some launches need many small creators rather than a few big ones. Our Talent Manager has coordinated more than 1,000 creators in a single campaign, and we plan sourcing, product dispatch and tracking at that kind of scale.",
        link: { to: TALENT_SERVICE_PATH, label: "Large scale creator onboarding" },
      },
      {
        title: "Coaching and education campaigns",
        text: "Student and teacher creators, campus content and explainer videos for coaching institutes and education brands, timed to the admission season and paired with a lead form so enquiries are tracked.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation for education" },
      },
      {
        title: "Festive and Rangpanchami campaigns",
        text: "Rangpanchami is celebrated in Indore on a scale few cities match, and Diwali and wedding months drive their own shopping. We plan creator content and offers around these dates and book talent early.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "UGC creators and talent for shoots",
        text: "UGC videos for D2C brands, and models, actors and brand ambassadors for ad films and catalogue shoots, shortlisted for fit and managed through to final approval.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management for brands" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE RUN IT",
    title: "How we run an Indore influencer campaign",
    intro:
      "Six practical rules we follow before content goes live. They suit a Hindi speaking market where value, taste and trust decide what people buy.",
    items: [
      {
        title: "Hindi first, local in tone",
        text: "Most Indore audiences respond best to Hindi with a local feel. We choose creators who already speak that way, rather than asking a national creator to sound local.",
      },
      {
        title: "Show value plainly",
        text: "Shoppers here compare price, quantity and quality closely. Briefs make the offer, the price and the reason to buy clear, so the video answers the questions people ask in comments.",
      },
      {
        title: "Small creators, many of them",
        text: "For FMCG and retail, a wide batch of micro creators across Indore, Bhopal and smaller towns can reach more buyers than one big name. We manage dispatch, deadlines and tracking for every creator.",
      },
      {
        title: "Time it to the season",
        text: "Admissions, Rangpanchami, Diwali and wedding months each move different products. We set the content dates first, then book creators ahead of the rush.",
      },
      {
        title: "Keep education claims honest",
        text: "For coaching and education brands, creators share real experiences and accurate information only. No promised ranks, scores or results.",
      },
      {
        title: "Terms and disclosure in writing",
        text: "Fees, deliverables, usage rights and timelines are agreed before filming, and paid or gifted partnerships are labelled under the ASCI influencer advertising guidelines.",
      },
    ],
  },
  areas: {
    title: "Indore areas we serve",
    intro: "We work with brands across Indore, and with brands in Bhopal and the rest of Madhya Pradesh.",
    places: ["Vijay Nagar", "Palasia", "Rajwada", "Sarafa", "Bhawarkuan", "AB Road", "Bhopal"],
    note: "There is no Calibre Associates office in Indore or Bhopal. Campaigns are run in hybrid mode by our Talent Manager, with creators filming at your outlet, store or campus.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Influencer campaigns we have run for Indian brands",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, including large creator batches, product launches and sale campaigns. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We plan creator campaigns for brands across India. Each city page covers the language, sectors and seasons that matter there.",
  },
  proof: {
    title: "Stores we built for Indian brands",
    intro:
      "Creator videos work best when they lead somewhere that sells. These are ecommerce stores we built for Indian brands in coffee, mattresses and textiles, the kind of store a campaign can send traffic to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "hatti-kaapi" },
      { serviceSlug: "website-development", slug: "flo-mattress" },
      { serviceSlug: "website-development", slug: "tulsi-online" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Indore, Bhopal and the rest of Madhya Pradesh" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Indore office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Indore",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "AdministrativeArea", name: "Madhya Pradesh" },
      { type: "City", name: "Indore" },
      { type: "City", name: "Bhopal" },
    ],
    description:
      "Influencer marketing, Hindi UGC creators and talent management for Indore food, retail, FMCG and education brands, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How an Indore influencer campaign runs",
  processIntro: "Clear on value, agreed in writing and run in hybrid mode.",
  process: [
    { title: "Brief call", description: "Book a free call and tell us the product, the price point, the customer and the season you are planning for." },
    { title: "Creator plan", description: "We decide between a few larger creators or a wide batch of smaller ones, then shortlist Hindi creators whose audience fits." },
    { title: "Written terms", description: "Fees, deliverables, disclosure, usage rights and timelines are agreed with every creator before dispatch or filming." },
    { title: "Dispatch, shoots and approvals", description: "Products reach creators on time, filming happens at your outlet or at home, and drafts are reviewed through our Talent Manager." },
    { title: "Go live, boost and review", description: "Content goes live, the best videos run as ads across Indore, Bhopal and the state, and we review results by creator." },
  ],
  faqs: [
    {
      question: "Do you work with Hindi influencers in Indore?",
      answer:
        "Yes. Most Indore campaigns we plan use Hindi speaking creators with a local tone, since that is what local audiences respond to best. For brands selling across India we can add creators from other regions and languages.",
    },
    {
      question: "Can influencers help a restaurant or food brand in Indore?",
      answer:
        "Yes. Food is one of the most watched creator categories in the city. We find food creators whose followers live nearby, arrange tasting or visit videos, and agree whether the content can also run as a local ad, so a good video keeps working after the post.",
    },
    {
      question: "Do you have an office in Indore?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and we have no office in Indore or Bhopal. Campaigns are run in hybrid mode by our Talent Manager, Manasvi Pathak, through calls and shared updates, while creators film where your brand is, at your outlet, store or campus.",
    },
    {
      question: "Do you also run influencer campaigns in Bhopal?",
      answer:
        "Yes. We work with brands in Bhopal and across Madhya Pradesh, and an Indore campaign can include creators from Bhopal and smaller towns when your customers are spread across the state.",
    },
    {
      question: "Can you manage a large number of micro influencers?",
      answer:
        "Yes. Our Talent Manager has sourced, onboarded and coordinated more than 1,000 creators for a single campaign for O'Shea Herbals. For retail and FMCG brands we plan sourcing, product dispatch, deadlines and tracking so a large batch stays organised.",
    },
    {
      question: "Is influencer marketing useful for coaching institutes?",
      answer:
        "It can be, around the admission season. We use student and teacher creators, keep every claim accurate, and send viewers to a lead form or landing page so each enquiry is tracked. We never script promised ranks or results.",
    },
    {
      question: "How much does influencer marketing cost in Indore?",
      answer:
        "It depends on the number of creators, their audience size, product costs, the formats you need and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "How do I start an influencer campaign in Indore?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the customer and the date you need content by, and we will send a talent plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Ready to Run Influencer Marketing in Indore?",
  ctaDescription:
    "Book a free consultation and get a creator plan for Indore, Bhopal or wider Madhya Pradesh, with fees, deliverables and usage set out before anything is booked.",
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
      title: "Influencer marketing in Ahmedabad",
      text: "Creator campaigns for brands in Ahmedabad and Gujarat.",
      link: { to: AHMEDABAD_PATH, label: "Ahmedabad influencer marketing" },
    },
    {
      title: "Influencer marketing in Kolkata",
      text: "Bengali and English creator campaigns planned around Durga Puja.",
      link: { to: KOLKATA_PATH, label: "Kolkata influencer marketing" },
    },
    {
      title: "Lead generation and paid ads",
      text: "Meta and Google Ads that turn creator videos into enquiries and sales.",
      link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
    },
    {
      title: "Website and SEO case studies",
      text: "Every project we have documented, grouped by service.",
      link: { to: "/portfolio/", label: "See the case studies" },
    },
  ],
};
