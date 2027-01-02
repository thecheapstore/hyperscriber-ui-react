// Selected influencer marketing and talent management work by Calibre Associates, used on the
// talent management service page, the home page strip and Manasvi Pathak's profile.
// All campaigns were run under Calibre Associates and led by Manasvi Pathak, Co Founder and Talent
// Manager. Some were run directly with the brand and some alongside agency partners, so the copy
// describes "our role" rather than calling every brand a direct client.
// Roster follower counts were read from each public Instagram profile on 31 December 2026; campaign
// only creators were added on 2 January 2027 from the profiles Manasvi shared.

import kartikayImg from '@/assets/influencer/creator-kartikay-gupta.webp';
import komalImg from '@/assets/influencer/creator-komal-jagarwad.webp';
import nickImg from '@/assets/influencer/creator-nick-levchenko.webp';
import ananyaImg from '@/assets/influencer/creator-ananya.webp';
import tusharImg from '@/assets/influencer/creator-tushar-kakkar.webp';
import mahiraImg from '@/assets/influencer/creator-mahira-chaurasia.webp';
// Campaign only creators (shown on their campaign cards, not in the roster)
import srishtiImg from '@/assets/influencer/creator-srishti-jha.webp';
import sakshiImg from '@/assets/influencer/creator-sakshi-trivedi.webp';
import premkumariImg from '@/assets/influencer/creator-prem-kumari-singh.webp';
import anjuImg from '@/assets/influencer/creator-anju-sherawat.webp';
import priyankaImg from '@/assets/influencer/creator-curious-priyanka.webp';
import dikshaImg from '@/assets/influencer/creator-diksha-dixit.webp';
import shagunImg from '@/assets/influencer/creator-shagun-rajput.webp';
import aditiImg from '@/assets/influencer/creator-aditi.webp';
import paririImg from '@/assets/influencer/creator-pariri.webp';
import radhikaImg from '@/assets/influencer/creator-radhika-agrawal.webp';
import shivaniImg from '@/assets/influencer/creator-shivani-verma.webp';
import sanaImg from '@/assets/influencer/creator-sana.webp';
import bhumikaImg from '@/assets/influencer/creator-bhumika-buragohain.webp';
import tysonImg from '@/assets/influencer/creator-tyson-raza.webp';
import yashImg from '@/assets/influencer/creator-yash.webp';
import iramImg from '@/assets/influencer/creator-iram.webp';
import lishaImg from '@/assets/influencer/creator-lisha.webp';
import himaniImg from '@/assets/influencer/creator-himani-suyal.webp';
import meghaImg from '@/assets/influencer/creator-megha-thakur.webp';
import anshikaImg from '@/assets/influencer/creator-anshika-goswami.webp';

import plumLogo from '@/assets/influencer/brand-plum.webp';
import singletonLogo from '@/assets/influencer/brand-the-singleton.webp';
import hugelImg from '@/assets/influencer/brand-hugel.webp';
import carltonLogo from '@/assets/influencer/brand-carlton-london.webp';
import rubysLogo from '@/assets/influencer/brand-rubys-organics.webp';
import blueHeavenLogo from '@/assets/influencer/brand-blue-heaven.webp';
import nykaaLogo from '@/assets/influencer/brand-nykaa.webp';
import osheaLogo from '@/assets/influencer/brand-oshea-herbals.webp';
import boldfitLogo from '@/assets/influencer/brand-boldfit.webp';
import emberstoneLogo from '@/assets/influencer/brand-emberstone.webp';
import togethaLogo from '@/assets/influencer/brand-togetha-club.webp';
import delhiLaserLogo from '@/assets/influencer/brand-delhi-laser-clinic.webp';

import mogedochiLogo from '@/assets/influencer/agency-mogedochi.webp';
import sheenLogo from '@/assets/influencer/agency-sheen-media-house.webp';
import creativeTigersLogo from '@/assets/influencer/agency-creative-tigers.webp';

