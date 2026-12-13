import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import {
  Shirt, Sparkles, UtensilsCrossed, Hotel, Building2, GraduationCap, Store, Gem,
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

const SLUG = 'talent-management-influencer-marketing';

// Not niche specific: these are examples of the brands we source talent for, not a closed list.
const NICHES: IndustryItem[] = [
  { label: 'Fashion and Apparel', icon: Shirt },
  { label: 'Beauty and Skincare', icon: Sparkles },
  { label: 'Jewellery', icon: Gem },
  { label: 'Food and Restaurants', icon: UtensilsCrossed },
  { label: 'Hotels and Hospitality', icon: Hotel },
  { label: 'Real Estate', icon: Building2 },
  { label: 'Education and Coaching', icon: GraduationCap },
  { label: 'Local Businesses and Retail', icon: Store },
];

const TALENT_FAQS: FAQItem[] = [
  {
    question: 'How do I choose an influencer marketing agency in India?',
    answer:
      'Ask three things. Who chooses the creators and on what basis, how usage rights and fees are agreed, and who runs the shoot and the approvals. Calibre Associates is an influencer marketing agency in India that shortlists creators on audience and brand fit, agrees every deliverable and usage right in writing before a shoot, and has a Talent Manager who has worked in front of the camera on brand campaigns herself.',
  },
  {
    question: 'Which cities in India do you run influencer campaigns in?',
    answer:
      'We run campaigns for brands across India. Our head office is in Lucknow and our Talent Manager is based in Agra, and we regularly source creators for brands in Delhi NCR, including Noida and Gurugram, as well as Mumbai, Bengaluru and other cities. Creators can shoot where they are, so a campaign is not limited to the city your brand is in.',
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
      'Manasvi Pathak, Co Founder and Talent Manager at Calibre Associates, leads this service. She is an actress, fashion model and UGC creator with more than five years in front of the camera, so she briefs and coordinates talent the way creators actually work.',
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
          badges={['India Only', 'Any Niche', 'Influencers', 'UGC Creators', 'Models and Actors']}
          secondaryCtaLabel="See What We Handle"
        />

        <ServiceAnswerBlock heading={service.answerHeading!} answer={service.answer!} />

        <div id="portfolio">
          <ServiceContentSection
            eyebrow="WHAT WE HANDLE"
            title="Influencer Marketing, UGC and Talent for Brands in India"
            intro="Three ways brands work with us, from a single UGC video to a face for the whole brand."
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
                    A consistent face for your brand, or the right model or actor for an ad film or shoot. Casting is led by{' '}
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
          description="We are not niche specific. These are some of the brands we source creators and talent for across India, and the list keeps growing."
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
          title="Run by Someone Who Has Been the Talent"
          intro="Our Talent Manager has spent years in front of the camera, and it shows in how briefs are written and shoots are run."
          cards={[
            {
              heading: 'On camera experience',
              body: (
                <>
                  Manasvi Pathak is an actress, fashion model and UGC creator based in Agra with more than five years of
                  commercial, editorial and creator work. See her work on her{' '}
                  <ExternalInlineLink href="https://manasvipathak.netlify.app/portfolio">portfolio</ExternalInlineLink>.
                </>
              ),
            },
            {
              heading: 'Real brand campaigns',
              body: (
                <>
                  Her brand work includes the{' '}
                  <ExternalInlineLink href="https://manasvipathak.netlify.app/work/ap-jewellers-diwali-campaign">A.P Jewellers Diwali campaign</ExternalInlineLink>,
                  a{' '}
                  <ExternalInlineLink href="https://manasvipathak.netlify.app/work/togetha-club-solo-trip-testimonial">Togetha Club travel testimonial</ExternalInlineLink>,
                  the{' '}
                  <ExternalInlineLink href="https://manasvipathak.netlify.app/work/doubletree-hilton-agra-campaign">DoubleTree by Hilton Agra campaign</ExternalInlineLink>{' '}
                  and the{' '}
                  <ExternalInlineLink href="https://manasvipathak.netlify.app/work/kapda-mandir-bridal-fashion-shoot">Kapda Mandir bridal fashion shoot</ExternalInlineLink>.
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

        <ServiceResourceLinks
          service={service}
          intro="Meet the person who leads this service and explore the services that put creator content to work."
          caseStudies={[
            { label: 'Manasvi Pathak, Co Founder and Talent Manager', to: '/our-team/manasvi-pathak', description: 'Actress, fashion model, UGC creator and Talent Manager.' },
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
            { label: 'Manasvi Pathak portfolio', href: 'https://manasvipathak.netlify.app/', description: 'Acting, modelling and UGC work by our Talent Manager.' },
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
