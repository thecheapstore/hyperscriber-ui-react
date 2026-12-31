import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { TEJ_META_ADS_2026 as report } from '@/data/portfolio/tejMetaAds2026';

interface MetaAdsReportProps {
  eyebrow: string;
  /** H2, written as the phrase people search for */
  title: string;
  intro: ReactNode;
  /** Optional line under the source notes, such as a link to the profile or the service page */
  footer?: ReactNode;
}

const headline = [
  { value: report.totals.spend, label: `total Meta Ads spend across ${report.totals.categories} business types` },
  { value: report.totals.conversations, label: 'conversations started' },
  { value: report.totals.signups, label: 'website signups' },
  { value: report.totals.impressions, label: `times ads were shown (${report.totals.impressionsShort})` },
];

/** Tej Pratap's 2026 Meta Ads results, shown as a portfolio on the lead generation page and his profile. */
const MetaAdsReport = ({ eyebrow, title, intro, footer }: MetaAdsReportProps) => {
  return (
    <section id="meta-ads-results-2026" className="py-20 md:py-24 bg-surface-soft scroll-mt-20">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="text-center max-w-3xl mx-auto mb-12"
        >
          <motion.span variants={fadeUp} className="eyebrow inline-block py-1 px-3 mb-5 rounded-pill bg-canvas">
            {eyebrow}
          </motion.span>
          <motion.h2 variants={fadeUp} className="mb-4">
            {title}
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ink/70 text-base md:text-lg">
            {intro}
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="max-w-6xl mx-auto rounded-block bg-block-navy px-6 py-10 md:px-12 md:py-12 mb-8"
        >
          <p className="text-sm text-inverse-ink/60 mb-8">Meta Ads run by Tej Pratap, {report.period}</p>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
            {headline.map((stat) => (
              <div key={stat.label}>
                <div className="text-xl min-[360px]:text-2xl sm:text-3xl md:text-4xl font-bold text-inverse-ink tabular-nums mb-2">{stat.value}</div>
                <p className="text-sm text-inverse-ink/70">{stat.label}</p>
              </div>
            ))}
          </div>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="max-w-6xl mx-auto grid md:grid-cols-2 lg:grid-cols-3 gap-5"
        >
          {report.categories.map((c, i) => {
            const featured = i === 0;
            const main = featured ? 'text-inverse-ink' : 'text-ink';
            const muted = featured ? 'text-inverse-ink/60' : 'text-ink/60';
            return (
              <motion.article
                key={c.name}
                variants={fadeUp}
                className={`rounded-block p-6 ${
                  featured ? 'md:col-span-2 lg:col-span-3 bg-block-navy md:p-8' : 'bg-canvas border border-hairline'
                }`}
              >
                <div className={featured ? 'md:flex md:items-end md:justify-between md:gap-10' : ''}>
                  <div>
                    <h3 className={`text-lg font-semibold ${main}`}>{c.name}</h3>
                    <p className={`text-sm mb-4 ${muted}`}>{c.type}</p>
                    <p>
                      <span className={`font-bold tabular-nums ${main} ${featured ? 'text-5xl' : 'text-4xl'}`}>{c.results}</span>{' '}
                      <span className={muted}>{c.resultLabel}</span>
                    </p>
                  </div>
                  <dl
                    className={`grid grid-cols-3 gap-3 text-xs min-[360px]:text-sm border-t pt-4 ${
                      featured ? 'mt-5 border-inverse-ink/20 md:mt-0 md:border-t-0 md:pt-0 md:min-w-[26rem]' : 'border-hairline mt-5'
                    }`}
                  >
                    <div>
                      <dt className={muted}>Spend</dt>
                      <dd className={`font-medium tabular-nums ${main}`}>{c.spend}</dd>
                    </div>
                    <div>
                      <dt className={muted}>Cost each</dt>
                      <dd className={`font-medium tabular-nums ${main}`}>{c.costEach}</dd>
                    </div>
                    <div>
                      <dt className={muted}>Impressions</dt>
                      <dd className={`font-medium tabular-nums ${main}`}>{c.impressions}</dd>
                    </div>
                  </dl>
                </div>
              </motion.article>
            );
          })}
        </motion.div>

        <div className="max-w-6xl mx-auto mt-8 text-sm text-ink/60 space-y-1">
          <p>
            Source: Meta Ads Manager reports. Cost each is the cost per conversation started, and per signup for the
            Dating Website. Hospital combines two reports. Each business sells something different, so costs are not
            directly comparable.
          </p>
          <p>
            A conversation or signup is an enquiry, not a confirmed customer. These were Tej Pratap's own Meta Ads
            campaigns, not Calibre Associates client accounts.
          </p>
          {footer && <p className="pt-2 text-ink/80">{footer}</p>}
        </div>
      </div>
    </section>
  );
};

export default MetaAdsReport;