export const TALENT_SERVICE_PATH = '/services/talent-management-influencer-marketing';

export interface InfluencerBrand {
  id: string;
  name: string;
  /** Square logo; brands without one render as a type tile */
  logo?: string;
  href?: string;
  category: string;
}

export interface Creator {
  id: string;
  name: string;
  handle: string;
  image: string;
  followers: string;
  niche: string;
  campaignId: string;
  /** Where the handle lives; Instagram unless set */
  platform?: 'instagram' | 'youtube';
  /** false = shown only on its campaign cards, never in the "Creators we have managed" roster or the home strip */
  roster?: boolean;
}

export interface Campaign {
  id: string;
  number: string;
  brandIds: string[];
  /** Display name, e.g. "HUGEL × Emberstone" */
  brandLabel: string;
  title: string;
  category: string;
  role: string;
  outcome: string;
  /** Optional headline figure shown large on the card */
  highlight?: { value: string; label: string };
  creatorIds?: string[];
  featured?: boolean;
}

export interface AgencyPartner {
  id: string;
  name: string;
  logo: string;
  href: string;
}

const ig = (handle: string) => `https://www.instagram.com/${handle}/`;

export const INFLUENCER_BRANDS: InfluencerBrand[] = [
  { id: 'plum', name: 'Plum', logo: plumLogo, href: 'https://plumgoodness.com/', category: 'Beauty and skincare' },
  { id: 'singleton', name: 'The Singleton', logo: singletonLogo, href: 'https://www.malts.com/en/the-singleton', category: 'Premium spirits' },
  { id: 'hugel', name: 'HUGEL', logo: hugelImg, href: ig('hugelthug'), category: 'Live music' },
  { id: 'emberstone', name: 'Emberstone Irish Whiskey', logo: emberstoneLogo, href: ig('emberstoneirishwhiskey'), category: 'Premium spirits' },
  { id: 'carlton', name: 'Carlton London', logo: carltonLogo, href: 'https://www.carltonlondon.co.in/', category: 'Fragrance and fashion' },
  { id: 'rubys', name: "Ruby's Organics", logo: rubysLogo, href: 'https://rubysorganics.in/', category: 'Beauty and makeup' },
  { id: 'blueheaven', name: 'Blue Heaven', logo: blueHeavenLogo, href: ig('blueheavencosmetics'), category: 'Beauty and makeup' },
  { id: 'nykaa', name: 'Nykaa', logo: nykaaLogo, href: 'https://www.nykaa.com/', category: 'Beauty retail' },
  { id: 'togetha', name: 'Togetha Club', logo: togethaLogo, href: ig('togetha.club'), category: 'Travel' },
  { id: 'oshea', name: "O'Shea Herbals", logo: osheaLogo, href: 'https://www.osheaherbals.com/', category: 'Herbal skincare' },
  { id: 'boldfit', name: 'Boldfit', logo: boldfitLogo, href: 'https://www.boldfit.com/', category: 'Fitness and activewear' },
  { id: 'delhilaser', name: 'Delhi Laser Clinic', logo: delhiLaserLogo, href: ig('delhilaserclinic_'), category: 'Dermatology' },
];

export const brandById = (id: string) => INFLUENCER_BRANDS.find((b) => b.id === id);

