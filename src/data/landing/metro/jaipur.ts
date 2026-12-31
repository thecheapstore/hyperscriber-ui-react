import type { LocationPage } from "../../landingTypes";
import { INDIA_PATH, INDORE_PATH, JAIPUR_PATH, KOLKATA_PATH } from "../../landingPaths";

// Jaipur influencer marketing page.
// Angle: heritage hospitality and travel creators, plus craft brands (gems, jewellery, block print,
// handicrafts) that sell to buyers across India, and the wedding season. General local knowledge only.
// No Jaipur office, no Jaipur clients claimed. Campaigns are run in hybrid mode by the Talent Manager.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const jaipurPage: LocationPage = {
  slug: "jaipur-india",
  path: JAIPUR_PATH,
  title: "Influencer Marketing Agency in Jaipur | Calibre Associates",
  navLabel: "Jaipur, India",
  summary:
    "Travel, craft and wedding creator campaigns for Jaipur hotels, jewellers, textile labels and handicraft brands, with UGC and talent management.",
  metaDescription:
    "Influencer marketing in Jaipur for heritage hotels, jewellers, block print and craft brands: travel creators, UGC and talent, run in hybrid mode. Book a call.",
  h1: "Influencer Marketing Agency in Jaipur",
  eyebrow: "JAIPUR, RAJASTHAN",
  answer:
    "An influencer marketing agency in Jaipur finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. Calibre Associates does that for Jaipur brands that mostly sell to people outside the city: heritage hotels looking for travellers, jewellers and gem brands selling online, and block print, textile and handicraft labels with buyers across India. We match each brand with travel, fashion, wedding or craft creators whose audience is the customer, not just the city. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led creator work for brands such as Plum, The Singleton, Carlton London and Togetha Club. Our team also builds the store and runs the ads.",
  about: {
    title: "Creators who bring the customer to Jaipur, or Jaipur to the customer",
    paragraphs: [
      "Many Jaipur businesses face an unusual question: their best customers are not in Jaipur. A heritage hotel wants guests from Delhi, Mumbai or abroad. A jeweller or block print label sells online to buyers in every state. For these brands, the right creator is the one whose followers might book the stay or buy the piece, wherever those followers live.",
      "The city gives creators a lot to work with. Palaces, havelis, bazaars, workshops and wedding venues make striking content, and craft has a story worth showing, from stone setting to hand block printing. Our job is to turn that into a brief that sells, with the product clear and the call to action simple, rather than another pretty video that nobody acts on.",
      "Calibre Associates does not have an office in Jaipur. Our head office is in Lucknow, and every influencer campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, while creators come to your hotel, workshop or showroom to film. Our wider team builds the websites, runs the ads and edits the videos.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: INDIA_PATH, label: "Influencer marketing across India" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Jaipur brands",
    intro:
      "Jaipur's main industries each need a different kind of creator. These are the campaigns we plan for the city, and the support around them.",
    items: [
      {
        title: "Travel creators for hotels and stays",
        text: "Heritage hotels, boutique stays and experiences need creators whose followers travel. We arrange hosted stays with clear deliverables, so the hotel gets room tours, dining and experience videos it can use long after the visit.",
        link: { to: TALENT_SERVICE_PATH, label: "Travel influencer marketing" },
      },
      {
        title: "Jewellery and gemstone campaigns",
        text: "Try on Reels, styling videos and close up product content for jewellers and gem brands, with creators and models who can show detail and scale on a phone screen.",
        link: { to: TALENT_SERVICE_PATH, label: "Models and creators for jewellery" },
      },
      {
        title: "Block print, textile and handicraft content",
        text: "Process videos from the workshop, styling Reels and gifting ideas for block print, textile and handicraft labels that sell online. The craft becomes the story, and the product page is the next step.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Wedding season and festive campaigns",
        text: "Jaipur is one of India's best known wedding destinations, and Teej and Diwali bring their own shopping moments. We plan creator content around these dates for wedding wear, jewellery, venues and gifting brands.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "UGC videos for online sales",
        text: "Unboxings, reviews and talking head videos in Hindi or English for D2C craft and jewellery brands, made to run as Facebook and Instagram ads with usage rights agreed upfront.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
      },
      {
        title: "Stores built for buyers outside Jaipur",
        text: "When creators send traffic from across India, the store has to work for a first time buyer on a phone. Our team builds ecommerce stores and landing pages with tracking that shows which creator brought sales.",
        link: { to: "/services/website-development/", label: "Website development services" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE MATCH",
    title: "How we match creators to a Jaipur brand",
    intro:
      "Six checks we run before a creator is booked. They reflect a city whose buyers are often somewhere else.",
    items: [
      {
        title: "Follow the buyer, not the city",
        text: "A hotel needs followers who travel and can afford the stay. A craft label needs followers who buy online. We read audience location and interests against your actual customer before we shortlist.",
      },
      {
        title: "Hosted stays with deliverables",
        text: "A free stay is not a campaign. We agree the number of Reels, stories and photos, the dates and the usage rights before the creator checks in.",
      },
      {
        title: "Show the craft, then the product",
        text: "Process shots earn attention, but the video has to end on something people can buy. We brief the sequence so the craft leads into the product and the link.",
      },
      {
        title: "Plan around the seasons",
        text: "Tourist season, wedding months, Teej and Diwali each shift what people search and buy. We set content dates around them and book creators ahead of the busiest weeks.",
      },
      {
        title: "Choose the right language",
        text: "Hindi and Rajasthani touches suit local and regional audiences, while English often suits travel and premium buyers. The choice follows the customer.",
      },
      {
        title: "Written terms and clear disclosure",
        text: "Fees, deliverables, usage rights and timelines are agreed before filming, and paid or hosted partnerships are labelled under the ASCI influencer advertising guidelines.",
      },
    ],
  },
  areas: {
    title: "Jaipur areas we serve",
    intro: "We work with brands across Jaipur and nearby.",
    places: ["MI Road", "C Scheme", "Malviya Nagar", "Vaishali Nagar", "Mansarovar", "Walled City", "Johari Bazaar"],
    note: "There is no Calibre Associates office in Jaipur. Campaigns are run in hybrid mode by our Talent Manager, with creators filming at your hotel, workshop or showroom.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Influencer campaigns we have run for Indian brands",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, including travel creator experiences, festive gifting and product launches. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We plan creator campaigns for brands in cities across India. Each page explains what changes from one city to the next.",
  },
  proof: {
    title: "Stores we built for Indian brands",
    intro:
      "A creator campaign for a craft or jewellery brand ends on a product page. These are ecommerce stores we built for Indian brands in jewellery, textiles and fragrance, the kind of store a campaign can send traffic to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "gemennial" },
      { serviceSlug: "website-development", slug: "tulsi-online" },
      { serviceSlug: "website-development", slug: "scentira-india" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Jaipur and the wider Jaipur district" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Jaipur office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Jaipur",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "AdministrativeArea", name: "Rajasthan" },
      { type: "City", name: "Jaipur" },
    ],
    description:
      "Influencer marketing, travel and craft creators, UGC and talent management for Jaipur hotels, jewellers and textile brands, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Jaipur influencer campaign runs",
  processIntro: "Built around who buys, agreed in writing and run in hybrid mode.",
  process: [
    { title: "Brief call", description: "Book a free call and tell us what you sell, who buys it, where they live and the season you are planning for." },
    { title: "Buyer led shortlist", description: "We shortlist travel, fashion, wedding or craft creators whose audience matches your buyer, wherever that buyer is." },
    { title: "Written terms", description: "Fees, hosted stay details, deliverables, disclosure, usage rights and timelines are agreed with every creator." },
    { title: "Visit, shoot and approvals", description: "Creators film at your hotel, workshop or showroom, and drafts are reviewed through our Talent Manager." },
    { title: "Publish, boost and review", description: "Content goes live, the best videos run as ads to the right audience, and we review bookings and sales by creator." },
  ],
  faqs: [
    {
      question: "Can influencers help a Jaipur hotel get more bookings?",
      answer:
        "They can, if the creator's followers actually travel and can afford the stay. We look at audience location, interests and engagement before arranging a hosted stay, agree the deliverables and usage rights in writing, and make sure the content points to a clear way to book.",
    },
    {
      question: "Do you work with jewellery and gemstone brands?",
      answer:
        "Yes. Jewellery content needs close ups, good light and a model or creator who can show scale and styling. We shortlist talent for that, brief the shots, and agree whether the content can run as paid ads. Our team has also built an ecommerce store for an Indian jewellery brand, shown in our case studies.",
    },
    {
      question: "Do you have an office in Jaipur?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and we have no office in Jaipur. Campaigns are run in hybrid mode by our Talent Manager, Manasvi Pathak, through calls and shared updates, while creators film where your brand is, at your hotel, workshop or showroom.",
    },
    {
      question: "Our customers are outside Jaipur. Should we still use Jaipur creators?",
      answer:
        "Not always. If your buyers are in Delhi, Mumbai or across India, a creator with followers there may sell more than a well known local face. We choose creators by where your customers are, and Jaipur becomes the setting rather than the audience.",
    },
    {
      question: "Can you plan campaigns for wedding season, Teej and Diwali?",
      answer:
        "Yes. We set content dates around wedding months and festivals, then book creators early, since good talent fills up before the busiest weeks. Wedding wear, jewellery, venues and gifting brands usually gain the most from this planning.",
    },
    {
      question: "How much does influencer marketing cost in Jaipur?",
      answer:
        "It depends on the number of creators, their audience size, hosted stay costs, the formats you need and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "What influencer work has Calibre Associates done?",
      answer:
        "Our Talent Manager has led campaigns for brands including Plum, The Singleton, Carlton London, Nykaa, Togetha Club and Boldfit, and we have partnered with more than 100 brands. Some campaigns were run directly with the brand and some alongside agency partners. We do not claim any of these as Jaipur clients.",
    },
    {
      question: "How do I start an influencer campaign in Jaipur?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the customer and the date you need content by, and we will send a talent plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Ready to Put Your Jaipur Brand in Front of the Right Buyers?",
  ctaDescription:
    "Book a free consultation and get a creator plan for your hotel, jewellery or craft brand, with fees, deliverables and usage set out before anything is booked.",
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
      title: "Influencer marketing in Indore",
      text: "Hindi creator campaigns for food, retail and education brands in Indore.",
      link: { to: INDORE_PATH, label: "Indore influencer marketing" },
    },
    {
      title: "Influencer marketing in Kolkata",
      text: "Bengali and English creator campaigns planned around Durga Puja.",
      link: { to: KOLKATA_PATH, label: "Kolkata influencer marketing" },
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
