import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Shirt, Sparkles, Dumbbell, Plane, Music, Wine, ShoppingBag, Store,
} from 'lucide-react';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Seo from '@/components/seo/Seo';
import { services } from '@/components/services/data/services';
import { pageTransition } from '@/lib/motion';

import ServiceHero from '@/components/services/sections/ServiceHero';
import WhyChooseUs from '@/components/services/sections/WhyChooseUs';
import ProcessTimeline, { type TimelineStep } from '@/components/services/sections/ProcessTimeline';
import StatsSection from '@/components/services/sections/StatsSection';
import FinalCTA from '@/components/services/sections/FinalCTA';
import IndustryIconGrid, { type IndustryItem } from '@/components/services/shared/IndustryIconGrid';
import FAQSection, { type FAQItem } from '@/components/services/sections/FAQSection';
import ServiceAnswerBlock from '@/components/services/sections/ServiceAnswerBlock';
import ServiceContentSection, { ExternalInlineLink, InlineLink } from '@/components/services/sections/ServiceContentSection';
import ServiceResourceLinks from '@/components/services/sections/ServiceResourceLinks';
import { buildServiceJsonLd, getServiceSeo } from '@/components/services/lib/serviceSchema';
import SelectedCampaigns from '@/components/services/talent/SelectedCampaigns';
import CreatorRoster from '@/components/services/talent/CreatorRoster';
import BrandWall from '@/components/services/talent/BrandWall';
import InfluencerCityLinks from '@/components/services/talent/InfluencerCityLinks';

const SLUG = 'talent-management-influencer-marketing';

// Not niche specific: these are examples of the brands we source talent for, not a closed list.
const NICHES: IndustryItem[] = [
  { label: 'Beauty and Skincare', icon: Sparkles },
  { label: 'Fashion and Fragrance', icon: Shirt },
  { label: 'Fitness and Activewear', icon: Dumbbell },
  { label: 'Travel and Lifestyle', icon: Plane },
  { label: 'Concerts and Live Events', icon: Music },
  { label: 'Premium Spirits', icon: Wine },
  { label: 'Beauty Retail and Sales', icon: ShoppingBag },
  { label: 'Local Businesses and Retail', icon: Store },
];

const TALENT_FAQS: FAQItem[] = [
  {
    question: 'How do I choose an influencer marketing agency in India?',
    answer:
      'Ask three things. Who chooses the creators and on what basis, how usage rights and fees are agreed, and who runs the shoot and the approvals. Calibre Associates is an influencer marketing agency in India that shortlists creators on audience and brand fit, agrees every deliverable and usage right in writing before a shoot, and can show its own selected work, including launches for Plum and Ruby\'s Organics, an event for The Singleton and a campaign with more than 1,000 creators for O\'Shea Herbals.',
  },
  {
    question: 'Which cities in India do you run influencer campaigns in?',
    answer:
      'We run campaigns for brands across India, including Delhi NCR, Mumbai, Bengaluru, Hyderabad, Chennai, Kolkata, Pune, Ahmedabad, Jaipur, Chandigarh and Indore. Every campaign is run in hybrid mode by our Talent Manager, Manasvi Pathak, and creators can shoot where they are, so a campaign is not limited to the city your brand is in.',
  },
  {
    question: 'What is the difference between talent management and influencer marketing?',
    answer:
      'Influencer marketing is the campaign: creators with an audience promote your brand to their followers. Talent management is the work around the people: finding the right creators, models, actors or UGC talent, briefing them, agreeing terms and coordinating every shoot and approval. We do both together, so the campaign and the people running it are handled by one team.',
  },
  {
    question: 'Do you only work with brands in one niche?',
    answer:
      'No. We are not niche specific. We source talent for fashion, beauty, jewellery, food, hospitality, real estate, education and local businesses, and for anything else, as long as we can find creators whose audience genuinely fits the brand. Every shortlist starts from your product and your customer, not from a fixed roster.',
  },
  {
    question: 'Which locations do you cover for talent management and influencer marketing?',
    answer:
      'This service is for brands in India. We source creators, models, actors and UGC talent across India, and our Talent Manager is based in Agra, Uttar Pradesh. Our website, SEO and advertising services also serve businesses in the United States, but talent management and influencer marketing are India only.',
  },
  {
    question: 'What is a UGC creator, and how is it different from an influencer?',
    answer:
      'A UGC creator makes content for your brand to post or run as ads, such as talking head videos, product demos and reviews, and is paid for the content rather than for reach. An influencer posts to their own audience, so you are also paying for that reach. Many brands use both: influencers for awareness and UGC creators for ad creative that converts.',
  },
  {
    question: 'Who manages the creators and talent?',
    answer:
      'Manasvi Pathak, Co Founder and Talent Manager at Calibre Associates, leads this service and has led every campaign on this page, from creator sourcing and briefs to event coordination and delivery.',
  },
  {
    question: 'Which brands have you run influencer campaigns for?',
    answer:
      'We have partnered with more than 100 brands. Selected work includes Plum, Nykaa, The Singleton, Carlton London, Ruby\'s Organics, Blue Heaven, O\'Shea Herbals, Boldfit, Togetha Club, Delhi Laser Clinic and the HUGEL and Emberstone Irish Whiskey concert in New Delhi. Some of these were run directly with the brand and some alongside agency partners.',
  },
  {
    question: 'Can you manage a large creator campaign or an event?',
    answer:
      'Yes. Our largest single campaign so far, for O\'Shea Herbals, involved sourcing, onboarding and coordinating more than 1,000 creators. We also run creators at live events, such as The Singleton\'s premium event and HUGEL\'s Make The Girls Dance concert in New Delhi.',
  },
  {
    question: 'How much does an influencer marketing campaign cost?',
    answer:
      'It depends on the number and size of creators, the content you need and how you want to use it, for example organic posts only or paid ads as well. We scope every campaign on a free consultation and share a clear quote, including talent fees and usage, before anything is booked.',
  },
  {
    question: 'Can the creator content be used in our paid ads?',
    answer:
      'Yes, when usage rights are agreed upfront, and we agree them before any shoot. UGC and creator videos often perform well as Meta and Instagram ads because they look native to the feed. Our lead generation and paid advertising team can run those ads for you.',
  },
];