export const CREATORS: Creator[] = [
  { id: 'kartikay', name: 'Kartikay Gupta', handle: 'bykartikay', image: kartikayImg, followers: '104K', niche: 'Lifestyle creator, Delhi, 350K+ on YouTube', campaignId: 'singleton' },
  { id: 'komal', name: 'Komal Jagarwad', handle: 'komal_jagarwad_', image: komalImg, followers: '101K', niche: 'Lifestyle, fashion, beauty and food', campaignId: 'singleton' },
  { id: 'nick', name: 'Nick Levchenko', handle: 'nick_levchenko_', image: nickImg, followers: '131K', niche: 'Comedy creator', campaignId: 'singleton' },
  { id: 'tushar', name: 'Tushar Kakkar', handle: 'tusharkakkar_', image: tusharImg, followers: '135K', niche: 'Creator', campaignId: 'hugel-emberstone' },
  { id: 'ananya', name: 'Ananya', handle: 'ananya05.exe', image: ananyaImg, followers: '31K', niche: 'Creator', campaignId: 'hugel-emberstone' },
  { id: 'mahira', name: 'Mahira Chaurasia', handle: 'mahirachaurasia', image: mahiraImg, followers: '214K', niche: 'Actor, model and UGC creator', campaignId: 'delhi-laser-clinic' },
  { id: 'srishti', name: 'Srishti Jha', handle: 'Srriisshhh', image: srishtiImg, followers: '', niche: 'YouTube creator', campaignId: 'boldfit', platform: 'youtube', roster: false },
  { id: 'sakshi', name: 'Sakshi Trivedi', handle: 'sakshitrivedi04', image: sakshiImg, followers: '', niche: 'YouTube creator', campaignId: 'boldfit', platform: 'youtube', roster: false },
  { id: 'premkumari', name: 'Prem Kumari Singh', handle: 'premkumarisingh7267', image: premkumariImg, followers: '', niche: 'Yoga instructor and YouTube creator', campaignId: 'boldfit', platform: 'youtube', roster: false },
  { id: 'anju', name: 'Anju Sherawat', handle: 'anju_sherawat._', image: anjuImg, followers: '61K', niche: 'Creator', campaignId: 'plum', roster: false },
  { id: 'priyanka', name: 'Curious Priyanka', handle: 'wear.with.curious', image: priyankaImg, followers: '10K', niche: 'Content creator', campaignId: 'plum', roster: false },
  { id: 'diksha', name: 'Diksha Dixit', handle: 'diksha_dixitt', image: dikshaImg, followers: '67K', niche: 'Creator', campaignId: 'blueheaven', roster: false },
  { id: 'shagun', name: 'Shagun Rajput', handle: 'shagun_._rajput', image: shagunImg, followers: '25K', niche: 'Creator', campaignId: 'blueheaven', roster: false },
  { id: 'aditi', name: 'Aditi', handle: 'aforaditea', image: aditiImg, followers: '26K', niche: 'Fashion and beauty creator', campaignId: 'blueheaven', roster: false },
  { id: 'pariri', name: 'Pariri', handle: 'p4ririi_', image: paririImg, followers: '5.5K', niche: 'Creator', campaignId: 'rubys', roster: false },
  { id: 'radhika', name: 'Radhika Agrawal', handle: 'radhikaa.ag_', image: radhikaImg, followers: '2.8K', niche: 'Creator', campaignId: 'rubys', roster: false },
  { id: 'shivani', name: 'Shivani Verma', handle: 'shivani_verma_1999__', image: shivaniImg, followers: '47K', niche: 'Creator', campaignId: 'nykaa', roster: false },
  { id: 'sana', name: 'Sana', handle: 'sanaaaa.aaa', image: sanaImg, followers: '24K', niche: 'Creator', campaignId: 'nykaa', roster: false },
  { id: 'bhumika', name: 'Bhumika Buragohain', handle: 'bhumikaburagohain_', image: bhumikaImg, followers: '24K', niche: 'Creator', campaignId: 'nykaa', roster: false },
  { id: 'tyson', name: 'Tyson Raza', handle: 'tyson_raza', image: tysonImg, followers: '45K', niche: 'Fashion and lifestyle creator', campaignId: 'oshea', roster: false },
  { id: 'yash', name: 'Yash', handle: 'the.velvetheir', image: yashImg, followers: '89K', niche: 'Creator', campaignId: 'oshea', roster: false },
  { id: 'iram', name: 'Iram', handle: 'iramm.irl', image: iramImg, followers: '59K', niche: 'Beauty creator', campaignId: 'carlton', roster: false },
  { id: 'lisha', name: 'Lisha', handle: 'lisha_healingsoul', image: lishaImg, followers: '30K', niche: 'Luxury and beauty creator', campaignId: 'carlton', roster: false },
  { id: 'himani', name: 'Himani Suyal', handle: 'himani_suyal07', image: himaniImg, followers: '10K', niche: 'Creator', campaignId: 'togetha', roster: false },
  { id: 'megha', name: 'Megha Thakur', handle: 'the_megha_thakur', image: meghaImg, followers: '4.4K', niche: 'Creator', campaignId: 'togetha', roster: false },
  { id: 'anshika', name: 'Anshika Goswami', handle: 'anshikayay', image: anshikaImg, followers: '5.4K', niche: 'Creator', campaignId: 'togetha', roster: false },
];

