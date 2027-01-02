import { Fragment, useEffect } from 'react';
import { motion } from 'framer-motion';

import Navbar from '@/components/layout/Navbar';
import Footer from '@/components/layout/Footer';
import FAQSection, { type FAQItem } from '@/components/services/sections/FAQSection';
import FinalCTA from '@/components/services/sections/FinalCTA';
import Seo from '@/components/seo/Seo';
import { Link } from '@/lib/routerLink';
import { SERVICE_LINKS } from '@/components/home/serviceLinks';
import { buildFaqSchema } from '@/lib/faqSchema';
import { SITE_URL, absUrl, breadcrumbSchema } from '@/lib/seo';
import { pageTransition, fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';

const PAGE_TITLE = 'Digital Marketing, SEO and Website FAQs | Calibre Associates';
const PAGE_DESCRIPTION =
  'Answers on digital marketing costs, local SEO timelines, website development, GoHighLevel and AI automation for small business in India and the USA.';

interface FaqCategory {
  eyebrow: string;
  title: string;
  description: string;
  className: string;
  faqs: FAQItem[];
}

const CATEGORIES: FaqCategory[] = [
  {
    eyebrow: 'WEBSITE DEVELOPMENT',
    title: 'Website Development and WordPress',
    description: 'Common questions about building, hosting, and outsourcing a website.',
    className: 'bg-canvas',
    faqs: [
      {
        question: 'Should I hire a freelance website developer or a web development agency?',
        answer:
          'A freelancer can work well for a single, well defined project, but availability and skill range vary widely from one freelancer to the next. An agency brings a full team, design, development, SEO, and support together, so your project does not stall if one person is unavailable, and you get a broader range of expertise covering everything a modern website needs.',
      },
      {
        question: 'What should I look for in a reliable web hosting service?',
        answer:
          'Look for consistent uptime, fast server response times, and support that actually responds quickly when something breaks. For most growing businesses, managed hosting built for your platform, WordPress specific hosting for a WordPress site, for example, performs better than generic shared hosting, since it is optimized for the software you are actually running.',
      },
      {
        question: 'How do I estimate the cost of a website development project?',
        answer:
          'Cost depends on scope, a template based brochure site costs far less than a custom built platform with unique functionality and integrations. The most accurate way to estimate cost is a discovery call where we walk through your pages, features, and goals, then provide a scope specific quote rather than a generic starting price that will not reflect your actual project.',
      },
      {
        question: 'How do I outsource WordPress development effectively?',
        answer:
          'Start with a clear scope of what you need built, custom theme, specific functionality, ecommerce, so the agency can quote and plan accurately. Ask how they handle security, updates, and backups after launch, since WordPress sites need ongoing maintenance, and confirm they build custom functionality rather than relying entirely on page builders and third party plugins that can slow the site down.',
      },
    ],
  },
  {
    eyebrow: 'SEO',
    title: 'Search Engine Optimization',
    description: 'Common questions about hiring an SEO expert and improving organic rankings.',
    className: 'bg-white',
    faqs: [
      {
        question: 'What qualifications should I look for in a professional SEO expert?',
        answer:
          'Look for demonstrated experience with real, verifiable results, not just certifications, since SEO changes constantly and hands on experience matters more than a course completion certificate. Ask about their approach to technical SEO, content, and local SEO specifically, and make sure their practices are white hat and guideline compliant, since shortcuts that work briefly often lead to penalties later.',
      },
      {
        question: 'Are there SEO experts who specialize in local business optimization?',
        answer:
          'Yes, local SEO is its own specialty, focused on Google Business Profile optimization, local map pack rankings, and location specific content, which is different from broader national SEO strategy. If your business depends on local customers, working with someone who specifically understands local search signals will typically outperform a generalist approach.',
      },
      {
        question: "How do I audit my website's search engine optimization?",
        answer:
          'Start with technical basics, page speed, mobile usability, and broken links, and whether pages are properly indexed, then move to content, are your pages actually answering what people search for, and are titles and meta descriptions optimized. A full audit also checks site structure and internal linking, since search engines need to be able to find and understand every important page.',
      },
      {
        question: 'What is the average cost of hiring an SEO expert for monthly consulting?',
        answer:
          'Pricing varies widely based on scope, competitiveness of your industry, and whether you need local, national, or ecommerce SEO. Rather than a flat number that will not fit most businesses, we scope monthly SEO retainers around your specific goals and current site condition, so you are paying for a plan built around your business, not a generic package.',
      },
    ],
  },
  {
    eyebrow: 'SOCIAL MEDIA AND UGC',
    title: 'Social Media Marketing and UGC',
    description: 'Common questions about growing on social media and working with UGC content.',
    className: 'bg-canvas',
    faqs: [
      {
        question: 'How do I increase engagement on Instagram for a small business?',
        answer:
          'Post consistently rather than in bursts, audiences and the algorithm both reward a steady, predictable cadence. Mix content types, educational posts, behind the scenes moments, and UGC style content tend to outperform purely polished promotional posts, and responding to comments and messages quickly signals to the algorithm that your account is active and worth showing to more people.',
      },
      {
        question: 'What are the benefits of using automation in social media marketing?',
        answer:
          'Automation keeps your posting schedule consistent even when your team is busy, and it frees up time for the strategic work that actually needs a person, planning content, engaging with your audience, and analyzing what is working. Scheduling and reporting automation removes the manual busywork, it does not replace the creative decisions behind good content.',
      },
      {
        question: 'Which social media marketing platforms give the best ROI?',
        answer:
          'It depends entirely on where your specific audience spends time and what you are selling, Instagram and TikTok tend to perform well for visual, consumer facing brands, while LinkedIn typically performs better for B2B and professional services. Rather than assuming one platform is universally best, we look at your audience and goals first, then recommend where your budget and content effort will actually produce results.',
      },
      {
        question: 'What are effective strategies to encourage customers to create user generated content?',
        answer:
          'Make it easy and rewarding, a simple branded hashtag, a small incentive like a feature on your page or a discount, and clear examples of the kind of content you are looking for all lower the barrier for customers to participate. The businesses that generate the most UGC usually ask for it directly and consistently, rather than hoping customers post about them unprompted.',
      },
    ],
  },
  {
    eyebrow: 'MARKETING AGENCY',
    title: 'Working With a Marketing Agency',
    description: 'Common questions about choosing and working with a digital marketing partner.',
    className: 'bg-white',
    faqs: [
      {
        question: 'How do I evaluate the portfolio of a potential digital marketing partner?',
        answer:
          "Look past the visual polish and ask about outcomes, what results did this project actually produce, more traffic, more leads, higher rankings. Ask for examples relevant to your industry or business size, since a portfolio full of large enterprise brands does not always translate to strong results for a small or growing business.",
      },
      {
        question: 'What questions should I ask before hiring a content marketing provider?',
        answer:
          'Ask how they approach strategy before writing, content built around real keyword research and audience intent performs very differently from content written just to fill a calendar. Ask about their process for revisions and approval, and how they measure success, engagement, rankings, or leads, so you know upfront how results will actually be tracked.',
      },
      {
        question: 'What are the benefits of outsourcing marketing to an agency instead of hiring in house?',
        answer:
          "An agency gives you access to a full team, strategy, design, development, and advertising expertise, for a fraction of what it would cost to hire that same range of skills in house. It also means you are not dependent on a single employee's availability or skill set, and you get outside perspective from a team that works across multiple businesses and industries.",
      },
      {
        question: 'How much does a brand strategy agency usually charge?',
        answer:
          'Pricing depends heavily on scope, a focused brand refresh costs significantly less than a full strategy engagement covering positioning, messaging, and visual identity from scratch. We scope pricing based on what your brand actually needs rather than a one size fits all package, so smaller businesses are not paying for work built for an enterprise budget.',
      },
    ],
  },
  {
    eyebrow: 'ABOUT US',
    title: 'About Calibre Associates',
    description: 'Common questions people ask about who we are and how we work.',
    className: 'bg-canvas',
    faqs: [
      {
        question: 'Does Calibre Associates provide digital transformation solutions?',
        answer:
          'Yes, we help businesses modernize how they operate through custom websites, CRM systems, and AI automation that connect the tools you already use into one streamlined workflow. Rather than a single software rollout, we focus on the specific processes slowing your business down and build systems around fixing them.',
      },
      {
        question: 'How does Calibre Associates support startups and small businesses?',
        answer:
          'We work with startups and small businesses by building systems that scale with them, starting with what they need now, a website, basic automation, initial marketing, and expanding as the business grows, rather than requiring a large upfront investment in infrastructure they do not need yet.',
      },
      {
        question: 'What industries does Calibre Associates specialize in?',
        answer:
          'We work mainly with local and home service businesses, including tree service, landscaping, lawn care, and deck building companies around Buffalo, Rochester, and Western New York, along with startups, ecommerce brands, personal brands, and professional service firms in India and the USA. Our approach adapts to what each business actually needs rather than applying the same template everywhere.',
      },
      {
        question: 'What makes Calibre Associates different from other digital marketing agencies?',
        answer:
          'We combine software engineering, marketing, and AI automation under one team, so your website, SEO, advertising, and internal systems all work from the same strategy instead of being handled by disconnected vendors. We also work directly with clients from strategy through execution, rather than handing projects off to account managers who are not involved in the actual work.',
      },
    ],
  },
  {
    eyebrow: 'AI AUTOMATION AND LEAD GEN',
    title: 'AI Automation and Lead Generation',
    description: 'Common questions about automating operations and paid advertising strategy.',
    className: 'bg-white',
    faqs: [
      {
        question: 'What is the difference between marketing automation and AI automation?',
        answer:
          'Marketing automation typically handles predictable, rule based tasks, sending a follow up email after a form fill, for example. AI automation goes further, using AI to make judgment calls, qualifying a lead based on what they actually said, answering questions naturally, or routing a request based on context, not just a fixed rule.',
      },
      {
        question: 'How do I know if my business is ready for AI automation?',
        answer:
          'If your team is spending significant time on repetitive tasks, following up with leads, answering the same questions, updating records manually, that is usually a sign automation would save real time. You do not need a large operation to benefit, even a single automated workflow around your most repetitive process can free up meaningful hours each week.',
      },
      {
        question: 'What is a good cost per lead for paid advertising campaigns?',
        answer:
          'A good cost per lead varies enormously by industry, location, and how competitive your keywords or audience are, so there is no universal benchmark that applies to every business. What matters more is your cost per lead relative to your customer value, a higher cost per lead can still be profitable if your average customer is worth significantly more.',
      },
      {
        question: 'How often should I update my lead generation and paid advertising strategy?',
        answer:
          'Campaigns should be reviewed weekly at minimum, checking performance and adjusting underperforming ads or audiences, with a deeper strategic review monthly to assess whether the overall approach is still working. Markets, competition, and ad platforms change constantly, a strategy that is not revisited regularly tends to lose efficiency over time.',
      },
    ],
  },
  {
    eyebrow: 'PRICING AND GETTING STARTED',
    title: 'Pricing, Timelines and Getting Started',
    description: 'Direct answers about cost, timelines, tools and how we work with businesses.',
    className: 'bg-canvas',
    faqs: [
      {
        question: 'How much does a website for a small business cost?',
        answer:
          'It depends on the number of pages, the features you need and the integrations behind them. A simple brochure site sits at the lower end, while a custom site with many service and town pages, a booking system or a CRM connection costs more. We scope your pages, features and goals on a free consultation call, then give you a scope specific quote instead of a generic price.',
      },
      {
        question: 'How long does local SEO take to work?',
        answer:
          'Most local businesses see early movement in Google Business Profile views and map pack visibility within a few months, and steady rankings usually take six months or longer in competitive markets. The timeline depends on your starting point, your competition and how complete your website and profile are. We report progress monthly and cannot honestly promise a specific ranking.',
      },
      {
        question: 'What is GoHighLevel and do I need it?',
        answer:
          'GoHighLevel is a CRM and marketing automation platform that combines lead pipelines, text and email follow ups, appointment booking and reporting in one place. You need it only if leads are slipping between tools today. If your current CRM already tracks every lead and follows up quickly, we can build the automation there instead.',
      },
      {
        question: 'Do you work with businesses in Canada or outside India and the USA?',
        answer:
          'Yes. We serve India, the USA and Canada. Our case studies are in India and the USA, mostly Western New York, a short drive from the Ontario border, and Canadian landscaping, tree service and home service companies are served remotely through our North America line on +1 716 355 1231. Influencer marketing and talent management are for brands in India. Elsewhere we discuss projects case by case, since time zones, payment methods and local search markets matter.',
      },
      {
        question: 'Do you work with tree service and landscaping companies?',
        answer:
          'Yes. Most of our website portfolio is tree service, landscaping, lawn care and deck building companies around Buffalo, Rochester and Western New York. We build the website, the town and service pages, the local SEO foundation and the lead capture behind it.',
      },
      {
        question: 'What happens on the free consultation call?',
        answer:
          'We ask about your business, your customers and your current website, search presence and tools, then tell you what we would fix first and why. There is no obligation to hire us afterwards, and you leave with a clear priority list either way.',
      },
    ],
  },
];

const ALL_FAQS: FAQItem[] = CATEGORIES.flatMap((category) => category.faqs);

const Faq = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const faqSchema = buildFaqSchema(ALL_FAQS);

  const faqPageSchema = {
    '@context': 'https://schema.org',
    '@type': 'WebPage',
    '@id': `${absUrl('/faq')}#webpage`,
    url: absUrl('/faq'),
    name: PAGE_TITLE,
    description: PAGE_DESCRIPTION,
    isPartOf: { '@id': `${SITE_URL}/#website` },
    about: { '@id': `${SITE_URL}/#organization` },
    inLanguage: 'en',
  };

  return (
    <motion.div {...pageTransition} className="min-h-screen">
      <Seo
        title={PAGE_TITLE}
        description={PAGE_DESCRIPTION}
        path="/faq"
        jsonLd={[
          faqPageSchema,
          breadcrumbSchema([
            { name: 'Home', path: '/' },
            { name: 'FAQ', path: '/faq' },
          ]),
          faqSchema,
        ]}
      />

      <Navbar />

      <main className="mt-16">
        <section className="pt-28 pb-16 md:pt-32 md:pb-20 bg-canvas">
          <div className="container mx-auto px-4 sm:px-6">
            <motion.div
              initial="hidden"
              animate="visible"
              variants={staggerContainer}
              className="text-center max-w-3xl mx-auto"
            >
              <motion.span variants={fadeUp} className="eyebrow inline-block py-1 px-3 mb-5 rounded-pill bg-surface-soft">
                FREQUENTLY ASKED QUESTIONS
              </motion.span>
              <motion.h1 variants={fadeUp} className="mb-6">
                Digital Marketing, SEO and Website Development FAQs
              </motion.h1>
              <motion.p variants={fadeUp} className="text-ink/70 text-body-lg">
                Straightforward answers from a digital marketing agency about website development, SEO,
                social media marketing, video editing, lead generation, paid advertising, and AI
                automation, for small businesses in India and the United States.
              </motion.p>
            </motion.div>
          </div>
        </section>

        {CATEGORIES.map((category) => (
          <FAQSection
            key={category.title}
            faqs={category.faqs}
            eyebrow={category.eyebrow}
            title={category.title}
            description={category.description}
            className={category.className}
          />
        ))}

        <section className="py-16 bg-white">
          <div className="container mx-auto px-4 sm:px-6 max-w-3xl text-center text-ink/70">
            <h2 className="mb-4 text-3xl md:text-4xl">Keep Reading</h2>
            <p className="mb-3">
              Explore our services:{' '}
              {SERVICE_LINKS.map((item, index) => (
                <Fragment key={item.path}>
                  <Link to={item.path} className="text-ink underline underline-offset-4 hover:opacity-70">
                    {item.anchor}
                  </Link>
                  {index < SERVICE_LINKS.length - 2 ? ', ' : index === SERVICE_LINKS.length - 2 ? ' and ' : '.'}
                </Fragment>
              ))}
            </p>
            <p>
              See real results in the{' '}
              <Link to="/portfolio" className="text-ink underline underline-offset-4 hover:opacity-70">
                Calibre Associates portfolio
              </Link>
              , including a{' '}
              <Link
                to="/services/website-development/projects/tree-craft-tree-services"
                className="text-ink underline underline-offset-4 hover:opacity-70"
              >
                tree service website case study
              </Link>
              , or learn about{' '}
              <Link to="/industries/tree-service-marketing" className="text-ink underline underline-offset-4 hover:opacity-70">
                tree service marketing
              </Link>{' '}
              and{' '}
              <Link
                to="/industries/landscaping-and-lawn-care-marketing"
                className="text-ink underline underline-offset-4 hover:opacity-70"
              >
                landscaping and lawn care marketing
              </Link>
              . Questions about your own project? Visit our{' '}
              <Link to="/contact" className="text-ink underline underline-offset-4 hover:opacity-70">
                contact page
              </Link>
              .
            </p>
            <p className="mt-3">
              Want to check your own site first? Use the{' '}
              <Link to="/free-website-checklist" className="text-ink underline underline-offset-4 hover:opacity-70">
                free website checklist for service businesses
              </Link>
              , a 10 point list with a quick test for every item. Comparing agencies? Read{' '}
              <Link to="/why-us" className="text-ink underline underline-offset-4 hover:opacity-70">
                why businesses choose Calibre Associates
              </Link>{' '}
              or meet some of the people who do the work:{' '}
              <Link to="/our-team/pawan-sharma" className="text-ink underline underline-offset-4 hover:opacity-70">
                Pawan Sharma on digital marketing and AI automation
              </Link>
              ,{' '}
              <Link to="/our-team/nirosh" className="text-ink underline underline-offset-4 hover:opacity-70">
                Nirosh on WordPress and software engineering
              </Link>{' '}
              and{' '}
              <Link to="/our-team/jitpaul" className="text-ink underline underline-offset-4 hover:opacity-70">
                Jitpaul on UI/UX and graphic design
              </Link>
              .
            </p>
          </div>
        </section>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
        >
          <FinalCTA
            headline="Still Have Questions?"
            description="Book a free consultation and we will answer anything specific to your business and goals."
          />
        </motion.div>
      </main>

      <Footer />
    </motion.div>
  );
};

export default Faq;
