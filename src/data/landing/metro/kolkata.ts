import type { LocationPage } from "../../landingTypes";
import { CHANDIGARH_PATH, DELHI_NCR_PATH, INDIA_PATH, KOLKATA_PATH } from "../../landingPaths";

// Kolkata influencer marketing page.
// Angle: Bengali language creators and the festive calendar (Durga Puja, Poila Baisakh), for food,
// sweets, sarees, handloom and jewellery brands. General local knowledge only.
// No Kolkata office, no Kolkata clients claimed. Campaigns are run in hybrid mode by the Talent Manager.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const kolkataPage: LocationPage = {
  slug: "kolkata-india",
  path: KOLKATA_PATH,
  title: "Influencer Marketing Agency in Kolkata | Calibre Associates",
  navLabel: "Kolkata, India",
  summary:
    "Bengali and English creator campaigns, UGC and talent management for Kolkata brands, planned around Durga Puja and the city's festive shopping calendar.",
  metaDescription:
    "Influencer marketing in Kolkata: Bengali creators, UGC videos and talent management for food, saree, jewellery and D2C brands, run in hybrid mode. Book a call.",
  h1: "Influencer Marketing Agency in Kolkata",
  eyebrow: "KOLKATA, WEST BENGAL",
  answer:
    "An influencer marketing agency in Kolkata finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. Calibre Associates does that for Kolkata brands with Bengali, English and Hindi speaking creators, choosing the language and format your buyers actually watch. We plan campaigns around the moments Kolkata shops hardest, above all Durga Puja and Poila Baisakh, and book creators early enough to beat the festive rush. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led creator work for brands such as Plum, Nykaa, The Singleton and Carlton London. The same team edits the videos, runs them as ads and builds the store they send people to.",
  about: {
    title: "Creator campaigns that speak to Kolkata in its own language",
    paragraphs: [
      "Kolkata audiences are loyal to their own culture. Food, sweets, sarees, jewellery, Bengali cinema and books all have creators with devoted followings, and a recommendation in Bengali from someone people already trust often does more than a polished national advert. The work is choosing those creators carefully and briefing them so the brand fits their voice rather than replacing it.",
      "Timing matters as much as choice. Durga Puja is the biggest shopping and content season of the year in the city, Poila Baisakh brings its own buying moment, and wedding months keep sarees and jewellery in demand. Good creators are booked well before each of these, so we plan the calendar first and the shortlist second.",
      "Calibre Associates does not have an office in Kolkata. Our head office is in Lucknow, and every influencer campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, while creators film at your store, kitchen or studio. Our wider team builds the websites, runs the ads and edits the videos, so the campaign and the page it sends people to are planned together.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: INDIA_PATH, label: "Influencer marketing across India" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Kolkata brands",
    intro:
      "What a Kolkata brand needs from creators depends on what it sells and when. These are the campaign types we plan most often for the city, and the support around them.",
    items: [
      {
        title: "Bengali language influencer campaigns",
        text: "Creators who speak to their followers in Bengali, chosen for how their audience responds rather than how large it is. We write briefs that leave room for the creator's own phrasing, so the post sounds like them and not like a translated script.",
        link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing in India" },
      },
      {
        title: "Durga Puja and festive campaigns",
        text: "Puja collections, pandal hopping content, festive offers and gifting ideas, booked and briefed weeks ahead so your creators are not already committed elsewhere when the season starts. Poila Baisakh and wedding season campaigns follow the same plan.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "Food, sweets and restaurant visit videos",
        text: "Kolkata has a large community of food creators. For sweet shops, bakeries, cafes and restaurants, we arrange visit videos and tasting Reels with creators whose followers live close enough to come in.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Saree, handloom and jewellery styling content",
        text: "Draping videos, styling Reels and try on content for saree, handloom and jewellery labels, with models and creators who know how to show fabric, weave and detail on camera.",
        link: { to: TALENT_SERVICE_PATH, label: "Models and creators for fashion" },
      },
      {
        title: "UGC videos for D2C ads",
        text: "Unboxings, reviews and talking head videos in Bengali, Hindi or English, made to run as Facebook and Instagram ads. Usage rights for paid ads are agreed before anyone films.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
      },
      {
        title: "Stores that can take festive traffic",
        text: "A Puja campaign can send a burst of visitors in a few days. Our team builds and tunes the ecommerce stores and landing pages that traffic lands on, with tracking that shows which creator brought buyers.",
        link: { to: "/services/website-development/", label: "Website development services" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE PLAN",
    title: "How we plan a Kolkata influencer campaign",
    intro:
      "Six decisions we make before anyone films. They suit a city where language, food and festivals shape what people watch.",
    items: [
      {
        title: "Pick the language first",
        text: "Bengali, English or Hindi is a choice about who you want to reach, not a detail. A sweet shop in North Kolkata and a fashion label selling across India may need different creators for that reason alone.",
      },
      {
        title: "Work back from the Puja calendar",
        text: "We set the content dates around Durga Puja, Poila Baisakh and wedding months, then book creators early. Late bookings during Puja usually mean higher fees or second choice talent.",
      },
      {
        title: "Check where followers can shop",
        text: "For a restaurant in Park Street or a store in Gariahat, the share of followers who can actually visit matters. For an online label, reach across West Bengal and the rest of India matters more.",
      },
      {
        title: "Respect the creator's voice",
        text: "Kolkata audiences notice a scripted post quickly. We agree the key points and the call to action, then let the creator say it in their own words and style.",
      },
      {
        title: "Show the product properly",
        text: "Fabric, weave, colour and craftsmanship are hard to see on a phone. We brief lighting, close ups and draping or styling shots so the product is clear in the first few seconds.",
      },
      {
        title: "Terms and disclosure in writing",
        text: "Fees, deliverables, usage rights and timelines are agreed before the shoot, and paid partnerships are labelled under the ASCI influencer advertising guidelines.",
      },
    ],
  },
  areas: {
    title: "Kolkata areas we serve",
    intro: "We work with brands across Kolkata and the wider metropolitan area.",
    places: ["Park Street", "Salt Lake", "New Town", "Gariahat", "Ballygunge", "Howrah", "Esplanade"],
    note: "There is no Calibre Associates office in Kolkata. Campaigns are run in hybrid mode by our Talent Manager, with creators filming wherever your store or product is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Influencer campaigns we have run for Indian brands",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, from beauty launches to festive gifting. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We run creator campaigns for brands across India. Each city page covers the languages, seasons and formats that matter there.",
  },
  proof: {
    title: "Stores we built for Indian brands",
    intro:
      "Creator content needs a page that can sell. These are ecommerce stores we built for Indian brands in textiles, jewellery and coffee, the kind of destination a festive campaign can send traffic to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "tulsi-online" },
      { serviceSlug: "website-development", slug: "gemennial" },
      { serviceSlug: "website-development", slug: "hatti-kaapi" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Kolkata, Howrah, Salt Lake and New Town" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Kolkata office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Kolkata",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "AdministrativeArea", name: "West Bengal" },
      { type: "City", name: "Kolkata" },
      { type: "City", name: "Howrah" },
      { type: "City", name: "Bidhannagar" },
    ],
    description:
      "Influencer marketing, Bengali and English UGC creators and talent management for Kolkata brands, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Kolkata influencer campaign runs",
  processIntro: "Planned around the calendar, agreed in writing and run in hybrid mode.",
  process: [
    { title: "Brief and calendar", description: "Book a free call and tell us the product, the customer, the budget and the festival or launch date you are working towards." },
    { title: "Language and creator shortlist", description: "We decide the language mix, then shortlist Bengali, English or Hindi creators whose audience fits your customer." },
    { title: "Written terms", description: "Fees, deliverables, disclosure, usage rights and timelines are agreed with every creator before the shoot." },
    { title: "Shoots and approvals", description: "Product handover, filming at your store or studio, and draft reviews run through our Talent Manager." },
    { title: "Go live, boost and review", description: "Content goes live on schedule, the strongest videos run as ads, and we review which creators brought buyers." },
  ],
  faqs: [
    {
      question: "Do you work with Bengali speaking influencers?",
      answer:
        "Yes. For Kolkata campaigns we shortlist creators who post in Bengali, English or Hindi, depending on who your customer is. Many local brands get the best response from Bengali content, while labels selling across India often mix languages. We recommend a language mix after looking at your product and your buyers.",
    },
    {
      question: "When should we book influencers for Durga Puja?",
      answer:
        "As early as you can. Popular creators fill their Puja calendars well before the festival, and fees tend to rise as the season gets closer. We usually start planning a Puja campaign several weeks ahead, so shortlisting, terms and product delivery are finished before the rush.",
    },
    {
      question: "Do you have an office in Kolkata?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and we have no office in Kolkata. Campaigns are run in hybrid mode by our Talent Manager, Manasvi Pathak, through calls and shared updates, while creators film where your brand is, at your store, restaurant or studio.",
    },
    {
      question: "Can you run campaigns for sweet shops and restaurants in Kolkata?",
      answer:
        "Yes. Food is one of the strongest creator categories in the city. For a sweet shop, bakery, cafe or restaurant we look for food creators whose followers live nearby, arrange a visit or tasting video, and agree whether the content can also run as a local ad.",
    },
    {
      question: "How much does influencer marketing cost in Kolkata?",
      answer:
        "It depends on the number of creators, their audience size, the formats you need, the season and whether you want paid ad usage as well as organic posts. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "Can you find models for saree and jewellery shoots?",
      answer:
        "Yes. Our talent management covers models, actors and brand ambassadors as well as influencers. For saree, handloom and jewellery labels we shortlist talent for fit, handle outreach and terms, and coordinate the shoot and approvals until the content is final.",
    },
    {
      question: "Which brands has Calibre Associates run influencer campaigns for?",
      answer:
        "Our Talent Manager has led campaigns for brands including Plum, O'Shea Herbals, The Singleton, Carlton London, Nykaa, Ruby's Organics and Boldfit, and we have partnered with more than 100 brands. Some campaigns were run directly with the brand and some alongside agency partners. We do not claim any of these brands as Kolkata clients.",
    },
    {
      question: "How do I start an influencer campaign in Kolkata?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the customer and the date you need content by, and we will send a talent plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Planning a Kolkata Campaign for the Next Festive Season?",
  ctaDescription:
    "Book a free consultation and get a creator plan for Kolkata, with language, timing, fees and usage set out before anything is booked.",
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
      title: "Influencer marketing in Chandigarh Tricity",
      text: "Punjabi and Hindi creator campaigns for Chandigarh, Mohali and Panchkula.",
      link: { to: CHANDIGARH_PATH, label: "Chandigarh influencer marketing" },
    },
    {
      title: "Video editing for Reels and ads",
      text: "Creator footage cut into Reels, Shorts and ad variations.",
      link: { to: "/services/video-editing/", label: "Video editing services" },
    },
    {
      title: "Website and SEO case studies",
      text: "Every project we have documented, grouped by service.",
      link: { to: "/portfolio/", label: "See the case studies" },
    },
  ],
};
