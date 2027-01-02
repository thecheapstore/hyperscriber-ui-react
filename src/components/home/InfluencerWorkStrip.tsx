import { motion } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import { Link } from '@/lib/routerLink';
import { staggerContainer, fadeUp, viewportOnce } from '@/lib/motion';
import BrandMark from '@/components/services/talent/BrandMark';
import {
  CAMPAIGNS,
  ROSTER_CREATORS,
  TALENT_HEADLINE_STATS,
  TALENT_SERVICE_PATH,
  brandById,
} from '@/data/influencerCampaigns';

const HOME_CAMPAIGN_IDS = ['plum', 'oshea', 'singleton'];
const HOME_BRAND_IDS = ['plum', 'nykaa', 'singleton', 'carlton', 'emberstone', 'rubys', 'blueheaven', 'oshea', 'boldfit', 'togetha'];

/** Home page strip for the influencer marketing work our team has run in India. */
const InfluencerWorkStrip = () => {
  const campaigns = HOME_CAMPAIGN_IDS.map((id) => CAMPAIGNS.find((c) => c.id === id)).filter(
    (c): c is NonNullable<typeof c> => Boolean(c),
  );
  const brands = HOME_BRAND_IDS.map(brandById).filter((b): b is NonNullable<typeof b> => Boolean(b));

  return (
    <section id="influencer-work" className="pb-24 md:pb-32 bg-canvas">
      <div className="container mx-auto px-6">
        <div className="rounded-block bg-block-lilac/30 border border-hairline p-6 sm:p-10 md:p-14">
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:items-end mb-10"
          >
            <div>
              <motion.span variants={fadeUp} className="eyebrow inline-block py-1 px-3 mb-5 rounded-pill bg-canvas">
                INFLUENCER MARKETING IN INDIA
              </motion.span>
              <motion.h2 variants={fadeUp} className="mb-4">
                Influencer Campaigns for Brands Across India
              </motion.h2>
              <motion.p variants={fadeUp} className="text-ink/70 text-body-lg">
                Launches, festive pushes, live events and creator activations at scale, run by our talent management team
                for beauty, fashion, fitness, travel and spirits brands.
              </motion.p>
            </div>
            <motion.dl variants={fadeUp} className="grid grid-cols-2 gap-3">
              {TALENT_HEADLINE_STATS.map((s) => (
                <div key={s.label} className="rounded-2xl bg-canvas border border-hairline p-4">
                  <dt className="sr-only">{s.label}</dt>
                  <dd>
                    <span className="block text-xl min-[360px]:text-2xl md:text-3xl font-bold tracking-tight">{s.value}</span>
                    <span className="text-xs md:text-sm text-ink/60">{s.label}</span>
                  </dd>
                </div>
              ))}
            </motion.dl>
          </motion.div>

          <motion.ul
            initial="hidden"
            whileInView="visible"
            viewport={viewportOnce}
            variants={staggerContainer}
            className="grid gap-4 md:grid-cols-3 mb-10"
          >
            {campaigns.map((c) => {
              const brand = brandById(c.brandIds[0]);
              return (
                <motion.li key={c.id} variants={fadeUp} className="rounded-block bg-canvas border border-hairline p-6 flex flex-col">
                  <div className="flex items-center gap-3 mb-4">
                    {brand && <BrandMark brand={brand} className="h-11 w-11" />}
                    <span className="font-mono text-[11px] uppercase tracking-[0.5px] text-ink/50">{c.category}</span>
                  </div>
                  <h3 className="text-lg font-bold leading-snug mb-2">
                    {c.brandLabel}: {c.title}
                  </h3>
                  {c.highlight && (
                    <p className="mt-auto pt-2">
                      <span className="text-3xl font-bold tracking-tight">{c.highlight.value}</span>{' '}
                      <span className="text-sm text-ink/60">{c.highlight.label}</span>
                    </p>
                  )}
                </motion.li>
              );
            })}
          </motion.ul>

          <div className="flex flex-col gap-8 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-2.5" aria-label="Selected brands">
              {brands.map((b) => (
                <BrandMark key={b.id} brand={b} className="h-12 w-12" />
              ))}
            </div>
            <div className="flex items-center gap-5">
              <div className="flex -space-x-3" aria-hidden="true">
                {ROSTER_CREATORS.slice(0, 5).map((c) => (
                  <img
                    key={c.id}
                    src={c.image}
                    alt=""
                    width={44}
                    height={44}
                    loading="lazy"
                    decoding="async"
                    className="h-11 w-11 rounded-full object-cover ring-2 ring-canvas"
                  />
                ))}
              </div>
              <Link
                to={TALENT_SERVICE_PATH}
                className="group inline-flex items-center gap-1.5 rounded-pill bg-ink text-inverse-ink px-5 py-3 text-sm font-semibold"
              >
                See our influencer marketing work
                <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default InfluencerWorkStrip;
