import type { LocationPage } from "../../landingTypes";
import { CHANDIGARH_PATH, DELHI_NCR_PATH, INDIA_PATH, JAIPUR_PATH } from "../../landingPaths";

// Chandigarh Tricity influencer marketing page (Chandigarh, Mohali, Panchkula).
// Angle: Punjabi language creators and music led content for fashion, wedding wear, cafes and fitness,
// plus lead focused creator campaigns for education and immigration consultancies. General local knowledge only.
// No Tricity office, no Tricity clients claimed. Campaigns are run in hybrid mode by the Talent Manager.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const chandigarhPage: LocationPage = {
  slug: "chandigarh-india",
  path: CHANDIGARH_PATH,
  title: "Influencer Marketing Agency in Chandigarh | Calibre Associates",
  navLabel: "Chandigarh, India",
  summary:
    "Punjabi and Hindi creator campaigns, UGC and talent management for brands in Chandigarh, Mohali and Panchkula, from wedding wear to consultancies.",
  metaDescription:
    "Influencer marketing in Chandigarh, Mohali and Panchkula: Punjabi creators, UGC and talent for fashion, cafes, fitness and consultancies. Book a free call.",
  h1: "Influencer Marketing Agency in Chandigarh",
  eyebrow: "CHANDIGARH, MOHALI AND PANCHKULA",
  answer:
    "An influencer marketing agency in Chandigarh finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. Calibre Associates does that for brands across the Tricity of Chandigarh, Mohali and Panchkula, with Punjabi and Hindi speaking creators chosen for audience fit. Fashion and wedding wear labels, cafes and restaurants and fitness brands get music led Reels and styling content, while education and immigration consultancies get creator videos built to bring in enquiries, not just views. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led creator work for brands such as Plum, Boldfit, The Singleton and Nykaa. Our team also runs the ads and builds the landing pages.",
  about: {
    title: "Punjabi creators, Tricity audiences and campaigns that bring enquiries",
    paragraphs: [
      "Punjabi music and culture shape a great deal of what people watch online in the Tricity. Creators who dance, style, cook or joke in Punjabi often have followings that respond far more than their size suggests. For fashion, wedding wear, cafes and fitness brands, that mix of music, style and personality is the natural home for a product.",
      "Not every Tricity business wants reach. Education and immigration consultancies, coaching institutes and clinics need enquiries from people who are ready to act, and they need to be careful about what is promised on camera. For them we plan fewer, more trusted creators, plain claims, and a landing page or lead form that captures the interest a video creates.",
      "Calibre Associates does not have an office in Chandigarh, Mohali or Panchkula. Our head office is in Lucknow, and every influencer campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, while creators film at your store, cafe or office. Our wider team edits the videos, runs the ads and builds the pages they send people to.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Tricity brands",
    intro:
      "Chandigarh, Mohali and Panchkula have a mix of lifestyle brands and service businesses. Here is how we shape creator work for each.",
    items: [
      {
        title: "Punjabi influencer campaigns",
        text: "Creators who post in Punjabi or a Punjabi and Hindi mix, shortlisted on engagement and audience fit. Music led Reels, trends and personality content that carry a product without feeling like an advert.",
        link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing in India" },
      },
      {
        title: "Wedding wear and fashion content",
        text: "Lookbooks, styling Reels and try on videos for wedding wear, suits, turbans, footwear and fashion labels, with models and creators who suit the season and the price point.",
        link: { to: TALENT_SERVICE_PATH, label: "Models and creators for fashion" },
      },
      {
        title: "Cafe, restaurant and fitness creators",
        text: "Visit videos and tasting Reels for cafes and restaurants, and workout, gym and activewear content for fitness brands, with creators whose followers live in the Tricity and can come in.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Creator campaigns for consultancies",
        text: "Education, coaching and immigration consultancies need trust and enquiries. We use fewer, carefully chosen creators, keep claims accurate, and pair the videos with paid ads and a lead form so every enquiry is tracked.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation with creator content" },
      },
      {
        title: "Lohri, Baisakhi and festive campaigns",
        text: "Festive collections, gifting and offers planned around Lohri, Baisakhi, Diwali and the wedding months, with creators booked before the busy weeks fill up.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "Landing pages that capture the interest",
        text: "A creator video gets attention, a page turns it into a sale or an enquiry. Our team builds landing pages and stores with tracking, so you can see which creator brought results.",
        link: { to: "/services/website-development/", label: "Website development services" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE BRIEF",
    title: "How we brief creators for a Tricity campaign",
    intro:
      "Six points we settle before a shoot. They cover both lifestyle brands chasing reach and service businesses chasing enquiries.",
    items: [
      {
        title: "Decide reach or enquiries",
        text: "A wedding wear launch and an immigration consultancy need opposite things. We set the goal first, because it changes the creators, the format and how we measure the result.",
      },
      {
        title: "Use music and trends carefully",
        text: "Punjabi tracks and trends lift a Reel, but music that is fine for a personal post may not be cleared for a paid ad. We plan audio with usage in mind from the start.",
      },
      {
        title: "Keep claims accurate",
        text: "For education, immigration and clinic campaigns, creators say only what the business can stand behind. No promised results, no invented success stories.",
      },
      {
        title: "Match the Tricity audience",
        text: "For a cafe in Sector 17 or a gym in Mohali, followers who live nearby matter most. For a fashion label selling across Punjab and beyond, wider reach matters more.",
      },
      {
        title: "Plan around Punjabi festivals",
        text: "Lohri, Baisakhi and wedding season set the shopping calendar. We book creators ahead of these dates, when fees and availability are easier.",
      },
      {
        title: "Terms and disclosure in writing",
        text: "Fees, deliverables, usage rights and timelines are agreed before filming, and paid partnerships are labelled under the ASCI influencer advertising guidelines.",
      },
    ],
  },
  areas: {
    title: "Tricity areas we serve",
    intro: "We work with brands across Chandigarh, Mohali, Panchkula and nearby towns.",
    places: ["Chandigarh", "Sector 17", "Elante", "Mohali", "Panchkula", "Zirakpur", "Kharar"],
    note: "There is no Calibre Associates office in the Tricity. Campaigns are run in hybrid mode by our Talent Manager, with creators filming wherever your store, cafe or office is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Influencer campaigns we have run for Indian brands",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, from fitness and beauty to premium events. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We run creator campaigns for brands across India. Each city page covers the language, seasons and formats that work there.",
  },
  proof: {
    title: "Stores we built for Indian brands",
    intro:
      "Creator traffic needs somewhere to land. These are ecommerce stores we built for Indian brands in fragrance, mattresses and jewellery, the kind of store a campaign can send buyers to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "scentira-india" },
      { serviceSlug: "website-development", slug: "flo-mattress" },
      { serviceSlug: "website-development", slug: "gemennial" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Chandigarh, Mohali, Panchkula and Zirakpur" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Chandigarh office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Chandigarh",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "AdministrativeArea", name: "Chandigarh" },
      { type: "City", name: "Chandigarh" },
      { type: "City", name: "Mohali" },
      { type: "City", name: "Panchkula" },
      { type: "City", name: "Zirakpur" },
      { type: "AdministrativeArea", name: "Punjab" },
      { type: "AdministrativeArea", name: "Haryana" },
    ],
    description:
      "Influencer marketing, Punjabi and Hindi UGC creators and talent management for brands in Chandigarh, Mohali and Panchkula, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Tricity influencer campaign runs",
  processIntro: "Goal first, terms in writing, run in hybrid mode.",
  process: [
    { title: "Goal and brief call", description: "Book a free call and tell us whether you need reach, sales or enquiries, plus the product, the customer and the budget." },
    { title: "Creator shortlist", description: "We shortlist Punjabi and Hindi creators whose audience fits your customer and your part of the Tricity." },
    { title: "Written terms", description: "Fees, deliverables, music and usage rights, disclosure and timelines are agreed with every creator." },
    { title: "Shoots and approvals", description: "Creators film at your store, cafe or office, and drafts are checked for accuracy and brand fit through our Talent Manager." },
    { title: "Launch, ads and review", description: "Content goes live, the strongest videos run as ads to a landing page or lead form, and we review results by creator." },
  ],
  faqs: [
    {
      question: "Do you work with Punjabi influencers?",
      answer:
        "Yes. For Tricity campaigns we shortlist creators who post in Punjabi, Hindi or a mix, depending on your customer. Punjabi content often gets a strong response for fashion, food and lifestyle brands, and we pick creators by engagement and audience fit rather than follower count.",
    },
    {
      question: "Can influencer marketing work for immigration and education consultancies?",
      answer:
        "It can, if it is handled carefully. We use a small number of trusted creators, keep every claim accurate, avoid promising outcomes, and send viewers to a landing page or lead form so each enquiry is tracked. Paid ads then extend the best videos to the right audience.",
    },
    {
      question: "Do you have an office in Chandigarh?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and we have no office in Chandigarh, Mohali or Panchkula. Campaigns are run in hybrid mode by our Talent Manager, Manasvi Pathak, through calls and shared updates, while creators film where your brand is.",
    },
    {
      question: "Do you serve Mohali, Panchkula and Zirakpur as well?",
      answer:
        "Yes. We work with brands across the Tricity, including Mohali, Panchkula, Zirakpur and Kharar. Where your business sits makes no difference to how the campaign is managed, but it does shape which creators we choose, since local followers matter for stores, cafes and gyms.",
    },
    {
      question: "Can we use Punjabi songs in creator videos we run as ads?",
      answer:
        "Only if the music is cleared for that use. A track a creator uses in a personal Reel may not be licensed for a brand's paid ad. We plan audio at the brief stage so the content can be used the way you need it.",
    },
    {
      question: "How much does influencer marketing cost in Chandigarh?",
      answer:
        "It depends on the number of creators, their audience size, the formats, the season and whether you want paid ad usage as well as organic posts. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "Which brands has Calibre Associates worked with on influencer campaigns?",
      answer:
        "Our Talent Manager has led campaigns for brands including Plum, Boldfit, The Singleton, Nykaa, Carlton London and O'Shea Herbals, and we have partnered with more than 100 brands. Some campaigns were run directly with the brand and some alongside agency partners. We do not claim any of these as Tricity clients.",
    },
    {
      question: "How do I start an influencer campaign in the Tricity?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the goal, the product and the date you need content by, and we will send a talent plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Ready to Run Influencer Marketing in the Tricity?",
  ctaDescription:
    "Book a free consultation and get a creator plan for Chandigarh, Mohali or Panchkula, with fees, deliverables and usage set out before anything is booked.",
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
      title: "Influencer marketing in Delhi NCR",
      text: "Creator campaigns for brands in Delhi, Noida and Gurugram.",
      link: { to: DELHI_NCR_PATH, label: "Delhi NCR influencer marketing" },
    },
    {
      title: "Influencer marketing in Jaipur",
      text: "Travel, craft and wedding creator campaigns for Jaipur brands.",
      link: { to: JAIPUR_PATH, label: "Jaipur influencer marketing" },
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