export const creatorById = (id: string) => CREATORS.find((c) => c.id === id);
/** The selected roster shown as its own section (the original six). Campaign only creators are left out. */
export const ROSTER_CREATORS = CREATORS.filter((c) => c.roster !== false);
export const creatorInstagram = (c: Creator) =>
  c.platform === 'youtube' ? `https://www.youtube.com/@${c.handle}` : ig(c.handle);

export const CAMPAIGNS: Campaign[] = [
  {
    id: 'plum',
    number: '01',
    brandIds: ['plum'],
    brandLabel: 'Plum',
    title: 'Jelly Serum launch',
    category: 'Beauty and skincare launch',
    role: 'Brought beauty and skincare creators onto the launch of the new Jelly Serum through a mix of paid and barter partnerships.',
    outcome: 'Creator content reached more than 1 crore people (10 million) during the launch.',
    highlight: { value: '1 Cr+', label: 'reach' },
    featured: true,
    creatorIds: ['anju', 'priyanka'],
  },
  {
    id: 'oshea',
    number: '02',
    brandIds: ['oshea'],
    brandLabel: "O'Shea Herbals",
    title: 'Large scale creator activation',
    category: 'Herbal skincare',
    role: 'Handled creator sourcing, onboarding and coordination at scale for one activation.',
    outcome: 'More than 1,000 creators sourced, onboarded and coordinated for a single campaign, our largest to date.',
    highlight: { value: '1,000+', label: 'creators' },
    featured: true,
    creatorIds: ['tyson', 'yash'],
  },
  {
    id: 'singleton',
    number: '03',
    brandIds: ['singleton'],
    brandLabel: 'The Singleton',
    title: 'Premium brand event',
    category: 'Premium spirits event',
    role: 'Managed and coordinated creators with more than 100,000 followers each for the brand\u2019s premium event.',
    outcome: 'High reach creators attended and covered the event, turning one evening into creator led coverage for the brand.',
    highlight: { value: '100K+', label: 'followers per creator' },
    creatorIds: ['kartikay', 'komal', 'nick'],
  },
  {
    id: 'hugel-emberstone',
    number: '04',
    brandIds: ['hugel', 'emberstone'],
    brandLabel: 'HUGEL × Emberstone',
    title: 'Make The Girls Dance concert, New Delhi',
    category: 'Concert and live event',
    role: 'Ran creator collaborations for the partnership between French DJ and producer HUGEL and Emberstone Irish Whiskey at HUGEL\u2019s concert at Baansera Park on 26 December 2026.',
    outcome: 'Creators covered the night from the ground, carrying the Emberstone partnership to their own audiences.',
    creatorIds: ['tushar', 'ananya'],
  },
  {
    id: 'carlton',
    number: '05',
    brandIds: ['carlton'],
    brandLabel: 'Carlton London',
    title: 'Diwali and Bhai Dooj perfume campaigns',
    category: 'Festive fragrance campaign',
    role: 'Ran influencer campaigns for the Carlton London perfume range across two festive moments, Diwali and Bhai Dooj.',
    outcome: 'Creator content timed to the festive gifting season kept the perfume range visible through both occasions.',
    creatorIds: ['iram', 'lisha'],
  },
  {
    id: 'rubys',
    number: '06',
    brandIds: ['rubys'],
    brandLabel: "Ruby's Organics",
    title: 'Lip tint, lipstick and concealer launches',
    category: 'Beauty product launch',
    role: 'Partnered with beauty creators through paid and barter collaborations to introduce newly launched lip tints, lipsticks and concealers.',
    outcome: 'Three new product lines introduced to beauty and makeup audiences through creators they already follow.',
    creatorIds: ['pariri', 'radhika'],
  },
  {
    id: 'blueheaven',
    number: '07',
    brandIds: ['blueheaven'],
    brandLabel: 'Blue Heaven',
    title: 'Beauty influencer programme',
    category: 'Beauty and makeup',
    role: 'Sourced and onboarded beauty influencers for brand promotions and product focused collaborations.',
    outcome: 'A wider presence for Blue Heaven inside beauty creator communities, built product by product.',
    creatorIds: ['diksha', 'shagun', 'aditi'],
  },
  {
    id: 'nykaa',
    number: '08',
    brandIds: ['nykaa'],
    brandLabel: 'Nykaa',
    title: 'Sale campaign',
    category: 'Beauty retail sale',
    role: 'Coordinated influencer collaborations around Nykaa\u2019s sale campaigns.',
    outcome: 'Sale announcements carried by creators to their followers during the sale window, alongside the brand\u2019s own channels.',
    creatorIds: ['shivani', 'sana', 'bhumika'],
  },
  {
    id: 'togetha',
    number: '09',
    brandIds: ['togetha'],
    brandLabel: 'Togetha Club',
    title: 'Travel creator experiences',
    category: 'Travel',
    role: 'Sourced and onboarded creators for brand led travel experiences and collaborations.',
    outcome: 'New creators added to the Togetha Club network, with travel content shared across their audiences.',
    creatorIds: ['himani', 'megha', 'anshika'],
  },
  {
    id: 'boldfit',
    number: '10',
    brandIds: ['boldfit'],
    brandLabel: 'Boldfit',
    title: 'Fitness and activewear campaign',
    category: 'Fitness and activewear',
    role: 'Coordinated creators for product based promotions for the fitness and activewear brand.',
    outcome: 'Product led creator content that put Boldfit in front of fitness, lifestyle and activewear audiences.',
    creatorIds: ['srishti', 'sakshi', 'premkumari'],
  },
  {
    id: 'delhi-laser-clinic',
    number: '11',
    brandIds: ['delhilaser'],
    brandLabel: 'Delhi Laser Clinic',
    title: 'Dermatology clinic collaboration',
    category: 'Luxury dermatology',
    role: 'Brought in an on camera creator for a luxury dermatology and laser clinic.',
    outcome: 'A clinic collaboration fronted by actor and creator Mahira Chaurasia, followed by more than 200,000 people.',
    creatorIds: ['mahira'],
  },
];

export const AGENCY_PARTNERS: AgencyPartner[] = [
  { id: 'mogedochi', name: 'Mogedochi', logo: mogedochiLogo, href: ig('mogedochi') },
  { id: 'sheen', name: 'Sheen Media House', logo: sheenLogo, href: ig('sheenmediahouse') },
  { id: 'creativetigers', name: 'Creative Tigers', logo: creativeTigersLogo, href: ig('creativetigers.live') },
];

export const TALENT_HEADLINE_STATS = [
  { value: '100+', label: 'brands partnered with' },
  { value: '1 Cr+', label: 'reach on a single launch' },
  { value: '1,000+', label: 'creators onboarded in one campaign' },
  { value: 'Pan India', label: 'creator network' },
];

export const TALENT_CAPABILITIES = [
  'Strategic influencer marketing',
  'Large scale creator onboarding',
  'Nano, micro and macro influencer management',
  'Product launch campaigns',
  'Event and concert influencer marketing',
  'Paid and barter collaborations',
  'Pan India creator sourcing',
  'Campaign management and execution',
];
