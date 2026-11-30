import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { FileDown, CheckSquare } from 'lucide-react';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import Seo from '@/components/seo/Seo';
import FinalCTA from '@/components/services/sections/FinalCTA';
import FAQSection, { type FAQItem } from '@/components/services/sections/FAQSection';
import { Link } from '@/lib/routerLink';
import { buildFaqSchema } from '@/lib/faqSchema';
import { SITE_URL, absUrl, breadcrumbSchema } from '@/lib/seo';
import { pageTransition, staggerContainer, fadeUp, viewportOnce } from '@/lib/motion';

const PATH = '/free-website-checklist';
const PDF_URL = '/downloads/calibre-10-point-website-checklist.pdf';
const PAGE_TITLE = 'Free Website Checklist for Service Businesses | Calibre Associates';
const PAGE_DESCRIPTION =
  'Free 10 point website checklist for local service businesses. Quick tests for calls, forms, speed, local SEO and Google Business Profile. Download the PDF.';

interface Check {
  title: string;
  body: string;
  test: string;
  /** Optional internal link that explains the fix in more depth. */
  link?: { label: string; to: string };
}

const PART_ONE: Check[] = [
  {
    title: 'Your phone number is visible in two seconds',
    body: 'It should sit at the top of the page on mobile, without scrolling or opening a menu.',
    test: 'Open your homepage on your phone and start counting.',
  },
  {
    title: 'Tapping the number actually dials',
    body: 'A number shown as plain text or inside an image forces people to copy it. Many will not bother.',
    test: 'Tap it. Your phone app should open with the number filled in.',
  },
  {
    title: 'The headline says what you do and where',
    body: '"Tree removal and trimming in Rochester, NY" beats "Quality service you can trust". Visitors and Google both need the service and the place.',
    test: 'Could a stranger tell your service and city from the first line?',
  },
  {
    title: 'One clear action above the fold',
    body: 'A single obvious button such as "Call now" or "Get a free estimate", repeated as people scroll.',
    test: 'Is there one main button, or five competing ones?',
  },
  {
    title: 'Your contact form really works',
    body: 'Forms break quietly after plugin updates or email changes, and nobody notices for weeks.',
    test: 'Submit your own form. Did it arrive within a minute? Did the customer get a confirmation?',
  },
];

const PART_TWO: Check[] = [
  {
    title: 'It loads fast on mobile',
    body: 'Heavy images and too many plugins are the usual cause of slow pages.',
    test: 'Run your homepage through Google PageSpeed Insights and check the mobile result.',
    link: { label: 'website development for small businesses', to: '/services/website-development' },
  },
  {
    title: 'Every core service has its own page',
    body: 'One page listing everything rarely ranks for anything. Give each main service a page that explains what is included and answers common questions.',
    test: 'Search "your service + your city". Which of your pages comes up?',
    link: { label: 'local SEO services', to: '/services/seo' },
  },
  {
    title: 'Town pages carry real local detail',
    body: 'Copying a page and swapping the city name helps nobody. Mention local conditions, neighbourhoods and the work you actually do there.',
    test: 'Read one town page like a local would. Does it sound like you know the place?',
  },
  {
    title: 'Your Google Business Profile is complete',
    body: 'Right primary category, every service listed, accurate hours, real job photos, recent updates and a reply to every review.',
    test: 'Search your business name on Google Maps and compare it with your top competitor.',
  },
  {
    title: 'Proof sits next to the button',
    body: 'Real reviews, real job photos and any licences or insurance, placed where people decide to call, not hidden on another page.',
    test: 'Can you see proof within one scroll of your main button?',
  },
];

const BONUS: Check[] = [
  {
    title: 'You know where every lead came from',
    body: 'Google Maps, an ad, a referral or a yard sign. Without it, every marketing decision is a guess.',
    test: 'Fix it with call tracking numbers, tagged ad links and a "How did you hear about us?" field.',
  },
  {
    title: 'You reply before your competitor does',
    body: 'When a homeowner asks three companies for a quote, the first useful reply often wins the job.',
    test: 'Request a quote from your own business after hours and time the reply.',
    link: { label: 'AI automation for small businesses', to: '/services/ai-automation-solutions' },
  },
];

const CHECKLIST_FAQS: FAQItem[] = [
  {
    question: 'Who is this website checklist for?',
    answer:
      'It is written for local service businesses such as tree service, lawn care, landscaping, roofing and other home service companies, but most of the checks apply to any small business website that depends on calls and enquiries.',
  },
  {
    question: 'Do I need technical skills to use it?',
    answer:
      'No. Every check comes with a simple test you can do on your own phone in about a minute, such as tapping your phone number or submitting your own contact form.',
  },
  {
    question: 'What should I fix first?',
    answer:
      'Start with checks 1 to 5. They decide whether people who already found you can actually call or enquire, so fixing them recovers leads you are already paying for. Speed, service pages and local SEO come next.',
  },
  {
    question: 'Can Calibre Associates run this checklist for me?',
    answer:
      'Yes. Book a free consultation and we will look at your website, your Google Business Profile and how leads reach you, then give you practical next steps, whether or not we end up working together.',
  },
];

