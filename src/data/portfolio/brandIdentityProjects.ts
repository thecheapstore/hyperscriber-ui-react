import type { Project } from './types';
import calibreMark from '@/assets/portfolio/brand-identity/calibre-mark.webp';

const plumeImages = import.meta.glob('../../assets/portfolio/brand-identity/plume/*.{jpg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const voltaImages = import.meta.glob('../../assets/portfolio/brand-identity/volta/*.{jpg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const slickImages = import.meta.glob('../../assets/portfolio/brand-identity/slick/*.{jpg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const slickVideoFiles = import.meta.glob('../../assets/portfolio/brand-identity/slick/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const denimImages = import.meta.glob('../../assets/portfolio/brand-identity/denim/*.{jpg,webp}', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const denimVideoFiles = import.meta.glob('../../assets/portfolio/brand-identity/denim/*.mp4', {
  eager: true,
  query: '?url',
  import: 'default',
}) as Record<string, string>;

const asset = (modules: Record<string, string>, filename: string): string => {
  const match = Object.entries(modules).find(([path]) => path.endsWith(`/${filename}`));
  if (!match) throw new Error(`Brand identity asset not found: ${filename}`);
  return match[1];
};

const plume = (name: string) => asset(plumeImages, name);
const volta = (name: string) => asset(voltaImages, name);
const slick = (name: string) => asset(slickImages, name);
const denim = (name: string) => asset(denimImages, name);

const plumeGallery = [
  { src: plume('01_hero.webp'), alt: 'Plume Thickening Ritual Shampoo bottle with a coral lit water splash on an emerald background' },
  { src: plume('02_wetmodel.webp'), alt: 'Model with wet hair laughing while holding the Plume bottle to her cheek' },
  { src: plume('03_hairflip.webp'), alt: 'Model with hair caught mid flip, holding the Plume bottle' },
  { src: plume('04_lather.webp'), alt: 'Macro shot of foaming lather with a rosemary sprig, close to the Plume bottle' },
  { src: plume('05_niche.webp'), alt: 'Plume bottle staged in a tiled shower niche with soft light and steam' },
  { src: plume('06_ribbon.webp'), alt: 'Water ribbon effect wrapping around the Plume bottle' },
  { src: plume('07_flatlay.webp'), alt: 'Flat lay of the Plume bottle with rosemary, lime, and bath accessories' },
  { src: plume('08_plinth.webp'), alt: 'Plume bottle staged on a stone plinth next to a lock of hair' },
  { src: plume('09_prompts.webp'), alt: 'Campaign card promoting the AI product photography generation process behind Plume' },
  { src: plume('10_cta.webp'), alt: 'Lead generation post inviting followers to comment for the Plume prompt guide' },
  { src: plume('_filmstrip.webp'), alt: 'Full contact sheet of the Plume campaign photography set' },
];

const voltaGallery = [
  { src: volta('01_hero.webp'), alt: 'Volta Sparkling Yuzu and Ginger can with a splash of water on a cobalt background' },
  { src: volta('02_model.webp'), alt: 'Model holding the Volta can to her face with eyes closed' },
  { src: volta('03_macro.webp'), alt: 'Macro close up of condensation droplets on the Volta can' },
  { src: volta('04_ice.webp'), alt: 'Volta can frozen inside a block of ice, backlit in acid yellow' },
  { src: volta('05_flatlay.webp'), alt: 'Flat lay of the Volta can with ginger, lemon, and mint on yellow tile' },
  { src: volta('06_chrome.webp'), alt: 'Volta can reflected on a liquid chrome floor' },
  { src: volta('07_pool.webp'), alt: 'Volta can staged poolside on blue tile with a pool float' },
  { src: volta('08_street.webp'), alt: 'Man in a denim jacket carrying the Volta can on a city street' },
  { src: volta('09_prompts.webp'), alt: 'Campaign card promoting the AI product photography generation process behind Volta' },
  { src: volta('10_cta.webp'), alt: 'Lead generation post inviting followers to comment for the Volta prompt guide' },
  { src: volta('_filmstrip.webp'), alt: 'Full contact sheet of the Volta campaign photography set' },
];

const slickGallery = [
  { src: slick('01_hero.webp'), alt: 'Slick Hyper Gloss Shampoo bottle on an orange background with glass rods and chrome spheres' },
  { src: slick('02_wetmodel.webp'), alt: 'Model with glossy dark hair holding the Slick bottle' },
  { src: slick('03_hairflip.webp'), alt: 'Model laughing under running water while holding the Slick bottle' },
  { src: slick('04_lather.webp'), alt: 'Macro shot of a chrome sphere swirling through lather for Slick' },
  { src: slick('05_niche.webp'), alt: 'Slick bottle styled on a black and white checkerboard surface with rice and oil ingredients' },
  { src: slick('06_flatlay.webp'), alt: 'Slick bottle on a checkerboard floor lit by a single hard light beam' },
  { src: slick('07_hand.webp'), alt: 'Hands lathering Slick shampoo under running water' },
  { src: slick('08_bundle.webp'), alt: 'Three bundled Slick bottles staged with glass rods and chrome spheres' },
  { src: slick('09_prompts.webp'), alt: 'Campaign card promoting the AI product photography generation process behind Slick' },
  { src: slick('10_cta.webp'), alt: 'Lead generation post inviting followers to comment for the Slick prompt guide' },
  { src: slick('_filmstrip.webp'), alt: 'Full contact sheet of the Slick brand photography set' },
  { src: slick('_funnel_sheet.webp'), alt: 'Funnel sheet mapping every Slick ad creative to its awareness, consideration, or conversion stage' },
  { src: slick('T1_hook_4x5.webp'), alt: 'Top of funnel Slick ad: "Your hair isn\'t dull, it\'s thirsty" hook creative' },
  { src: slick('T2_shine_4x5.webp'), alt: 'Top of funnel Slick ad built around a mirror shine hook' },
  { src: slick('T3_washday_4x5.webp'), alt: 'Top of funnel Slick ad built around a wash day hook' },
  { src: slick('T4_slip_4x5.webp'), alt: 'Top of funnel Slick ad built around the product\'s slip texture' },
  { src: slick('M1_inside_4x5.webp'), alt: 'Middle of funnel Slick ad explaining what is inside the formula' },
  { src: slick('M2_builtfor_4x5.webp'), alt: 'Middle of funnel Slick ad explaining who the product is built for' },
  { src: slick('M3_twopumps_4x5.webp'), alt: 'Middle of funnel Slick ad explaining the two pump usage routine' },
  { src: slick('B1_bundle_4x5.webp'), alt: 'Bottom of funnel Slick ad offering a buy two get one bundle deal' },
  { src: slick('B2_reviews_4x5.webp'), alt: 'Bottom of funnel Slick ad built around a five star customer review' },
  { src: slick('B3_shopnow_4x5.webp'), alt: 'Bottom of funnel Slick ad with a shop now call to action' },
];

const denimGallery = [
  { src: denim('reel_storyboard.webp'), alt: 'Storyboard grid of the Denim Co-Ord campaign reel, one model in one outfit across every scene' },
];

export const brandIdentityProjects: Project[] = [
  {
    slug: 'plume',
    serviceSlug: 'brand-identity-development',
    companyName: 'Plume',
    projectName: 'Plume, Brand Identity Concept Campaign',
    shortDescription:
      'Plume is our in house concept for a thickening shampoo: an emerald bottle, a cream label with a coral accent, a rosemary ingredient story and a campaign that follows the wash day ritual from lather to a hair flip, made without a physical bottle or a photoshoot.',
    category: 'Concept Brand Identity, Haircare',
    portfolioCategory: 'Brand Identity',
    platformTags: ['Brand Identity'],
    featured: true,
    isConcept: true,
    highlights: [
      'Brand Identity Design',
      'Packaging & Wordmark',
      'AI Campaign Photography',
      'Color System',
      'Art Direction',
      'Content Strategy',
    ],
    companyLogo: calibreMark,
    socialImage: plume('01_hero.webp'),
    overview:
      'Haircare is sold on a feeling: the lather, the wet hair, the moment after. Plume is our in house concept for a thickening ritual shampoo, built to show how we design a beauty brand so its packaging and its imagery tell one story. We designed the wordmark, the cream label on an emerald bottle and a coral accent colour, gave the formula a rosemary and peptide ingredient story, then produced a campaign that walks through the wash day itself, from a splash and a lather close up to a shower niche and a hair flip, without a physical bottle, a studio or a model booking.',
    about: {
      business: 'Concept Haircare Brand, In House Demo',
      industry: 'Beauty & Personal Care (Concept)',
      location: 'Produced by Calibre Associates',
    },
    goals: [
      'Design a bottle and label that look at home on a premium bathroom shelf',
      'Turn the rosemary and peptide formula into an ingredient story people can see',
      'Show the product in use, lather, wet hair and finished hair, not only as a packshot',
      'Keep the bottle and label identical from a macro shot to a full length portrait',
    ],
    challenge:
      'Most AI generated product photography looks obviously synthetic, inconsistent lighting, a warped label, or a product that looks different from shot to shot. The challenge was building a Plume identity precise enough, and a generation process disciplined enough, that the bottle stayed consistent across ten very different shots, splash photography, a model mid laugh, hair caught mid flip, and a macro lather shot, all reading as one coherent campaign rather than ten unrelated images.',
    strategy:
      'We planned Plume around the shower, not the studio. The identity came first: an emerald bottle that reads as calm and botanical, a cream label for clean type, and coral kept for light and accents so it never competes with the wordmark. The shot list then followed a wash day in order, product hero, lather, wet hair, hair flip, the bottle in its shower niche, and finally the ingredients, so the campaign could run as a story across a carousel as well as single images.',
    solution:
      'Calibre Associates designed the Plume wordmark and packaging label, an emerald green bottle with a cream label and a coral accent, then built out a ten shot campaign: a hero splash shot, two lifestyle portraits with a model, a macro lather and rosemary shot, a shower niche shot, a water ribbon effect, an ingredient flat lay, and a plinth shot styled with a lock of hair, all generated to match the same product, lighting language, and color system throughout.',
    process: [
      {
        title: 'Bottle, label and palette',
        description: 'Designed the wordmark and the cream label on an emerald bottle, and set coral as an accent and rim light colour only.',
      },
      {
        title: 'Ingredient story',
        description: 'Built the formula story around rosemary and a peptide complex, then decided which props would show it: rosemary sprigs, lime and a lock of hair.',
      },
      {
        title: 'Wash day shot list',
        description: 'Planned eight photographs in the order of a real wash day: splash hero, wet hair portrait, hair flip, lather macro, shower niche, water ribbon, ingredient flat lay and a stone plinth.',
      },
      {
        title: 'Label consistency checks',
        description: 'Checked every image against the flat label for bottle shape, label layout and wordmark before it went into the set.',
      },
      {
        title: 'Social posts and contact sheet',
        description: 'Added a post explaining how the images were made and a lead post inviting followers to comment for the prompt guide, then assembled a contact sheet of the set.',
      },
    ],
    processTitle: 'How We Built the Plume Campaign',
    processDescription: 'From an empty bottle outline to a wash day campaign, in five steps.',
    screenshots: {},
    features: [
      'Wordmark and cream label on an emerald bottle',
      'Rosemary and peptide ingredient story',
      'Eight campaign photographs following the wash day, from splash to hair flip',
      'Water splash and water ribbon effects as a recurring motif',
      'A process post and a comment for the guide lead post for social',
      'Contact sheet of all eleven visuals',
    ],
    designHighlights: [
      'Emerald green bottle with a cream label and coral rim light',
      'Rosemary and peptide complex packaging story',
      'Consistent hero lens language carried across every shot',
      'Water splash and ribbon effects used as a recurring visual motif',
    ],
    featuresSectionTitle: 'Campaign Deliverables',
    featuresSectionEyebrow: 'WHAT WE PRODUCED',
    businessImpactSummary:
      'Plume is not a real shampoo or a paying client. It is the example we open when a beauty or personal care founder wants to see how packaging, an ingredient story and in use imagery can be planned as one brand.',
    businessImpact: [
      'Shows a beauty brand where the label, the palette and the photography agree',
      'Gives haircare founders a reference for in use imagery: lather, wet hair, finished hair',
      'Shows an ingredient story carried by props instead of long claims',
      'Used when scoping beauty, haircare and personal care brand work',
    ],
    results: [{ label: 'Campaign Visuals Produced', value: 11 }],
    faqs: [
      {
        question: 'What does a haircare brand identity include?',
        answer:
          'The bottle and label design, a wordmark, a colour palette, typography, an ingredient story and the imagery that shows the product in use. For Plume that meant an emerald bottle with a cream label and coral accents, a rosemary and peptide story, and photographs of lather, wet hair and a hair flip as well as a classic packshot.',
      },
      {
        question: 'Why show the product in use instead of only a packshot?',
        answer:
          'People buy haircare for how their hair feels and looks afterwards. A packshot proves the product exists, while lather, wet hair and finished hair images show the experience. Plume uses both, so the same set works for a store listing and for social posts.',
      },
      {
        question: 'Is Plume a real shampoo?',
        answer:
          'No. Plume is an in house concept created by Calibre Associates to demonstrate haircare brand identity and campaign work. It is labelled as a concept on this page and across our portfolio, and it makes no product claims.',
      },
    ],
    gallery: plumeGallery,
    finalCtaHeadline: 'Want a Campaign Like This for a Real Product?',
    finalCtaDescription:
      "Book a free consultation and we'll show you how a full brand identity and campaign could come together for your business.",
  },
  {
    slug: 'volta',
    serviceSlug: 'brand-identity-development',
    companyName: 'Volta',
    projectName: 'Volta, Brand Identity Concept Campaign',
    shortDescription:
      'Volta is our in house concept for a sparkling yuzu and ginger drink: a cobalt can with an acid yellow wordmark and a campaign that has to look ice cold in every frame, from a studio splash to a frozen block, a pool deck and a city street.',
    category: 'Concept Brand Identity, Beverage',
    portfolioCategory: 'Brand Identity',
    platformTags: ['Brand Identity'],
    featured: true,
    isConcept: true,
    highlights: [
      'Brand Identity Design',
      'Packaging & Wordmark',
      'AI Campaign Photography',
      'Color System',
      'Art Direction',
      'Lifestyle Content',
    ],
    companyLogo: calibreMark,
    socialImage: volta('01_hero.webp'),
    overview:
      'A drink gets about a second to win attention, in a fridge door, on a shelf or in a feed, and the can does most of that work. Volta is our in house concept for a sparkling yuzu and ginger drink, built to show how we take a beverage from a blank can to launch visuals. We designed the can graphics around two colours, cobalt and acid yellow, then placed the same can in eight very different settings, a studio splash, a block of ice, a chrome floor, a pool deck and a city street among them, without printing a can or booking a shoot.',
    about: {
      business: 'Concept Beverage Brand, In House Demo',
      industry: 'Food & Beverage (Concept)',
      location: 'Produced by Calibre Associates',
    },
    goals: [
      'Design a can that is recognisable across a store aisle and at thumbnail size in a feed',
      'Pick two colours that hold up on a dark studio set and in bright daylight',
      'Make the can look properly cold in every frame: condensation, frost and ice',
      'Cover the images a drinks launch needs for ads, social posts and retailer listings',
    ],
    challenge:
      'Beverage photography lives or dies on condensation, reflection, and a sense of temperature, all details that are easy for AI generation to get wrong. The challenge was keeping the Volta can, its cobalt blue body and acid yellow wordmark, identical across a studio splash shot, a frozen ice block shot, a pool deck lifestyle shot, and a street style portrait, while making every shot still look convincingly cold.',
    strategy:
      'We started with the shelf, not the photo. The can was drawn first as a flat label, cobalt body, acid yellow wordmark and the flavour line set small so the name leads, and the two colours were chosen because each stays loud against the other in any light. The shot list was then written around the moments a drink is seen and bought: a cold hero for ads, a condensation close up that sells refreshment, ingredient shots that explain yuzu and ginger to people who have never tasted them, and lifestyle frames that put the can into a summer day.',
    solution:
      'Calibre Associates designed the Volta wordmark and can graphics, sparkling yuzu and ginger in a cobalt can with an acid yellow wordmark and rim light, then generated a full campaign: a hero splash shot, a portrait with a model holding the can to her face, a macro condensation shot, the can frozen inside a block of ice, a ginger and citrus ingredient flat lay, a chrome reflection shot, a poolside lifestyle shot, and a street style portrait, all sharing the same can, lighting language, and color system.',
    process: [
      {
        title: 'Can graphics first',
        description: 'Drew the can as a flat label, cobalt body and acid yellow wordmark, and tested the pair against dark and bright backgrounds before any campaign image existed.',
      },
      {
        title: 'Shot list by moment',
        description: 'Planned eight photographs around where a drink is seen: studio splash hero, model portrait, condensation macro, ice block, ingredient flat lay, chrome reflection, poolside and street.',
      },
      {
        title: 'Rules for cold',
        description: 'Set temperature cues for every frame, beads of condensation, frost and backlit ice, so the can reads as cold in a studio, by a pool or on a sidewalk.',
      },
      {
        title: 'Can consistency checks',
        description: 'Checked every image against the flat label for can shape, colour and wordmark position before it went into the set.',
      },
      {
        title: 'Social posts and contact sheet',
        description: 'Added a post on how the images were made and a lead post inviting followers to comment for the prompt guide, then assembled a contact sheet of the set.',
      },
    ],
    processTitle: 'How We Built the Volta Launch Set',
    processDescription: 'From a flat can label to a cold, sunny launch campaign, in five steps.',
    screenshots: {},
    features: [
      'Can graphics with a cobalt body and an acid yellow wordmark',
      'Sparkling yuzu and ginger flavour story',
      'Eight campaign photographs, from a studio splash to a city street',
      'Cold cues in every frame: condensation, frost and a frozen ice block',
      'A process post and a comment for the guide lead post for social',
      'Contact sheet of all eleven visuals',
    ],
    designHighlights: [
      'Cobalt blue can with an acid yellow wordmark and rim light',
      'Sparkling yuzu and ginger flavor story',
      'Consistent frozen water crown motif carried across studio shots',
      'Range from studio to street: pool deck, city sidewalk, and macro condensation shots',
    ],
    featuresSectionTitle: 'Campaign Deliverables',
    featuresSectionEyebrow: 'WHAT WE PRODUCED',
    businessImpactSummary:
      'Volta is not a real drink or a paying client. It is the example we open when a beverage or packaged goods founder asks what their launch visuals could look like before the first production run.',
    businessImpact: [
      'Shows one can design holding up from a studio set to a city street',
      'Gives drinks founders a reference for cold, refreshing product imagery',
      'Covers ad, social and retailer listing image types in one set',
      'Used when scoping beverage and packaged goods brand work',
    ],
    results: [{ label: 'Campaign Visuals Produced', value: 11 }],
    faqs: [
      {
        question: 'Can AI product photography work for a drinks brand?',
        answer:
          'It works well for launch planning, concept testing and social content, as long as the can artwork is fixed first and every image is checked against it. Drinks are demanding because condensation, ice and reflections have to look real. For retailer listings that need an exact photo of the printed can, we recommend a real product shoot once the cans exist.',
      },
      {
        question: 'What images does a beverage launch need?',
        answer:
          'At minimum a clean hero of the can, a close up that sells refreshment, ingredient or flavour shots that explain the taste, and lifestyle images that show when and where people drink it. Volta covers all four, plus two posts for social channels.',
      },
      {
        question: 'Is Volta a real drink?',
        answer:
          'No. Volta is an in house concept created by Calibre Associates to demonstrate beverage brand identity and campaign work. It is labelled as a concept on this page and across our portfolio.',
      },
    ],
    gallery: voltaGallery,
    finalCtaHeadline: 'Launching a Product and Need the Visuals First?',
    finalCtaDescription:
      "Book a free consultation and we'll show you how a full brand identity and campaign could come together before a single unit ships.",
  },
  {
    slug: 'slick',
    serviceSlug: 'brand-identity-development',
    companyName: 'Slick',
    projectName: 'Slick, Brand Identity & Full Funnel Campaign',
    shortDescription:
      'Slick is a concept haircare brand built in house to demonstrate a complete brand identity paired with a full paid social funnel, awareness, consideration, and conversion creative plus a short form video reel, generated end to end without a physical product or a photoshoot.',
    category: 'Concept Brand Identity & Paid Social Funnel',
    portfolioCategory: 'Brand Identity',
    platformTags: ['Brand Identity'],
    featured: true,
    isConcept: true,
    highlights: [
      'Brand Identity Design',
      'Full Funnel Ad Creative',
      'AI Campaign Photography',
      'Short Form Video Reel',
      'Copywriting & Messaging',
      'Multi Format Creative',
    ],
    companyLogo: calibreMark,
    socialImage: slick('01_hero.webp'),
    overview:
      'Slick is a concept haircare brand built entirely in house to show what a complete paid social system looks like when the brand identity and the full funnel creative are planned together from day one. Calibre Associates designed the Slick identity, then generated a full funnel campaign, awareness, consideration, and conversion creative across three ad formats, plus a cut, ready to post video reel, all without a physical product, a studio, or a photoshoot.',
    about: {
      business: 'Concept Haircare Brand, In House Demo',
      industry: 'Beauty & Personal Care (Concept)',
      location: 'Produced by Calibre Associates',
    },
    goals: [
      'Prove a complete brand identity can carry a full paid social funnel',
      'Build distinct creative for awareness, consideration, and conversion stages',
      'Produce a short form video reel alongside static campaign photography',
      'Show prospective clients what a launch ready paid social campaign looks like end to end',
    ],
    challenge:
      'A real paid social campaign needs more than one striking hero shot. It needs a top of funnel hook that stops the scroll, middle of funnel creative that explains the product, and bottom of funnel creative that actually closes the sale, plus a video reel, all while keeping the product and brand voice identical across dozens of assets and multiple aspect ratios for every placement.',
    strategy:
      'We built Slick around a full funnel from the start rather than a single campaign concept: a bold black and lime identity with a checkerboard motif designed to stop the scroll, then a defined creative brief for each funnel stage, hook driven awareness creative, product education for consideration, and offer driven creative for conversion, planned before a single image was generated.',
    solution:
      'Calibre Associates designed the Slick wordmark, checkerboard packaging system, and black and lime color palette, then built a full funnel campaign: a ten shot brand carousel covering hero, lifestyle, and ingredient photography, a top of funnel set built around hooks like "your hair isn\'t dull" and "mirror shine", a middle of funnel set explaining the rice water protein and slip oil formula, a bottom of funnel set built around bundle offers and reviews, and a vertical video reel cut for Stories and Reels placements, all generated to match the same product, palette, and voice throughout.',
    process: [
      {
        title: 'Identity built for the feed',
        description: 'Designed the Slick wordmark, the black and lime palette and the checkerboard motif so the brand is recognisable in a fast scroll before anyone reads a word.',
      },
      {
        title: 'One brief per funnel stage',
        description: 'Wrote a separate brief for awareness, consideration and conversion, each with its own job: stop the scroll, explain the formula, then close the sale.',
      },
      {
        title: 'Brand carousel',
        description: 'Produced a ten image carousel covering the hero bottle, model, lather macro, ingredient styling, flat lay, bundle and two social posts.',
      },
      {
        title: 'Ten ad creatives in 4:5',
        description: 'Built four awareness hooks, three consideration ads on the formula and routine, and three conversion ads around a bundle offer, a review and a shop now call to action.',
      },
      {
        title: 'Reel and funnel sheet',
        description: 'Cut a vertical reel for Stories and Reels placements and mapped every asset to its stage and objective on a single funnel sheet.',
      },
    ],
    processTitle: 'How We Built the Slick Funnel',
    processDescription: 'Identity first, then a brief for every stage of the funnel, then the creative.',
    screenshots: {},
    features: [
      'Brand wordmark, checkerboard motif, and packaging design',
      'Black and lime color system',
      'Ten shot brand carousel: hero, lifestyle, macro, and flat lay photography',
      'Top of funnel awareness creative built around scroll stopping hooks',
      'Middle of funnel creative explaining the product formula',
      'Bottom of funnel creative built around offers and reviews',
      'Vertical video reel cut for Stories and Reels placements',
      'Full funnel sheet mapping every asset to its stage and objective',
    ],
    designHighlights: [
      'Black and lime checkerboard identity built to stop the scroll',
      'Rice water protein and slip oil formula story',
      'A distinct headline system per funnel stage: hooks, education, and offers',
      'Consistent bottle rendering held across twenty plus generated shots',
    ],
    featuresSectionTitle: 'Campaign Deliverables',
    featuresSectionEyebrow: 'WHAT WE PRODUCED',
    businessImpactSummary:
      'As an in house concept, Slick is not a live product or a paying client. It exists to demonstrate a complete paid social system, brand identity, full funnel creative, and a video reel, generated end to end, ready to show prospective clients what a launch ready campaign actually requires.',
    businessImpact: [
      'Demonstrates a complete brand identity paired with a full paid social funnel',
      'Shows distinct creative built for awareness, consideration, and conversion stages',
      'Proves consistent product rendering across twenty plus generated assets',
      'Includes a cut, ready to post vertical video reel',
      'Used as a live example when scoping full funnel campaign work',
    ],
    results: [
      { label: 'Campaign Assets Generated', value: 22 },
      { label: 'Funnel Stages Covered', value: 3 },
    ],
    faqs: [
      {
        question: 'What is a full funnel ad campaign?',
        answer:
          'It is a set of ads planned for each stage of a buying decision. Awareness ads stop the scroll and introduce the problem, consideration ads explain the product and who it is for, and conversion ads give a reason to buy now, such as an offer or a review. Each stage is shown to a different audience, so each needs its own creative.',
      },
      {
        question: 'How many ad creatives does a product launch need?',
        answer:
          'Enough to test a few angles at every stage. Slick uses four awareness hooks, three consideration ads and three conversion ads, plus a ten image brand carousel and a vertical reel. That gives a new ad account room to find the hook that works without running one image until it tires out.',
      },
      {
        question: 'Is Slick a real shampoo brand?',
        answer:
          'No. Slick is an in house concept created by Calibre Associates to demonstrate brand identity and paid social funnel work. It is labelled as a concept on this page and across our portfolio.',
      },
    ],
    gallery: slickGallery,
    video: {
      src: asset(slickVideoFiles, 'SLICK_reel_TOFU_9x16.mp4'),
      poster: slick('reel_storyboard.webp'),
      label: 'Vertical Video Reel, Top of Funnel Cut',
    },
    finalCtaHeadline: 'Need a Full Funnel Campaign, Not Just a Photo?',
    finalCtaDescription:
      "Book a free consultation and we'll map out the identity, the funnel, and the content needed to actually launch.",
  },
  {
    slug: 'denim',
    serviceSlug: 'brand-identity-development',
    companyName: 'The Denim Co-Ord',
    projectName: 'The Denim Co-Ord, AI Fashion Campaign',
    shortDescription:
      'A concept fashion campaign built in house to demonstrate a virtual photoshoot: one consistent AI generated model in a single denim co-ord outfit, placed across multiple location styled scenes for a full campaign, catalogue, and ad set, produced without an actual photoshoot or travel.',
    category: 'Concept Fashion Campaign, Virtual Photoshoot',
    portfolioCategory: 'Brand Identity',
    platformTags: ['Brand Identity'],
    featured: false,
    isConcept: true,
    highlights: [
      'AI Fashion Photography',
      'Model Consistency',
      'Virtual Photoshoot',
      'Short Form Video Reel',
      'Art Direction',
    ],
    companyLogo: calibreMark,
    socialImage: denim('reel_storyboard.webp'),
    overview:
      'This concept campaign was built to demonstrate a virtual photoshoot: a single consistent AI generated model styled in one denim co-ord, moved through a sequence of location styled scenes for a full campaign, catalogue, and ad set, all produced without an actual photoshoot, a studio day, or travel.',
    about: {
      business: 'Concept Fashion Campaign, In House Demo',
      industry: 'Fashion & Apparel (Concept)',
      location: 'Produced by Calibre Associates',
    },
    goals: [
      'Prove a consistent virtual model can carry a full fashion campaign across locations',
      'Demonstrate campaign, catalogue, and ad ready content without an actual photoshoot',
      'Show how quickly a full look sequence can be produced compared to a real shoot',
      'Package the result as a short form video reel ready to post',
    ],
    challenge:
      'The hardest part of AI generated fashion content is consistency, the same model, the same outfit, the same lighting logic, across shots that are supposed to have been taken in completely different locations on the same day. Most AI fashion generation drifts, the model\'s face changes, the denim shifts tone, the proportions shift shot to shot. The goal was a single model and a single denim co-ord that stayed recognizably consistent across a full location spanning sequence.',
    strategy:
      'Rather than generating one hero shot, we planned this the way a real photoshoot would be planned, one outfit, one model, a defined set of locations and angles, then generated the full sequence to hold that consistency, treating it as a location shoot compressed into a single generation pass instead of an actual flight to shoot on location.',
    solution:
      'Calibre Associates generated a full campaign sequence for a single denim co-ord, a cropped jacket and matching wide leg jeans, on one consistent model, moving her through a colonnaded courtyard walk, a set of blue toned streets with carved wooden doors, and clean studio style portraits, all cut together into a short form vertical video reel with campaign style captions: one outfit, one model, zero photoshoots.',
    process: [
      {
        title: 'Lock the look',
        description: 'Fixed one outfit, a cropped denim jacket with matching wide leg jeans, and one model before any scene was planned.',
      },
      {
        title: 'Plan it like a location shoot',
        description: 'Wrote a shot list the way a real fashion day is planned: a colonnaded courtyard walk, blue toned streets with carved wooden doors, and clean studio portraits.',
      },
      {
        title: 'Consistency passes',
        description: 'Reviewed every frame for the same face, the same denim wash and the same proportions, and dropped any shot where the model or outfit drifted.',
      },
      {
        title: 'Campaign captions',
        description: 'Added caption styling that matches real catalogue and ad copy so the sequence reads like a brand campaign, not a test.',
      },
      {
        title: 'Vertical reel edit',
        description: 'Cut the full sequence into a vertical reel built around one idea: one outfit, one model, zero photoshoots.',
      },
    ],
    processTitle: 'How We Planned the Denim Virtual Photoshoot',
    processDescription: 'One outfit, one model and three settings, planned like a real shoot day.',
    screenshots: {},
    features: [
      'Consistent AI generated model held across every shot',
      'Single denim co-ord styled across studio and on location looks',
      'Multiple location styled scenes without an actual shoot or travel',
      'Full campaign sequence cut into a vertical video reel',
      'Campaign style caption treatment matching real ad formats',
    ],
    designHighlights: [
      'One model, one outfit, held consistent across the full sequence',
      'Studio portraits paired with location styled street and courtyard shots',
      'Blue toned streets and carved wooden doors used as a backdrop',
      'Campaign captions styled to match real catalogue and ad copy',
    ],
    featuresSectionTitle: 'Campaign Deliverables',
    featuresSectionEyebrow: 'WHAT WE PRODUCED',
    businessImpactSummary:
      'As an in house concept, this is not a real client or a real shoot. It exists to demonstrate what a virtual photoshoot can replace, a full location spanning campaign, catalogue, and ad set, built around one consistent model and outfit, without travel or a physical shoot.',
    businessImpact: [
      'Demonstrates a full campaign built without an actual photoshoot',
      'Shows model and outfit consistency across a location spanning sequence',
      'Delivered as a ready to post vertical video reel',
      'Used as a live example when scoping fashion and apparel campaign work',
    ],
    results: [{ label: 'Distinct Looks In One Sequence', value: 3 }],
    faqs: [
      {
        question: 'What is a virtual photoshoot?',
        answer:
          'A virtual photoshoot produces fashion or product imagery with AI instead of a studio day or location travel. The outfit, model and shot list are planned like a real shoot, then generated and checked frame by frame so the result reads as one campaign.',
      },
      {
        question: 'How do you keep an AI model consistent across shots?',
        answer:
          'We lock the model and outfit first, plan every location and angle in advance, and review each frame for face, denim wash and proportions. Any frame that drifts is dropped rather than retouched, so only consistent shots make the final reel.',
      },
      {
        question: 'Is the Denim Co-Ord a real brand or shoot?',
        answer:
          'No. It is an in house concept created by Calibre Associates. The model is AI generated and no physical shoot took place. It is labelled as a concept on this page and across our portfolio.',
      },
    ],
    gallery: denimGallery,
    video: {
      src: asset(denimVideoFiles, 'DENIM_campaign_reel_9x16.mp4'),
      poster: denim('reel_storyboard.webp'),
      label: 'Vertical Campaign Reel',
    },
    finalCtaHeadline: 'Curious What a Virtual Photoshoot Could Do for Your Brand?',
    finalCtaDescription:
      "Book a free consultation and we'll show you what a location spanning campaign could look like without the travel budget.",
  },
];