const talentProcess: TimelineStep[] = [
  { title: 'Discovery Call', description: 'We learn your product, customer, budget and what the campaign needs to achieve.' },
  { title: 'Talent Brief', description: 'We define the kind of creators or talent that fit, the content formats and the deliverables.' },
  { title: 'Shortlist', description: 'You get a shortlist of creators, models or actors chosen for audience and brand fit.' },
  { title: 'Outreach and Terms', description: 'We handle outreach and agree fees, deliverables, usage rights and timelines in writing.' },
  { title: 'Shoot Coordination', description: 'Briefs, scripts, product handover and shoot days are coordinated on one timeline.' },
  { title: 'Review and Approvals', description: 'Drafts come back through us, so feedback is clear and revisions stay on brief.' },
  { title: 'Publishing and Ads', description: 'Content goes live on creator profiles, your own channels or as paid ads.' },
  { title: 'Wrap Up', description: 'We review what worked and use it to plan the next round of creators and content.' },
];

const TalentManagementInfluencerMarketing = () => {
  const service = services.find((s) => s.slug === SLUG)!;

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <Seo {...getServiceSeo(service)} jsonLd={buildServiceJsonLd(service, TALENT_FAQS, ['India'])} />

      <Navbar />

      <main className="mt-16">
        <ServiceHero
          service={service}
          badges={['100+ Brands', '1 Cr+ Reach', '1,000+ Creators', 'Pan India', 'Events and Launches']}
          secondaryCtaLabel="See Selected Work"
        />

        <ServiceAnswerBlock heading={service.answerHeading!} answer={service.answer!} />

        <SelectedCampaigns />

        <CreatorRoster />

        <BrandWall />

        <div>
          <ServiceContentSection
            eyebrow="WHAT WE HANDLE"
            title="Influencer Marketing, UGC and Talent for Brands in India"
            intro="Three ways brands work with us, from a single UGC video to a campaign with hundreds of creators."
            cards={[
              {
                heading: 'Influencer campaigns',
                body: (
                  <>
                    Creators who already speak to your customer, chosen for audience fit and engagement rather than follower
                    count alone. We follow the{' '}
                    <ExternalInlineLink href="https://www.ascionline.in/">ASCI</ExternalInlineLink> influencer advertising
                    guidelines, so paid partnerships are clearly disclosed.
                  </>
                ),
              },
              {
                heading: 'UGC creator content',
                body: (
                  <>
                    Talking head videos, product demos and reviews made for your channels and ads. Pair it with our{' '}
                    <InlineLink to="/services/video-editing">video editing services</InlineLink> to cut every clip into Reels and
                    ad variations.
                  </>
                ),
              },
              {
                heading: 'Brand ambassadors and casting',
                body: (
                  <>
                    A consistent face for your brand, or the right model or actor for an ad film, shoot or event. Casting and
                    every campaign are led by{' '}
                    <InlineLink to="/our-team/manasvi-pathak">Manasvi Pathak, our Co Founder and Talent Manager</InlineLink>.
                  </>
                ),
              },
            ]}
          />
        </div>

        <IndustryIconGrid
          items={NICHES}
          eyebrow="ANY NICHE"
          title="Talent for Every Kind of Brand"
          description="We are not niche specific. These are the categories our selected work covers, and we source creators for other kinds of brands across India too."
        />

        <WhyChooseUs
          reasons={service.whyChooseReasons!}
          eyebrow="WHY CALIBRE ASSOCIATES"
          title="Why Brands Choose Us for Talent and Influencer Marketing"
          description="The right face for a campaign is the one whose audience, style and values already match the brand. Everything we do starts there."
        />

        <ProcessTimeline
          process={talentProcess}
          eyebrow="OUR PROCESS"
          title="How We Run a Talent or Influencer Campaign"
          description="One timeline from the first call to content going live, with nothing left for you to chase."
        />

        <StatsSection stats={service.stats} />

        <ServiceContentSection
          tone="canvas"
          eyebrow="WHO LEADS IT"
          title="One Talent Manager Behind Every Campaign"
          intro="Every campaign on this page was led by the same person, so brands get one point of contact from brief to delivery."
          cards={[
            {
              heading: 'Led by our Co Founder',
              body: (
                <>
                  <InlineLink to="/our-team/manasvi-pathak">Manasvi Pathak, Co Founder and Talent Manager</InlineLink>, runs
                  creator sourcing, briefs, terms, events and approvals for every talent and influencer campaign we take on.
                </>
              ),
            },
            {
              heading: 'Nano, micro and macro creators',
              body: (
                <>
                  From creators with a few thousand engaged followers to names followed by more than 200,000 people, we pick the
                  mix that fits the brief and the budget, not the biggest numbers by default.
                </>
              ),
            },
            {
              heading: 'One team behind the content',
              body: (
                <>
                  Creator content can feed straight into{' '}
                  <InlineLink to="/services/social-media-marketing">social media marketing</InlineLink> and{' '}
                  <InlineLink to="/services/lead-generation-paid-advertising">paid advertising</InlineLink> without a handoff
                  between agencies.
                </>
              ),
            },
          ]}
        />

        <InfluencerCityLinks
          title="Influencer Marketing Agency by City"
          intro="We run creator campaigns for brands across India, each one in hybrid mode under our Talent Manager. Pick your city for how we plan campaigns there."
          tone="soft"
        />

        <ServiceResourceLinks
          service={service}
          intro="Meet the person who leads this service and explore the services that put creator content to work."
          caseStudies={[
            { label: 'Manasvi Pathak, Co Founder and Talent Manager', to: '/our-team/manasvi-pathak', description: 'Leads every talent and influencer campaign at Calibre Associates.' },
            { label: 'Brand identity development', to: '/services/brand-identity-development', description: 'The identity and campaign content creators work from.' },
            { label: 'Social media marketing', to: '/services/social-media-marketing', description: 'Content calendars and posting that creator content plugs into.' },
          ]}
          moreLinks={[
            { label: 'All Calibre Associates services', to: '/services' },
            { label: 'Influencer marketing agency in India', to: '/locations/india/' },
            { label: 'Influencer marketing agency in Delhi NCR, Noida and Gurugram', to: '/locations/delhi-ncr-india/' },
            { label: 'Influencer marketing and digital marketing in Agra', to: '/locations/agra-india/' },
            { label: 'Digital marketing agency in Lucknow, India', to: '/locations/lucknow-india' },
            { label: 'Start a talent or influencer campaign', to: '/contact' },
          ]}
          external={[
            { label: 'ASCI influencer advertising guidelines', href: 'https://www.ascionline.in/', description: 'Disclosure rules for influencer content in India.' },
          ]}
        />

        <FAQSection
          faqs={TALENT_FAQS}
          eyebrow="TALENT AND INFLUENCER FAQS"
          title="Your Talent and Influencer Marketing Questions, Answered"
          description="Common questions brands ask before running their first creator or influencer campaign."
        />

        <FinalCTA headline={service.finalCtaHeadline!} description={service.finalCtaDescription!} />
      </main>

      <Footer />
    </motion.div>
  );
};

export default TalentManagementInfluencerMarketing;