const checkSchema = {
  '@context': 'https://schema.org',
  '@type': 'WebPage',
  '@id': `${absUrl(PATH)}#webpage`,
  url: absUrl(PATH),
  name: PAGE_TITLE,
  description: PAGE_DESCRIPTION,
  isPartOf: { '@id': `${SITE_URL}/#website` },
  publisher: { '@id': `${SITE_URL}/#organization` },
  inLanguage: 'en',
  mainEntity: {
    '@type': 'ItemList',
    name: 'The 10 point website checklist for service businesses',
    itemListElement: [...PART_ONE, ...PART_TWO].map((c, i) => ({ '@type': 'ListItem', position: i + 1, name: c.title })),
  },
  associatedMedia: {
    '@type': 'MediaObject',
    name: 'Calibre Associates 10 point website checklist (PDF)',
    encodingFormat: 'application/pdf',
    contentUrl: `${SITE_URL}${PDF_URL}`,
  },
};

const DownloadButton = ({ className = '' }: { className?: string }) => (
  <a
    href={PDF_URL}
    download
    className={`inline-flex items-center gap-2 rounded-pill bg-ink text-canvas px-6 py-3 font-medium hover:opacity-90 transition-opacity ${className}`}
  >
    <FileDown className="h-5 w-5" aria-hidden />
    Download the free PDF
  </a>
);

const CheckList = ({ items, start }: { items: Check[]; start?: number }) => (
  <motion.ol
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
    variants={staggerContainer}
    className="space-y-4"
  >
    {items.map((c, i) => (
      <motion.li key={c.title} variants={fadeUp} className="flex gap-4 rounded-2xl border border-hairline bg-canvas p-5 md:p-6">
        <span
          aria-hidden
          className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-ink text-canvas font-semibold"
        >
          {start ? start + i : '+'}
        </span>
        <div>
          <h3 className="text-lg md:text-xl mb-1">{c.title}</h3>
          <p className="text-ink/70">{c.body}</p>
          <p className="mt-2 text-sm text-ink/80">
            <strong>Test:</strong> {c.test}
          </p>
          {c.link && (
            <p className="mt-2 text-sm">
              Need help? See our <Link to={c.link.to} className="underline underline-offset-4">{c.link.label}</Link>.
            </p>
          )}
        </div>
      </motion.li>
    ))}
  </motion.ol>
);

const FreeWebsiteChecklist = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <Seo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        path={PATH}
        jsonLd={[
          checkSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'Free Website Checklist', path: PATH },
          ]),
          buildFaqSchema(CHECKLIST_FAQS),
        ]}
      />
      <Navbar />

      <main className="mt-16">
        <section className="pt-32 pb-16 bg-canvas">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="text-center max-w-3xl mx-auto"
            >
              <nav aria-label="Breadcrumb" className="mb-6 text-sm text-ink/60 flex justify-center gap-2">
                <Link to="/" className="hover:text-ink transition-colors">Home</Link>
                <span>/</span>
                <span className="text-ink">Free Website Checklist</span>
              </nav>
              <span className="eyebrow inline-block py-1.5 px-4 mb-6 rounded-pill bg-surface-soft">FREE CHECKLIST</span>
              <h1 className="mb-6">The 10 Point Website Checklist for Service Businesses</h1>
              <p className="text-ink/70 text-body-lg mb-8">
                Ten quick checks we run on every local service website before we talk about design. Most take under a
                minute, need no technical skills, and show you exactly where calls and estimate requests are slipping away.
              </p>
              <DownloadButton />
              <p className="mt-4 text-sm text-ink/60">Free 4 page PDF. No email or sign up needed.</p>
            </motion.div>
          </div>
        </section>

        <section className="py-16 md:py-20 bg-surface-soft">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <CheckSquare className="h-6 w-6" aria-hidden />
              <h2 className="text-2xl md:text-3xl">Part 1: Can customers reach you?</h2>
            </div>
            <p className="text-ink/70 mb-8">Open your website on your phone, not your laptop. That is how most homeowners will see it.</p>
            <CheckList items={PART_ONE} start={1} />
          </div>
        </section>

        <section className="py-16 md:py-20 bg-canvas">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <div className="flex items-center gap-3 mb-2">
              <CheckSquare className="h-6 w-6" aria-hidden />
              <h2 className="text-2xl md:text-3xl">Part 2: Can customers find and trust you?</h2>
            </div>
            <p className="text-ink/70 mb-8">These decide whether you show up in local searches and whether people pick you once you do.</p>
            <CheckList items={PART_TWO} start={6} />
          </div>
        </section>

        <section className="py-16 md:py-20 bg-surface-soft">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl">
            <h2 className="text-2xl md:text-3xl mb-2">Two bonus checks</h2>
            <p className="text-ink/70 mb-8">They are not on the website itself, but they decide whether website leads turn into jobs.</p>
            <CheckList items={BONUS} />

            <div className="mt-10 rounded-2xl border border-hairline bg-canvas p-6">
              <h3 className="text-xl mb-3">How did you score?</h3>
              <ul className="space-y-2 text-ink/80">
                <li><strong>10 to 12 ticks:</strong> strong foundation. Focus on reviews, content and ads.</li>
                <li><strong>6 to 9 ticks:</strong> you are losing calls you have already paid for. Fix items 1 to 5 first.</li>
                <li><strong>0 to 5 ticks:</strong> your website is working against you. It is time for a proper rebuild.</li>
              </ul>
              <div className="mt-6">
                <DownloadButton />
              </div>
            </div>
          </div>
        </section>

        <FAQSection
          faqs={CHECKLIST_FAQS}
          eyebrow="CHECKLIST FAQS"
          title="Questions About the Website Checklist"
          description="Quick answers before you start ticking boxes."
        />

        <FinalCTA
          headline="Want Us to Run This Checklist for You?"
          description="Book a free consultation and we'll check your website, Google Business Profile and lead flow, then give you practical next steps."
        />
      </main>

      <Footer />
    </motion.div>
  );
};

export default FreeWebsiteChecklist;
