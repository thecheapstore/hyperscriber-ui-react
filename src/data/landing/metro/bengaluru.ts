import type { LocationPage } from "../../landingTypes";
import { BENGALURU_PATH, CHENNAI_PATH, HYDERABAD_PATH, INDIA_PATH } from "../../landingPaths";

// Bengaluru influencer marketing page. Angle: creator content as testable creative for startups,
// consumer apps and D2C brands, in English, Kannada or both.
// No Bengaluru office, so the business block carries no address. Campaign facts come only from
// src/data/influencerCampaigns.ts, rendered by the influencerWork block. Never claim a local client.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";
const MANASVI_PATH = "/our-team/manasvi-pathak/";

export const bengaluruPage: LocationPage = {
  slug: "bengaluru-india",
  path: BENGALURU_PATH,
  title: "Influencer Marketing Agency in Bengaluru | Calibre Associates",
  navLabel: "Bengaluru, India",
  summary:
    "Influencer marketing, UGC creators and talent management for Bengaluru startups, apps and D2C brands, in English, Kannada or both, run in hybrid mode.",
  metaDescription:
    "Influencer marketing agency for Bengaluru startups, apps and D2C brands: English and Kannada creators, UGC ads and talent management. Book a free call today.",
  h1: "Influencer Marketing Agency in Bengaluru",
  eyebrow: "BENGALURU, KARNATAKA",
  answer:
    "An influencer marketing agency in Bengaluru finds creators whose followers match your customer, agrees fees and usage rights, and manages the content until it is live and earning its keep. Calibre Associates does that for startups, consumer apps and D2C brands across Bengaluru (Bangalore), with creators who speak to English audiences, Kannada audiences or both. We treat creator videos as creative to be tested: shortlisted on audience fit, briefed around one measurable goal, and cleared for paid use so the best ones can run as ads. Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager, who has led campaigns for brands such as Plum, Nykaa and The Singleton. We have no Bengaluru office; creators film where your product, store or cafe is.",
  about: {
    title: "Creator content that a Bengaluru growth team can measure",
    paragraphs: [
      "Bengaluru brands tend to judge marketing the way they judge product: by what it moves. A startup wants installs or first orders, a D2C brand wants a better cost per purchase, and a cafe or microbrewery wants a fuller Friday. Influencer marketing earns its place in that kind of team only when each creator video can be tied to a goal and compared with the rest.",
      "So we plan campaigns as a set of tests rather than one big post. Several creators, several hooks, one clear brief, and usage rights agreed upfront so the strongest videos can move into your ad account without a second negotiation. Language is part of the test too: some products land best in English, some in Kannada, and many need both.",
      "Every campaign is run in hybrid mode by Manasvi Pathak, our Co Founder and Talent Manager. Our wider team builds the landing pages and stores that campaign traffic arrives on and runs the paid ads, so the creator, the ad and the page are planned together instead of by three separate vendors.",
    ],
    links: [
      { to: MANASVI_PATH, label: "Meet Manasvi Pathak, Co Founder and Talent Manager" },
      { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      { to: "/contact/", label: "Contact Calibre Associates" },
    ],
  },
  services: {
    title: "Influencer marketing services for Bengaluru brands",
    intro:
      "What a Bengaluru brand needs from creators depends on what it sells and how it grows. These are the campaign types we plan most often for startups, apps, D2C brands and venues.",
    items: [
      {
        title: "UGC ads for D2C brands",
        text: "Batches of short UGC videos (unboxings, first use reactions, daily routines) made to run as Meta ads, with enough hooks and angles to find a winner instead of betting on one video.",
        link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
      },
      {
        title: "Creator campaigns for consumer apps",
        text: "Creators who show the app being used in a real moment, with screen recordings briefed step by step so the product is shown accurately and the call to action is the same in every video.",
        link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing for apps" },
      },
      {
        title: "Kannada and English creator campaigns",
        text: "Shortlists that mix creators who make content in Kannada, in English or in both, so a brand can reach the city's local audience and its newer residents with the right voice for each.",
        link: { to: TALENT_SERVICE_PATH, label: "Regional language creators" },
      },
      {
        title: "Launch campaigns for startups",
        text: "A coordinated burst of creator content around a launch date or a funding announcement, planned with the product team so features, offers and links are correct on day one.",
        link: { to: TALENT_SERVICE_PATH, label: "Product launch campaigns" },
      },
      {
        title: "Visit content for cafes, microbreweries and stores",
        text: "Food, nightlife and lifestyle creators who visit and film the place, briefed on the dishes, the offer and the timing, with a focus on followers who can actually come in.",
        link: { to: "/services/video-editing/", label: "Video editing for Reels" },
      },
      {
        title: "Models, actors and founder support",
        text: "Models, actors and brand ambassadors for ad films and product shoots, plus help for founders who want to appear in their own content without it looking staged.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management for brands" },
      },
    ],
  },
  method: {
    eyebrow: "HOW WE TEST",
    title: "How we make creator content testable for a Bengaluru brand",
    intro:
      "Six decisions we settle before a creator films, so the results can be compared and the best content can keep working after the post goes live.",
    items: [
      {
        title: "One goal per campaign",
        text: "Installs, first orders, sign ups or visits. We pick one, agree how it will be tracked, and write every brief around it, so creators are judged on the same thing.",
      },
      {
        title: "Several hooks, not one script",
        text: "Each creator opens with a different angle on the same product: the problem, the price, the result, the surprise. The first seconds decide whether a video gets watched, so that is what we vary.",
      },
      {
        title: "Language chosen per audience",
        text: "Kannada, English or a mix, decided by who the product is for and where they live in the city, not by habit. Creators speak in their own words so the language sounds natural.",
      },
      {
        title: "Paid usage agreed upfront",
        text: "Whether a video can run as an ad, from whose handle, on which platforms and for how long is written into the agreement before the shoot, along with fees and deliverables.",
      },
      {
        title: "Accurate product walkthroughs",
        text: "For apps and tech products, we share the exact screens, steps and claims the creator may show, so nothing in the video promises a feature the product does not have.",
      },
      {
        title: "Disclosure in every brief",
        text: "Paid and gifted partnerships are labelled under the ASCI influencer advertising guidelines. It is written into the brief, so it never becomes an argument after the post is up.",
      },
    ],
  },
  areas: {
    title: "Bengaluru areas we serve",
    intro: "We work with brands across Bengaluru, from the startup corridors to the older neighbourhoods.",
    places: [
      "Indiranagar",
      "Koramangala",
      "HSR Layout",
      "Whitefield",
      "Jayanagar",
      "JP Nagar",
      "Malleshwaram",
      "Electronic City",
    ],
    note: "There is no Calibre Associates office in Bengaluru. Campaigns are run in hybrid mode by our Talent Manager, and creators film wherever your product, store or cafe is.",
  },
  influencerWork: {
    eyebrow: "SELECTED WORK",
    title: "Influencer campaigns we have run for Indian brands",
    intro:
      "Selected campaigns run under Calibre Associates and led by our Talent Manager, from a skincare launch whose creator content reached more than 1 crore people to more than 1,000 creators onboarded in one activation. Some were run directly with the brand and some alongside agency partners.",
  },
  cityLinks: {
    title: "Influencer marketing in other Indian cities",
    intro:
      "Selling beyond Bengaluru? We plan creator campaigns for brands in other Indian cities too, each run in hybrid mode by our Talent Manager.",
  },
  proof: {
    title: "Stores we built for Indian D2C brands",
    intro:
      "Creator traffic needs a page that can sell. These are ecommerce stores we built for Indian brands in mattresses, fragrance and jewellery, the kind of store a Bengaluru campaign can send people to. Each card opens the full case study.",
    refs: [
      { serviceSlug: "website-development", slug: "flo-mattress" },
      { serviceSlug: "website-development", slug: "scentira-india" },
      { serviceSlug: "website-development", slug: "gemennial" },
    ],
  },
  quickFacts: [
    { label: "Covers", value: "Bengaluru (Bangalore) and the wider city" },
    { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
    { label: "How we work", value: "Hybrid" },
    { label: "Office", value: "No Bengaluru office" },
    { label: "India phone", value: "+91 9792848868" },
    { label: "Email", value: "info@calibreassociates.com" },
  ],
  business: {
    name: "Calibre Associates, serving Bengaluru",
    telephone: "+91 9792848868",
    email: "info@calibreassociates.com",
    areaServed: [
      { type: "City", name: "Bengaluru" },
      { type: "AdministrativeArea", name: "Karnataka" },
    ],
    description:
      "Influencer marketing, UGC creators and talent management for startups, consumer apps and D2C brands in Bengaluru, run in hybrid mode by our Co Founder and Talent Manager.",
  },
  processTitle: "How a Bengaluru influencer campaign runs",
  processIntro: "Built like a test: a goal, several variations, a clear read on what worked.",
  process: [
    { title: "Goal and tracking call", description: "Book a free call and tell us the product, the customer, the budget and the one result the campaign should move." },
    { title: "Shortlist and language plan", description: "We shortlist creators by audience fit and decide which videos should be in Kannada, English or both." },
    { title: "Terms and paid usage", description: "Fees, deliverables, disclosure, ad usage and timelines are agreed in writing with every creator before filming." },
    { title: "Briefs, shoots and approvals", description: "Each creator gets a brief with a different hook. Drafts come back through our Talent Manager for one round of feedback." },
    { title: "Launch, compare and scale", description: "Posts go live, the strongest videos move into your ad account, and we compare creators on the goal agreed at the start." },
  ],
  faqs: [
    {
      question: "What does an influencer marketing agency in Bengaluru do for a startup?",
      answer:
        "It turns creators into a source of tested content. We find creators whose audience matches your user, brief them around one goal such as installs or first orders, agree paid usage so the best videos can run as ads, and compare results across creators. Our wider team can also edit the videos, run the ads and build the landing page.",
    },
    {
      question: "Can you find Kannada speaking influencers in Bengaluru?",
      answer:
        "Yes. We shortlist creators who make content in Kannada, in English or in both, depending on who your product is for. Creators speak in their own words rather than reading a translated script, which keeps the language natural for the people watching.",
    },
    {
      question: "Should a Bengaluru brand run influencer content in Kannada or English?",
      answer:
        "It depends on the customer. A product aimed at the whole city often works best with a mix, a local service or festive offer can do better in Kannada, and some tech products are discussed mostly in English. We usually test both and keep what performs.",
    },
    {
      question: "Do you make UGC videos for D2C brands to use as ads?",
      answer:
        "Yes. UGC creators film unboxings, first use reactions, demos and reviews made to run as Meta ads. Usage rights for paid ads are agreed before the shoot, and our video team can cut the raw footage into Reels and ad variations.",
    },
    {
      question: "Can you run influencer campaigns for apps?",
      answer:
        "Yes. We brief creators with the exact screens, steps and claims they may show, so the app is presented accurately, and keep the call to action the same across every video so results can be compared.",
    },
    {
      question: "Do you have an office in Bengaluru?",
      answer:
        "No. Our head office is in Lucknow, Uttar Pradesh, and it is our only office. Campaigns are run in hybrid mode by our Talent Manager, and creators film where your brand is, whether that is your store, your cafe or your product at home.",
    },
    {
      question: "How much does influencer marketing cost in Bengaluru?",
      answer:
        "It depends on the number of creators, their audience size, the formats and whether you want paid ad usage as well as organic posts. We do not sell fixed packages. After a free call we send a clear quote, including talent fees and usage, before anything is booked.",
    },
    {
      question: "How do I start an influencer campaign in Bengaluru with Calibre Associates?",
      answer:
        "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the customer and the result you want to move, and we will send a creator plan and a quote before anything is booked.",
    },
  ],
  ctaHeadline: "Ready to Test Creator Content in Bengaluru?",
  ctaDescription:
    "Book a free call and get a creator plan for your Bengaluru brand, with the goal, the language mix, fees and paid usage set out before anything is booked.",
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
      title: "Influencer marketing in Hyderabad",
      text: "Telugu, Hindi and Urdu creator campaigns for Hyderabad brands.",
      link: { to: HYDERABAD_PATH, label: "Hyderabad influencer marketing" },
    },
    {
      title: "Influencer marketing in Chennai",
      text: "Tamil creator campaigns for festive, wedding and retail brands.",
      link: { to: CHENNAI_PATH, label: "Chennai influencer marketing" },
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
