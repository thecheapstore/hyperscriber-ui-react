import type { LocationPage } from "../../landingTypes";
import { AHMEDABAD_PATH, DELHI_NCR_PATH, INDIA_PATH, MUMBAI_PATH } from "../../landingPaths";

// Ahmedabad influencer marketing page. Angle: family businesses in textiles, jewellery and D2C taking
// their products online, with Gujarati creators and campaigns built around Navratri, Uttarayan,
// Diwali and the wedding season. Campaign facts come only from src/data/influencerCampaigns.ts.
// No Ahmedabad office, no Ahmedabad clients. Campaigns are run in hybrid mode by our Talent Manager.
// Visible copy carries no hyphens or dashes.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";

export const ahmedabadPage: LocationPage = {
  slug: "ahmedabad-india",
  path: AHMEDABAD_PATH,
  title: "Influencer Marketing Agency in Ahmedabad | Calibre Associates",
  navLabel: "Ahmedabad, India",
  summary:
    "Influencer marketing for textile, jewellery, D2C and family businesses in Ahmedabad, with Gujarati creators and festive campaigns, run in hybrid mode.",
  metaDescription:
    "Influencer marketing agency for Ahmedabad brands: Gujarati creators, Navratri and wedding season campaigns, jewellery and textile content. Book a free call.",
  h1: "Influencer Marketing Agency in Ahmedabad and Gandhinagar",
  eyebrow: "AHMEDABAD, GUJARAT",
  answer:
    "An influencer marketing agency in Ahmedabad helps established family businesses and new D2C labels reach buyers through creators they already trust, in the language and the season that matter to them. Calibre Associates does this for textile, fashion, jewellery, food and home brands across Ahmedabad and Gandhinagar. We find Gujarati, Hindi and English creators whose followers match your customer, agree fees, deliverables and usage rights in writing, plan content around Navratri, Uttarayan, Diwali and the wedding season, and manage every shoot and approval. Campaigns are led by Manasvi Pathak, our Co Founder and Talent Manager, and run in hybrid mode. Our festive work includes Diwali and Bhai Dooj perfume campaigns for Carlton London.",
  about: {
    title: "Taking a trusted family business to new buyers online",
    paragraphs: [
      "Ahmedabad has a long trading history in textiles and many family run businesses in fabrics, sarees, jewellery, snacks and home goods. Many have loyal customers who know the shop and the family. The challenge online is earning that same trust from people who have never walked in, and creators who already have their audience's trust are one of the most direct ways to do it.",
      "Every campaign is led by Manasvi Pathak, our Co Founder and Talent Manager, and run in hybrid mode. Her work under Calibre Associates includes festive campaigns for the Carlton London perfume range across Diwali and Bhai Dooj, creator coverage of Nykaa sale campaigns, and creators with more than 100,000 followers each for a premium event for The Singleton. Some campaigns were run directly with brands and some alongside agency partners.",
      "We do not have an office in Ahmedabad. Our head office is in Lucknow and it is our only office. Creators film at your showroom, workshop or a location that suits the product, and the wider team can build the online store and run the ads that carry the campaign further.",
    ],
    links: [
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/services/website-development/", label: "Ecommerce website development" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "What we do for Ahmedabad brands",
    intro:
      "Ahmedabad brands often sell high consideration products where trust and timing decide the sale. These services are shaped around that.",
    items: [
      {
        title: "Navratri and festive season campaigns",
        text: "Chaniya choli, jewellery and gifting sell in a short window. We book creators and approve scripts weeks ahead, so styling videos and gift guides go live as Navratri, Diwali and Uttarayan shopping begins.",
        link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
      },
      {
        title: "Jewellery and wedding season content",
        text: "Bridal and occasion jewellery needs close up, well lit content and creators whose followers are planning weddings. We brief for detail, styling and trust, not only reach.",
        link: { to: TALENT_SERVICE_PATH, label: "Jewellery influencer marketing" },
      },
      {
        title: "Textile and fashion brand content",
        text: "Fabric drape, colour and fit are hard to judge on a product photo. Creators wearing and styling the pieces show buyers what the catalogue cannot, for sarees, ethnic wear and fabric brands alike.",
        link: { to: TALENT_SERVICE_PATH, label: "Fashion influencer marketing" },
      },
      {
        title: "Gujarati creator campaigns",
        text: "For customers who think and shop in Gujarati, we shortlist Gujarati creators and food, lifestyle and family content makers, so the recommendation sounds like it came from someone they know.",
        link: { to: TALENT_SERVICE_PATH, label: "Regional language creators" },
      },
      {
        title: "Models for catalogue and campaign shoots",
        text: "Models and brand ambassadors for lookbooks, catalogue shoots and festive campaigns, shortlisted for fit and coordinated from casting to final approval.",
        link: { to: TALENT_SERVICE_PATH, label: "Model casting for brands" },
      },
      {
        title: "Online stores for businesses going direct",
        text: "Many family businesses start selling online alongside the shop. We build the ecommerce store a campaign sends people to, with tracking, so you can see which creators brought orders.",
        link: { to: "/services/website-development/", label: "Website development services" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE TIME IT",
    title: "How we plan an Ahmedabad campaign around the calendar",
    intro:
      "In Ahmedabad the festival and wedding calendar shapes when people buy. These six steps keep a campaign in step with it.",
    items: [
      {
        title: "Work back from the festival",
        text: "Navratri, Uttarayan, Diwali and the wedding season each have their own buying window. We set the go live date first, then work back to the booking, scripting and shoot dates.",
      },
      {
        title: "Show the product up close",
        text: "Jewellery, fabric and handwork are bought on detail. Briefs ask for close ups, natural light and real wear, so the craft that justifies the price is visible on a phone screen.",
      },
      {
        title: "Choose the language per customer",
        text: "Gujarati for local family buyers, Hindi or English for customers in other cities. We decide the language from who you are selling to and brief creators who speak it naturally.",
      },
      {
        title: "Respect the family brand",
        text: "A business built over years has a voice and values. We agree what the brand will and will not say before the first brief, and creators work inside that.",
      },
      {
        title: "Rights for festive reuse",
        text: "Festive content often gets reused the next season. How long you may use each video, where, and whether it can run as a paid ad are agreed in writing before the shoot.",
      },
      {
        title: "Clear ASCI disclosure",
        text: "Paid and gifted partnerships are labelled under the ASCI influencer advertising guidelines, written into the brief so the post never needs editing after it is live.",
      },
    ],
  },
  areas: {
    title: "Ahmedabad areas we serve",
    intro: "We work with brands across Ahmedabad and Gandhinagar.",
    places: [
      "SG Highway",
      "Prahlad Nagar",
      "Satellite",
      "Bodakdev",
      "Vastrapur",
      "Navrangpura",
      "CG Road",
      "Maninagar",
      "Chandkheda",
      "Gandhinagar",
    ],
    note: "There is no Calibre Associates office in Ahmedabad. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Festive, sale and event campaigns we have run",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, including festive gifting, sale windows and premium events. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "We run creator campaigns for brands across India. Each city page covers the languages, festivals and creator formats that matter there.",
  },
  proof: {
    title: "Online stores we built for Indian brands",
    intro:
      "When a family business takes its products online, the store has to carry the same trust as the shop. These are stores we built for Indian brands in jewellery, fashion and specialty coffee, each a page a campaign can send buyers to. Every card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "gemennial" },
      { serviceSlug: "website-development", slug: "tulsi-online" },
      { serviceSlug: "website-development", slug: "hatti-kaapi" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Ahmedabad and Gandhinagar" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Ahmedabad office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Ahmedabad",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Ahmedabad" },
      { type: "City", name: "Gandhinagar" },
      { type: "AdministrativeArea", name: "Ahmedabad district" },
      { type: "AdministrativeArea", name: "Gujarat" },
    ],
    description:
      "Influencer marketing for textile, jewellery, D2C and family businesses in Ahmedabad, with Gujarati creators and festive campaigns, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How an Ahmedabad creator campaign runs",
  processIntro: "Planned backwards from the date your customers start buying.",
  process: [
    { title: "Free call", description: "Tell us the product, the festival or season you are selling into, the customer and the budget." },
    { title: "Calendar and creator plan", description: "We set the go live date, then propose creators by language, audience and fit with your brand." },
    { title: "Terms in writing", description: "Fees, deliverables, disclosure, usage rights for festive reuse and timelines are agreed with every creator." },
    { title: "Shoots and approvals", description: "Product handover, styling, shoots and drafts run through our Talent Manager, so the brand voice holds." },
    { title: "Go live and review", description: "Content goes live in the buying window, the best videos run as ads, and we review which creators brought orders." },
  ],
  faqs: [
    {
      question: "Can influencer marketing work for a traditional family business in Ahmedabad?",
      answer:
        "Yes, if the creators fit the brand and the customer. A creator showing your fabric, jewellery or snacks to followers who trust them can bring buyers who would never have found the shop. We agree the brand's voice first, so the content still sounds like your business.",
    },
    {
      question: "Do you have an office in Ahmedabad?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and it is our only office. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is, at your showroom, workshop or a location that suits the product.",
    },
    {
      question: "When should we start planning a Navratri influencer campaign?",
      answer:
        "Several weeks before Navratri begins. Good creators get booked early for the festive season, and styling content needs time for product handover, shoots and approvals. We plan backwards from the date you want posts live.",
    },
    {
      question: "Do you work with Gujarati creators?",
      answer:
        "Yes. We shortlist Gujarati, Hindi and English creators depending on who you are selling to, and choose people who speak the language naturally, so the recommendation sounds like it came from someone the viewer knows.",
    },
    {
      question: "Can you run influencer campaigns for jewellery brands?",
      answer:
        "Yes. Jewellery content needs close ups, good light and creators whose followers are shopping for occasions and weddings. We brief for detail and trust, and agree usage rights in writing so the content can be reused in later seasons.",
    },
    {
      question: "Have you run festive influencer campaigns before?",
      answer:
        "Yes. Under Calibre Associates we ran influencer campaigns for the Carlton London perfume range across Diwali and Bhai Dooj, and coordinated creator coverage of Nykaa sale campaigns during the sale window.",
    },
    {
      question: "How much does influencer marketing cost in Ahmedabad?",
      answer:
        "It depends on the number of creators, their audience size, the formats and whether you want paid ad usage. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "How do I start an influencer campaign in Ahmedabad?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the season and the customer, and we will send a creator plan and a clear quote before anything is booked.",
    },
  ],
  ctaHeadline: "Planning a Festive Campaign in Ahmedabad?",
  ctaDescription:
    "Book a free call and get a creator plan timed to Navratri, Diwali or the wedding season, with every fee and usage term set out before anything is booked.",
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
      title: "Influencer marketing in Delhi NCR",
      text: "Creator campaigns for brands in Delhi, Noida and Gurugram.",
      link: { to: DELHI_NCR_PATH, label: "Delhi NCR influencer marketing" },
    },
    {
      title: "Paid ads with creator content",
      text: "Meta and Google Ads that carry your best festive creator videos further.",
      link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
    },
    {
      title: "Website and SEO case studies",
      text: "Every project we have documented, grouped by service.",
      link: { to: "/portfolio/", label: "See the case studies" },
    },
  ],
};
