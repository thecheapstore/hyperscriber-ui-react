import type { LocationPage } from "../landingTypes";
import { AGRA_PATH, DELHI_NCR_PATH, INDIA_PATH, LUCKNOW_PATH } from "../landingPaths";

// India location hubs: the national page plus Agra and Delhi NCR.
// Influencer marketing and talent management are India only services, led by Manasvi Pathak in Agra.
// The talent work below is Manasvi's own on camera work as talent, never presented as Calibre Associates client work.
// There is no office in Agra or Delhi NCR, so those two business blocks carry no address.

const TALENT_SERVICE_PATH = "/services/talent-management-influencer-marketing/";
const MANASVI_PATH = "/our-team/manasvi-pathak/";

export const indiaLocations: LocationPage[] = [
  {
    slug: "india",
    path: INDIA_PATH,
    title: "Digital and Influencer Marketing in India | Calibre Associates",
    navLabel: "India",
    summary:
      "Influencer marketing, UGC creators and talent management for brands across India, backed by websites, SEO, paid ads and AI automation from one team.",
    metaDescription:
      "Digital marketing and influencer marketing in India: creator and UGC campaigns, websites, SEO, ads and AI automation for Indian brands. Book a free call.",
    h1: "Digital Marketing and Influencer Marketing Agency in India",
    eyebrow: "INFLUENCER AND DIGITAL MARKETING, INDIA",
    answer:
      "Calibre Associates is an influencer marketing and digital marketing agency in India, with its head office in Lucknow, Uttar Pradesh. We match brands with influencers, UGC creators, models and actors chosen for audience fit rather than follower count, then run the campaign from brief and written terms to shoot, approvals and delivery. That work is led from Agra by Manasvi Pathak, our Co Founder and Talent Manager, who has spent more than five years in front of the camera herself. The same team builds the websites and ecommerce stores campaign traffic lands on, and runs SEO, paid ads, social media and AI automation, so a brand anywhere in India can hand the whole system to one agency instead of four.",
    about: {
      title: "One agency for the creators and the systems behind them",
      paragraphs: [
        "Calibre Associates was founded in December 2025 in Lucknow, Uttar Pradesh, by Abhijeet Jain, as an end to end digital growth and technology agency. Since January 2026, Manasvi Pathak has led our talent management and influencer marketing work as Co Founder and Talent Manager, from her base in Agra.",
        "Influencer campaigns usually fail in the gaps between people. A creator is picked for follower count instead of audience fit, the brief reads like a TV script, nobody agrees how long the brand may use the video, and the product page cannot convert the traffic when it finally arrives. We close those gaps by planning the talent side and the digital side together.",
        "Influencer marketing and talent management are India only services. Websites, ecommerce, SEO, paid ads, social media, brand identity and AI automation are available to Indian businesses and to our clients in the USA.",
      ],
      links: [
        { to: MANASVI_PATH, label: "Meet Manasvi Pathak, Co Founder and Talent Manager" },
        { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing in India" },
        { to: "/portfolio/", label: "See our case studies" },
      ],
    },
    services: {
      title: "Influencer marketing first, with the digital work it depends on",
      intro:
        "Hire us for a single creator campaign or for everything around it. Each card points to the service behind it.",
      items: [
        {
          title: "Influencer marketing agency in India",
          text: "Creators chosen for audience fit and engagement, not follower count alone, in any niche from fashion and jewellery to food, hospitality, real estate and education. Paid partnerships are disclosed under the ASCI influencer advertising guidelines.",
          link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing agency in India" },
        },
        {
          title: "UGC creator agency in India",
          text: "UGC creators make videos for your brand to post or run as ads, and are paid for the content rather than their reach. We source and brief them, agree usage rights before the shoot, and our video team cuts the footage into Reels and ad variations.",
          link: { to: "/services/video-editing/", label: "Video editing for Reels and ads" },
        },
        {
          title: "Talent management agency in India",
          text: "Models, actors and brand ambassadors for ad films, shoots and long running campaigns, cast and coordinated by our Talent Manager from first outreach to final approval.",
          link: { to: MANASVI_PATH, label: "Our Talent Manager" },
        },
        {
          title: "Websites, ecommerce and SEO",
          text: "Mobile first websites and ecommerce stores for Indian brands in mattresses, designer apparel, fragrance, specialty coffee and jewellery, built with an SEO ready structure so campaign visitors and search visitors both have a reason to buy.",
          link: { to: "/services/website-development/", label: "Website development services" },
        },
        {
          title: "Paid ads and social media",
          text: "Meta and Google Ads, content calendars and social media management, with the strongest creator videos reused as ad creative instead of disappearing after one post.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
        },
        {
          title: "AI automation and CRM",
          text: "Lead capture, CRM pipelines, automatic follow up, reminders and an AI receptionist, so enquiries from a campaign or an ad do not go cold in someone's inbox.",
          link: { to: "/services/ai-automation-solutions/", label: "AI automation services" },
        },
      ],
    },
    areas: {
      title: "Where in India we work",
      intro:
        "We work with brands across India from our Lucknow head office, with our Talent Manager in Agra. These are some of the places we serve.",
      places: ["Delhi NCR", "Mumbai", "Bengaluru", "Lucknow", "Agra", "Pune", "Hyderabad", "Uttar Pradesh"],
      note: "Lucknow is our only office. Everywhere else, including Agra, Delhi NCR, Mumbai and Bengaluru, is served remotely through calls, shared briefs and scheduled updates, with shoots arranged where the brand and the talent are.",
    },
    highlights: {
      eyebrow: "TALENT WORK",
      title: "On camera work by our Talent Manager",
      intro:
        "This is Manasvi Pathak's own work in front of the camera, done as talent for these brands. They are not Calibre Associates clients. It is the experience she brings to briefing and managing creators for yours.",
      items: [
        {
          title: "Festive campaign for A.P Jewellers",
          text: "A Diwali jewellery campaign for A.P Jewellers in Agra. Festive work runs to a fixed date, so the brief, styling and shoot day have to be right the first time.",
          link: { to: MANASVI_PATH, label: "Manasvi Pathak's campaign work" },
        },
        {
          title: "Hotel campaign for DoubleTree by Hilton Agra",
          text: "A Galentine and Valentine campaign for DoubleTree by Hilton Agra, the kind of seasonal hotel promotion where the talent has to sell an experience rather than a product.",
          link: { to: TALENT_SERVICE_PATH, label: "Influencer campaigns for hospitality brands" },
        },
        {
          title: "UGC testimonial for Togetha Club",
          text: "A UGC style testimonial for the travel community Togetha Club, filmed on her first solo trip to Manali. Testimonials like this work as an organic post and as ad creative.",
          link: { to: TALENT_SERVICE_PATH, label: "UGC creator content" },
        },
        {
          title: "Bridal and jewellery shoots",
          text: "A bridal fashion shoot for Kapda Mandir and a jewellery campaign for VJ Jewellers, both written up as case studies on her portfolio site.",
          link: { to: MANASVI_PATH, label: "Her portfolio and case studies" },
        },
        {
          title: "Ongoing brand content",
          text: "Brand content and on camera work for Priya Living in Gurugram, and on camera content for Woman Central in Agra, both running since October 2025.",
          link: { to: DELHI_NCR_PATH, label: "Influencer marketing in Delhi NCR" },
        },
        {
          title: "Runway at Taj Mahotsav",
          text: "A runway appearance at Taj Mahotsav in Agra, part of more than five years of runway, editorial, commercial and creator work.",
          link: { to: AGRA_PATH, label: "Influencer marketing in Agra" },
        },
      ],
    },
    proof: {
      title: "Websites we have built for Indian brands",
      intro:
        "Influencer traffic needs a store worth landing on. These are ecommerce and personal brand builds for Indian businesses and creators. Each card opens the full case study.",
      refs: [
        { serviceSlug: "website-development", slug: "flo-mattress" },
        { serviceSlug: "website-development", slug: "tulsi-online" },
        { serviceSlug: "website-development", slug: "scentira-india" },
        { serviceSlug: "website-development", slug: "hatti-kaapi" },
        { serviceSlug: "website-development", slug: "gemennial" },
        { serviceSlug: "website-development", slug: "manasvi-pathak" },
      ],
    },
    quickFacts: [
      { label: "Head office", value: "Lucknow, Uttar Pradesh, India" },
      { label: "Talent Manager", value: "Manasvi Pathak, based in Agra" },
      { label: "Influencer marketing", value: "India only, any niche" },
      { label: "India phone", value: "+91 9792848868" },
      { label: "Email", value: "info@calibreassociates.com" },
    ],
    business: {
      name: "Calibre Associates, India",
      telephone: "+91 9792848868",
      email: "info@calibreassociates.com",
      addressLocality: "Lucknow",
      addressRegion: "Uttar Pradesh",
      addressCountry: "IN",
      areaServed: [
        { type: "Country", name: "India" },
        { type: "AdministrativeArea", name: "Uttar Pradesh" },
        { type: "AdministrativeArea", name: "Delhi NCR" },
        { type: "City", name: "Lucknow" },
        { type: "City", name: "Agra" },
        { type: "City", name: "Mumbai" },
        { type: "City", name: "Bengaluru" },
      ],
      description:
        "Influencer marketing and digital marketing agency in India with its head office in Lucknow, Uttar Pradesh, offering influencer campaigns, UGC creators and talent management alongside website development, SEO, paid advertising, social media and AI automation.",
    },
    processTitle: "How an influencer campaign with us runs",
    processIntro: "One plan covers the talent and the digital work, so nothing falls between two agencies.",
    process: [
      { title: "Discovery call", description: "Book through our calendar, call or email, and tell us the product, the customer, the budget and the goal." },
      { title: "Talent and channel plan", description: "We decide whether the job needs influencers, UGC creators, a brand face, ads or a better landing page, and usually it is a mix." },
      { title: "Shortlist and terms", description: "You approve a shortlist chosen for audience fit, and we agree fees, deliverables, usage rights and timelines in writing." },
      { title: "Shoot and approvals", description: "Briefs, product handover, shoot days and drafts all run through one point of contact until the content is final." },
      { title: "Launch and learn", description: "Content goes live on creator profiles, your channels or as ads, and we review what worked to plan the next round." },
    ],
    faqs: [
      {
        question: "Which is the best influencer marketing agency in India?",
        answer:
          "The best agency for you is the one that picks creators for audience fit, agrees terms in writing and can show the work behind its claims. Calibre Associates runs influencer marketing, UGC and talent management for brands across India, led by a Talent Manager with more than five years in front of the camera, and the same team builds the website and ads the campaign depends on. Book a free call and judge us on the plan we give you.",
      },
      {
        question: "What does a talent management agency in India do?",
        answer:
          "It finds and manages the people in front of the camera. We shortlist influencers, UGC creators, models and actors, handle outreach, agree fees, deliverables, usage rights and timelines, coordinate shoots and approvals, and deliver content that is ready to post or run as ads.",
      },
      {
        question: "Is there a UGC content creator agency in India that also runs the ads?",
        answer:
          "Yes, that is how we work. We source and brief UGC creators, agree usage rights upfront so the videos can run as paid ads, edit them into Reels and ad variations, and our paid advertising team runs them on Facebook and Instagram. The creative and the ad account are planned by one team.",
      },
      {
        question: "How much does influencer marketing cost in India?",
        answer:
          "It depends on the number and size of creators, the content formats, and whether you want organic posts only or paid usage as well. We do not sell fixed packages. After a free consultation we send a clear quote, including talent fees and usage, before anything is booked.",
      },
      {
        question: "Do you only work with brands in Lucknow and Agra?",
        answer:
          "No. Our head office is in Lucknow and our Talent Manager is in Agra, but we work with brands anywhere in India, including Delhi NCR, Mumbai and Bengaluru, through calls and shared updates. Influencer marketing and talent management are India only, while websites, SEO, ads and automation also serve clients in the USA.",
      },
      {
        question: "Do influencers in India have to disclose paid partnerships?",
        answer:
          "Yes. The ASCI guidelines for influencer advertising require paid and gifted partnerships to be clearly disclosed. We write disclosure into every brief, so neither your brand nor the creator is caught out after the post goes live.",
      },
    ],
    ctaHeadline: "Ready to Put the Right Creators Behind Your Brand?",
    ctaDescription:
      "Book a free consultation and we will tell you which creators, content and channels fit your brand, and what it takes to run them well.",
    explore: [
      {
        title: "Influencer and digital marketing in Agra",
        text: "Where our Talent Manager is based and where much of her campaign work was shot.",
        link: { to: AGRA_PATH, label: "Agra influencer marketing" },
      },
      {
        title: "Influencer marketing agency in Delhi NCR",
        text: "Creator campaigns for brands in Delhi, Noida and Gurugram.",
        link: { to: DELHI_NCR_PATH, label: "Delhi NCR influencer marketing" },
      },
      {
        title: "Digital marketing agency in Lucknow",
        text: "Our head office and the team behind websites, SEO and automation.",
        link: { to: LUCKNOW_PATH, label: "Our Lucknow head office" },
      },
      {
        title: "Talent management and influencer marketing",
        text: "The full service: influencers, UGC creators, models and actors.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management service" },
      },
      {
        title: "Website and SEO case studies",
        text: "Every project we have documented, grouped by service.",
        link: { to: "/portfolio/", label: "See the case studies" },
      },
      {
        title: "Meet our Talent Manager",
        text: "Manasvi Pathak, Co Founder, actress, model and UGC creator in Agra.",
        link: { to: MANASVI_PATH, label: "Manasvi Pathak's profile" },
      },
    ],
  },
  {
    slug: "agra-india",
    path: AGRA_PATH,
    title: "Influencer and Digital Marketing in Agra | Calibre Associates",
    navLabel: "Agra, India",
    summary:
      "Influencer marketing, UGC talent and digital marketing for Agra brands, with our Co Founder and Talent Manager based in Agra.",
    metaDescription:
      "Calibre Associates offers influencer and digital marketing in Agra, led by our Agra based Talent Manager: creators, UGC, websites and local SEO. Book a call.",
    h1: "Influencer Marketing and Digital Marketing Agency in Agra",
    eyebrow: "AGRA, UTTAR PRADESH",
    answer:
      "If you want an influencer marketing or digital marketing agency in Agra, Calibre Associates is the agency whose Talent Manager lives and works here. Manasvi Pathak, our Co Founder and Talent Manager, is an Agra based actress, model and UGC creator with more than five years in front of the camera, and much of her campaign work has been shot in Agra, including a Galentine and Valentine campaign for DoubleTree by Hilton Agra and a Diwali campaign for A.P Jewellers. We find and manage creators and on camera talent for Agra brands, and our wider team builds websites, runs local SEO and Google Business Profile work, and manages paid ads. We have no Agra office: projects run remotely from our Lucknow head office, with Manasvi based in Agra.",
    about: {
      title: "Why Agra brands get a different conversation with us",
      paragraphs: [
        "Our Talent Manager, Manasvi Pathak, is based in Agra. She started taking modelling seriously here about five years ago, walked the runway at Taj Mahotsav, and has since worked in front of the camera for Agra names including DoubleTree by Hilton Agra, A.P Jewellers, Woman Central and Frankfinn Agra.",
        "That shows up in the brief. A jeweller planning a Diwali push, a hotel planning a Valentine's weekend or a boutique getting ready for wedding season needs talent that turns up prepared, a shoot plan that respects the date, and content that still works as an ad a month later. Manasvi has been the talent on shoots like these, and now she briefs and manages talent for brands.",
        "Calibre Associates has no office in Agra. Our head office is in Lucknow, where our founder Abhijeet Jain leads the website, SEO, ads and automation work, and Agra projects run remotely with Manasvi based in the city. You get someone who knows the local talent side and a full digital team, without hiring two agencies.",
      ],
      links: [
        { to: MANASVI_PATH, label: "Meet Manasvi Pathak, our Talent Manager in Agra" },
        { to: LUCKNOW_PATH, label: "Our Lucknow head office" },
        { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
      ],
    },
    services: {
      title: "What our digital marketing agency in Agra handles",
      intro:
        "Talent and creator work comes first in Agra, backed by the websites, search and ads that turn attention into enquiries.",
      items: [
        {
          title: "Influencer marketing agency in Agra",
          text: "We shortlist creators whose followers match your customer, whether that is Agra families, wedding shoppers or visitors to the city, then agree fees, deliverables and disclosure before anyone shoots. Paid partnerships follow the ASCI influencer advertising guidelines.",
          link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing and talent management" },
        },
        {
          title: "UGC creators and on camera talent in Agra",
          text: "Talking head videos, product demos, Reels and testimonials made for your own channels and ads. Our Talent Manager is a UGC creator in Agra herself, so briefs are written the way creators actually work.",
          link: { to: MANASVI_PATH, label: "Meet our Talent Manager" },
        },
        {
          title: "Models and actors for festive and bridal shoots",
          text: "Diwali, wedding season and Valentine's campaigns need the right face on a fixed date. We cast models and actors for ad films, jewellery, bridal and fashion shoots, and coordinate the shoot day through to approvals.",
          link: { to: TALENT_SERVICE_PATH, label: "Model and actor casting" },
        },
        {
          title: "Website development company in Agra",
          text: "Fast, mobile first websites and ecommerce stores, including bilingual English and Hindi storefronts like the one we built for Gemennial, so a campaign sends people somewhere worth landing.",
          link: { to: "/services/website-development/", label: "Website development services" },
        },
        {
          title: "Local SEO and Google Business Profile in Agra",
          text: "Hotels, restaurants, shops and coaching centres in Agra compete for the map results people check on their phones. We fix listings, categories, service pages and schema so you show up for the searches that bring people through the door.",
          link: { to: "/services/seo/", label: "Local SEO services" },
        },
        {
          title: "Paid ads and social media in Agra",
          text: "Meta and Google Ads planned around the dates that matter locally, from Diwali to wedding season, using creator content that already looks at home in the feed.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Lead generation and paid ads" },
        },
      ],
    },
    areas: {
      title: "Agra and nearby areas we serve",
      intro: "Our Agra work covers the city and the towns around it.",
      places: ["Agra", "Fatehpur Sikri", "Mathura", "Vrindavan", "Firozabad", "Uttar Pradesh"],
      note: "Our Talent Manager is based in Agra. Everything else runs remotely from our Lucknow head office, and we also serve brands in Delhi NCR and across India.",
    },
    highlights: {
      eyebrow: "TALENT WORK",
      title: "Campaign work our Talent Manager has done in Agra",
      intro:
        "Manasvi Pathak's own work as on camera talent, much of it shot in Agra. These brands worked with her as talent. They are not Calibre Associates clients.",
      items: [
        {
          title: "DoubleTree by Hilton Agra",
          text: "A Galentine and Valentine campaign for the hotel in early 2026, built around an occasion rather than a room rate.",
          link: { to: MANASVI_PATH, label: "Manasvi Pathak's campaign work" },
        },
        {
          title: "A.P Jewellers Diwali campaign",
          text: "A Diwali jewellery campaign for A.P Jewellers in Agra, where the talent has to carry festive styling without upstaging the pieces.",
          link: { to: TALENT_SERVICE_PATH, label: "Festive influencer campaigns" },
        },
        {
          title: "Woman Central",
          text: "On camera content for Woman Central in Agra since October 2025, an ongoing relationship rather than a single sponsored post.",
          link: { to: TALENT_SERVICE_PATH, label: "Brand ambassador work" },
        },
        {
          title: "Kapda Mandir and VJ Jewellers",
          text: "A bridal fashion shoot for Kapda Mandir and a jewellery campaign for VJ Jewellers, both written up as case studies on her portfolio site.",
          link: { to: MANASVI_PATH, label: "Her portfolio and case studies" },
        },
        {
          title: "Frankfinn Agra and GMB Sweets",
          text: "Brand collaborations with Frankfinn Agra and GMB Sweets, part of the local brand work Manasvi has done as talent.",
          link: { to: MANASVI_PATH, label: "Meet our Talent Manager" },
        },
        {
          title: "Runway at Taj Mahotsav",
          text: "A runway appearance at Taj Mahotsav in Agra, alongside more than five years of editorial, commercial and creator work.",
          link: { to: INDIA_PATH, label: "Influencer marketing across India" },
        },
      ],
    },
    proof: {
      title: "Work for Agra and for Indian brands like yours",
      intro:
        "The first card is the personal brand website we built for our own Talent Manager in Agra. The others are ecommerce builds for Indian jewellery and fashion brands. Each card opens the full case study.",
      refs: [
        { serviceSlug: "website-development", slug: "manasvi-pathak" },
        { serviceSlug: "website-development", slug: "gemennial" },
        { serviceSlug: "website-development", slug: "tulsi-online" },
      ],
    },
    quickFacts: [
      { label: "Talent Manager in Agra", value: "Manasvi Pathak, Co Founder" },
      { label: "On camera experience", value: "More than five years" },
      { label: "Office", value: "No Agra office, projects run from our Lucknow head office" },
      { label: "India phone", value: "+91 9792848868" },
      { label: "Email", value: "info@calibreassociates.com" },
    ],
    business: {
      name: "Calibre Associates, serving Agra",
      telephone: "+91 9792848868",
      email: "info@calibreassociates.com",
      areaServed: [
        { type: "City", name: "Agra" },
        { type: "City", name: "Mathura" },
        { type: "City", name: "Firozabad" },
        { type: "AdministrativeArea", name: "Uttar Pradesh" },
      ],
      description:
        "Influencer marketing, UGC talent and digital marketing for Agra brands, with our Co Founder and Talent Manager based in Agra and projects run remotely from the Lucknow head office.",
    },
    processTitle: "How an Agra project works",
    processIntro: "Built around your next big date, whether that is Diwali, wedding season or a launch.",
    process: [
      { title: "Call or book", description: "Call +91 9792848868 or book a free strategy call and tell us what you sell and when you need content." },
      { title: "Brief the occasion", description: "We pin down the product, the customer and the occasion, because a Diwali jewellery shoot and a hotel weekend need very different talent." },
      { title: "Talent shortlist", description: "Our Talent Manager shortlists creators, models or actors for fit, and we agree fees, deliverables and usage in writing." },
      { title: "Shoot and approvals", description: "Briefs, styling notes, the shoot day and drafts are coordinated on one timeline until the content is signed off." },
      { title: "Land the traffic", description: "We make sure your website, Google Business Profile and ads are ready for the people the campaign sends your way." },
    ],
    faqs: [
      {
        question: "Which is the best digital marketing agency in Agra?",
        answer:
          "Look for an agency that can show real work and tell you exactly who will run your account. Calibre Associates offers influencer marketing, UGC, talent management, websites, local SEO and paid ads to Agra businesses, and our Talent Manager, Manasvi Pathak, is based in Agra with more than five years of on camera work behind her. We do not have an Agra office, and we say so plainly.",
      },
      {
        question: "Is there an influencer marketing agency in Agra for local brands?",
        answer:
          "Yes. We offer influencer and creator campaigns for Agra brands, from finding creators whose followers match your customer to agreeing terms, coordinating shoots and delivering content you can post or run as ads. The campaign side is led by Manasvi Pathak, who has worked in front of the camera for Agra names such as DoubleTree by Hilton Agra and A.P Jewellers.",
      },
      {
        question: "Do you have an office in Agra?",
        answer:
          "No. Our head office is in Lucknow, Uttar Pradesh. Our Co Founder and Talent Manager, Manasvi Pathak, is based in Agra, and Agra projects are managed remotely from Lucknow through calls, messages and shared updates.",
      },
      {
        question: "Can you find models and actors in Agra for a shoot?",
        answer:
          "Yes. We cast models, actors and UGC creators for ad films, jewellery, bridal and fashion shoots and festive campaigns, then coordinate briefs, the shoot day and approvals. Our Talent Manager has been the talent on shoots like these herself, including a bridal fashion shoot for Kapda Mandir and a jewellery campaign for VJ Jewellers.",
      },
      {
        question: "Do you build websites and do SEO for businesses in Agra?",
        answer:
          "Yes. We build fast, mobile first websites and ecommerce stores, including bilingual English and Hindi storefronts, and we run local SEO and Google Business Profile work so customers and visitors find you in search and on the map.",
      },
      {
        question: "How do I contact Calibre Associates in Agra?",
        answer:
          "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call through our calendar. Tell us what you sell and when your next big date is, whether that is Diwali, wedding season or a launch, and we will come back with a plan.",
      },
    ],
    ctaHeadline: "Planning a Campaign in Agra?",
    ctaDescription:
      "Book a free consultation and tell us about your next festive date, launch or shoot. We will tell you what talent and digital support it needs.",
    explore: [
      {
        title: "Influencer marketing agency in India",
        text: "Our national page for creator campaigns, UGC and talent management.",
        link: { to: INDIA_PATH, label: "Influencer marketing in India" },
      },
      {
        title: "Influencer marketing in Delhi NCR",
        text: "Creator campaigns for brands in Delhi, Noida and Gurugram.",
        link: { to: DELHI_NCR_PATH, label: "Delhi NCR influencer marketing" },
      },
      {
        title: "Digital marketing agency in Lucknow",
        text: "Our head office, where the website, SEO and automation work is led.",
        link: { to: LUCKNOW_PATH, label: "Our Lucknow head office" },
      },
      {
        title: "Talent management and influencer marketing",
        text: "How we find, brief and manage influencers, UGC creators, models and actors.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management service" },
      },
      {
        title: "Local SEO and Google Business Profile",
        text: "How we help businesses show up in map results and local search.",
        link: { to: "/services/seo/", label: "Local SEO services" },
      },
      {
        title: "Website and SEO case studies",
        text: "Every project we have documented, grouped by service.",
        link: { to: "/portfolio/", label: "See the case studies" },
      },
    ],
  },
  {
    slug: "delhi-ncr-india",
    path: DELHI_NCR_PATH,
    title: "Influencer Marketing Agency in Delhi NCR | Calibre Associates",
    navLabel: "Delhi NCR, India",
    summary:
      "Influencer marketing, UGC creators and talent management for brands in Delhi, Noida and Gurugram, managed remotely by our Talent Manager.",
    metaDescription:
      "Calibre Associates is an influencer marketing agency for Delhi, Noida and Gurugram brands: influencers, UGC creators and talent management. Book a free call.",
    h1: "Influencer Marketing Agency in Delhi NCR, Serving Delhi, Noida and Gurugram",
    eyebrow: "DELHI, NOIDA AND GURUGRAM",
    answer:
      "An influencer marketing agency in Delhi finds creators whose followers match your customer, agrees fees and usage rights with them, and manages the content until it is live. Calibre Associates does that for brands across Delhi NCR, including Delhi, Noida and Gurugram (Gurgaon). We shortlist influencers, UGC creators, models and actors whose audience fits your customer, agree fees, deliverables and usage rights in writing, coordinate the shoots and approvals, and hand back content you can post or run as paid ads. Every campaign is led by Manasvi Pathak, our Co Founder and Talent Manager, who has worked in front of the camera for more than five years, including ongoing brand content for Priya Living in Gurugram since October 2025. We have no Delhi NCR office: campaigns are managed remotely from our Lucknow head office, with Manasvi based in Agra.",
    about: {
      title: "Choosing creators in Delhi NCR by fit, not follower count",
      paragraphs: [
        "Brands in Delhi, Noida and Gurugram rarely struggle to find influencers. The hard part is choosing the few whose audience actually buys what you sell, getting usable content back on time, and knowing what you are allowed to do with it afterwards. That is the work we take off your desk.",
        "Every campaign is led by Manasvi Pathak, our Co Founder and Talent Manager. She has spent more than five years as an actress, model and UGC creator, and since October 2025 she has created brand content and appeared on camera for Priya Living in Gurugram. She briefs creators the way she would want to be briefed herself.",
        "We do not have an office in Delhi NCR. Campaigns are managed remotely from our Lucknow head office through scheduled calls and shared updates, with Manasvi based in Agra. The same team can build the landing page and run the ads, so the campaign and the place it sends people are planned together.",
      ],
      links: [
        { to: MANASVI_PATH, label: "Meet Manasvi Pathak, Co Founder and Talent Manager" },
        { to: TALENT_SERVICE_PATH, label: "Talent management and influencer marketing" },
        { to: "/contact/", label: "Contact Calibre Associates" },
      ],
    },
    services: {
      title: "Influencer marketing services for Delhi NCR brands",
      intro:
        "Brands in Delhi, Noida and Gurugram often need different things from creators. Here is how we shape a campaign for each, and the support around it.",
      items: [
        {
          title: "Influencer marketing agency in Delhi",
          text: "Fashion, food, beauty and retail brands across Delhi need creators whose followers live where they sell. We shortlist on audience fit and engagement, agree terms in writing and manage every post through to delivery.",
          link: { to: TALENT_SERVICE_PATH, label: "Influencer marketing in India" },
        },
        {
          title: "Influencer marketing company in Noida",
          text: "For startups and D2C brands in Noida, the most useful output is often a batch of UGC videos to test as ads rather than one big name post. We brief and manage creator batches, with usage rights agreed upfront.",
          link: { to: "/services/lead-generation-paid-advertising/", label: "Paid ads with creator content" },
        },
        {
          title: "Influencer marketing company in Gurgaon",
          text: "Gurugram brands that need a consistent face across months of content, not a one off post, get talent managed for the long run. Our Talent Manager has done exactly that kind of ongoing work for Priya Living in Gurugram since October 2025.",
          link: { to: MANASVI_PATH, label: "Our Talent Manager's work" },
        },
        {
          title: "Talent management agency in Delhi",
          text: "Models, actors and brand ambassadors for ad films, catalogue shoots and campaigns, shortlisted for fit and coordinated from casting to final approval.",
          link: { to: TALENT_SERVICE_PATH, label: "Model and actor casting" },
        },
        {
          title: "UGC content creator agency for NCR brands",
          text: "Talking head videos, unboxings, product demos and reviews made to run as Facebook and Instagram ads, then cut into Reels and ad variations by our video team.",
          link: { to: "/services/video-editing/", label: "Video editing for Reels and ads" },
        },
        {
          title: "Landing pages for campaign traffic",
          text: "Creator content sends people somewhere. We build the landing pages and ecommerce stores that traffic lands on, with tracking, so you can see which creators brought buyers and not only views.",
          link: { to: "/services/website-development/", label: "Website development services" },
        },
      ],
    },
    method: {
      eyebrow: "HOW WE CHOOSE",
      title: "How we choose influencers for a Delhi NCR campaign",
      intro:
        "Six things we settle before anyone films. They are also fair questions to put to any influencer marketing agency in Delhi you are comparing us with.",
      items: [
        {
          title: "Where the followers live",
          text: "A creator can live in Delhi and be followed mostly from other cities. For a restaurant in Noida or a clinic in Gurugram, the share of followers who can actually visit matters more than the total.",
        },
        {
          title: "How people respond",
          text: "Follower count shows size, not interest. Comments that ask about the price, the size or the address say more about a creator's influence than a large number on the profile.",
        },
        {
          title: "Fit with the brand",
          text: "Style, language and values have to match before the first message goes out. A creator who already talks about your category needs less scripting, and the result looks less like an advert.",
        },
        {
          title: "The right format",
          text: "A visit video suits a cafe or a store, a product demo suits a D2C brand, and a run of UGC clips suits an ad account that needs fresh creative. We pick the format from the goal, then write the brief around it.",
        },
        {
          title: "Usage rights in writing",
          text: "Where you may use the video, for how long, and whether it can run as a paid ad are agreed before the shoot, along with fees, deliverables and timelines.",
        },
        {
          title: "Clear disclosure",
          text: "Paid and gifted partnerships have to be labelled under the ASCI influencer advertising guidelines. We put disclosure in every brief, so it is never an argument after the post is live.",
        },
      ],
    },
    areas: {
      title: "Delhi NCR areas we serve",
      intro: "We work with brands across the National Capital Region.",
      places: ["Delhi", "New Delhi", "Noida", "Greater Noida", "Gurugram (Gurgaon)", "Ghaziabad", "Faridabad"],
      note: "There is no Calibre Associates office in Delhi NCR. Campaigns run remotely from our Lucknow head office, with our Talent Manager based in Agra.",
    },
    highlights: {
      eyebrow: "TALENT WORK",
      title: "Talent work our Talent Manager brings to NCR campaigns",
      intro:
        "Manasvi Pathak's own on camera work, done as talent for these brands. They are not Calibre Associates client projects.",
      items: [
        {
          title: "Priya Living, Gurugram",
          text: "Brand content creator and on camera talent for Priya Living in Gurugram since October 2025. Ongoing work like this is closer to what an NCR brand needs from a brand face than a single sponsored post.",
          link: { to: MANASVI_PATH, label: "Manasvi Pathak's profile" },
        },
        {
          title: "DoubleTree by Hilton Agra",
          text: "A Galentine and Valentine campaign for the hotel, the kind of seasonal push NCR hotels, restaurants and lifestyle brands plan every year.",
          link: { to: TALENT_SERVICE_PATH, label: "Influencer campaigns for hospitality brands" },
        },
        {
          title: "Togetha Club UGC testimonial",
          text: "A UGC style testimonial for the travel community Togetha Club, filmed on her first solo trip to Manali. It is the format apps and communities use to show real people, not actors reading lines.",
          link: { to: AGRA_PATH, label: "More of her work in Agra" },
        },
      ],
    },
    proof: {
      title: "Ecommerce builds for Indian D2C brands",
      intro:
        "An influencer campaign only pays off if the page it sends people to can sell. These are stores we built for Indian brands in mattresses, fragrance and specialty coffee. Each card opens the full case study.",
      refs: [
        { serviceSlug: "website-development", slug: "flo-mattress" },
        { serviceSlug: "website-development", slug: "scentira-india" },
        { serviceSlug: "website-development", slug: "hatti-kaapi" },
      ],
    },
    quickFacts: [
      { label: "Covers", value: "Delhi, Noida, Gurugram (Gurgaon) and the wider NCR" },
      { label: "Campaigns led by", value: "Manasvi Pathak, Co Founder and Talent Manager" },
      { label: "NCR talent work", value: "Priya Living, Gurugram, since October 2025" },
      { label: "Office", value: "No Delhi NCR office, run remotely from Lucknow" },
      { label: "India phone", value: "+91 9792848868" },
      { label: "Email", value: "info@calibreassociates.com" },
    ],
    business: {
      name: "Calibre Associates, serving Delhi NCR",
      telephone: "+91 9792848868",
      email: "info@calibreassociates.com",
      areaServed: [
        { type: "AdministrativeArea", name: "Delhi NCR" },
        { type: "City", name: "Delhi" },
        { type: "City", name: "Noida" },
        { type: "City", name: "Gurugram" },
        { type: "City", name: "Ghaziabad" },
        { type: "City", name: "Faridabad" },
      ],
      description:
        "Influencer marketing, UGC creators and talent management for brands in Delhi, Noida and Gurugram, managed remotely from the Lucknow head office by our Co Founder and Talent Manager.",
    },
    processTitle: "How a Delhi NCR influencer campaign runs",
    processIntro: "Remote, written down and clear about who owns each step.",
    process: [
      { title: "Brief call", description: "Book a free strategy call and tell us the product, the customer, the budget and the date you need content by." },
      { title: "Audience fit check", description: "We compare creator audiences with your customer, including where in NCR they live, before anyone is shortlisted." },
      { title: "Written terms", description: "Fees, deliverables, disclosure, usage rights and timelines are agreed in writing with every creator." },
      { title: "Production and approvals", description: "Scripts, product handover, shoots and drafts run through our Talent Manager, so feedback stays on brief." },
      { title: "Publish, boost and review", description: "Content goes live, the strongest videos run as paid ads, and we review which creators brought buyers." },
    ],
    faqs: [
      {
        question: "Which is the best influencer marketing agency in Delhi NCR?",
        answer:
          "Pick the agency that chooses creators by audience fit, puts terms in writing and can tell you exactly who manages your campaign. At Calibre Associates that is Manasvi Pathak, our Co Founder and Talent Manager, who has more than five years in front of the camera and has created ongoing brand content for Priya Living in Gurugram. We serve Delhi, Noida and Gurugram remotely from our Lucknow head office.",
      },
      {
        question: "What does an influencer marketing agency in Delhi do?",
        answer:
          "It plans the campaign, finds creators whose audience matches your customer, agrees fees, deliverables and usage rights, writes the briefs, coordinates shoots and approvals, and reviews what worked. At Calibre Associates the same team can also edit the videos, run them as paid ads and build the landing page they point to.",
      },
      {
        question: "How much does influencer marketing cost in Delhi?",
        answer:
          "It depends on how many creators you need, how large their audience is, the content formats, and whether you want organic posts only or paid ad usage as well. We do not sell fixed packages. After a free consultation we send a clear quote, including talent fees and usage, before anything is booked.",
      },
      {
        question: "Do you work with brands in Noida and Gurgaon?",
        answer:
          "Yes. We work with brands across Delhi NCR, including Noida, Greater Noida, Gurugram (Gurgaon), Ghaziabad and Faridabad. Briefs, shortlists, approvals and reporting run over calls and shared updates, so where you sit inside NCR makes no difference to how the campaign is managed.",
      },
      {
        question: "Is there an influencer marketing agency near me in Delhi, Noida or Gurugram?",
        answer:
          "Calibre Associates serves all three, but we do not have an office in Delhi NCR. Our head office is in Lucknow, Uttar Pradesh, and our Talent Manager is based in Agra. Campaigns are managed remotely over calls and shared updates, while the creators can film where your store, restaurant or product is.",
      },
      {
        question: "Is there a talent management agency in Delhi for models and actors?",
        answer:
          "Yes, we offer talent management for Delhi NCR brands: models, actors, brand ambassadors and UGC creators for ad films, shoots and campaigns. We shortlist for fit, handle outreach and terms, and coordinate every shoot and approval until the content is final.",
      },
      {
        question: "Should a Delhi brand work with micro influencers or big creators?",
        answer:
          "It depends on the goal. Big creators buy reach and awareness. Smaller creators with a close following can bring more believable recommendations, and UGC creators give you ad creative without paying for reach at all. Many campaigns use a mix, and we recommend one only after looking at your product and your customer.",
      },
      {
        question: "How do I start an influencer campaign in Delhi with Calibre Associates?",
        answer:
          "Call +91 9792848868, email info@calibreassociates.com or book a free strategy call. Tell us the product, the customer and the date you need content by, and we will send a talent plan and a clear quote, including talent fees and usage, before anything is booked.",
      },
    ],
    ctaHeadline: "Ready to Run Influencer Marketing in Delhi NCR?",
    ctaDescription:
      "Book a free consultation and get a talent plan for Delhi, Noida or Gurugram, with fees, deliverables and usage set out before anything is booked.",
    explore: [
      {
        title: "Influencer marketing agency in India",
        text: "Our national page for creator campaigns, UGC and talent management.",
        link: { to: INDIA_PATH, label: "Influencer marketing in India" },
      },
      {
        title: "Influencer and digital marketing in Agra",
        text: "Where our Talent Manager is based and much of her campaign work was shot.",
        link: { to: AGRA_PATH, label: "Agra influencer marketing" },
      },
      {
        title: "Digital marketing agency in Lucknow",
        text: "Our head office and the team behind websites, SEO and automation.",
        link: { to: LUCKNOW_PATH, label: "Our Lucknow head office" },
      },
      {
        title: "Talent management and influencer marketing",
        text: "The full service: influencers, UGC creators, models and actors.",
        link: { to: TALENT_SERVICE_PATH, label: "Talent management service" },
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
  },
];
