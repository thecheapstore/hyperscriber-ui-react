import { motion } from 'framer-motion';
import { ArrowUpRight } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { Link } from '@/lib/routerLink';
import {
  CAMPAIGNS,
  TALENT_HEADLINE_STATS,
  brandById,
  creatorById,
  creatorInstagram,
  type Campaign,
} from '@/data/influencerCampaigns';
import BrandMark from './BrandMark';

const CampaignCard = ({ campaign }: { campaign: Campaign }) => {
  const brands = campaign.brandIds.map(brandById).filter((b): b is NonNullable<typeof b> => Boolean(b));
  const creators = (campaign.creatorIds ?? []).map(creatorById).filter((c): c is NonNullable<typeof c> => Boolean(c));
  const primaryLink = brands.find((b) => b.href);

  return (
    <motion.article
      variants={fadeUp}
      className={`relative flex flex-col rounded-block border border-hairline bg-canvas p-6 md:p-7 transition-shadow duration-300 hover:shadow-card ${
        campaign.featured ? 'bg-block-lilac/25' : ''
      }`}
    >
      <div className="flex items-start justify-between gap-4 mb-5">
        <div className="flex items-center">
          {brands.map((brand, i) => (
            <BrandMark key={brand.id} brand={brand} className={`h-14 w-14 ${i > 0 ? '-ml-3 ring-4 ring-canvas' : ''}`} />
          ))}
        </div>
        <span className="font-mono text-xs text-ink/40">{campaign.number}</span>
      </div>

      <span className="font-mono text-[11px] uppercase tracking-[0.5px] text-ink/50 mb-2">{campaign.category}</span>
      <h3 className="text-xl font-bold leading-snug mb-4">
        {campaign.brandLabel}: {campaign.title}
      </h3>

      {campaign.highlight && (
        <p className="mb-4">
          <span className="block text-4xl md:text-5xl font-bold tracking-tight tabular-nums">{campaign.highlight.value}</span>
          <span className="text-sm text-ink/60">{campaign.highlight.label}</span>
        </p>
      )}

      <div className="space-y-3 text-sm md:text-[15px] text-ink/75 flex-grow">
        <p>
          <span className="font-semibold text-ink">Our role. </span>
          {campaign.role}
        </p>
        <p>
          <span className="font-semibold text-ink">Outcome. </span>
          {campaign.outcome}
        </p>
      </div>

      {creators.length > 0 && (
        <div className="mt-5 pt-5 border-t border-hairline">
          <span className="block font-mono text-[11px] uppercase tracking-[0.5px] text-ink/50 mb-3">Creators on this campaign</span>
          <ul className="flex flex-wrap gap-2">
            {creators.map((c) => (
              <li key={c.id}>
                <a
                  href={creatorInstagram(c)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-canvas py-1 pl-1 pr-3 text-xs font-semibold hover:bg-surface-soft transition-colors"
                >
                  <img src={c.image} alt={c.name} width={28} height={28} loading="lazy" className="h-7 w-7 rounded-full object-cover" />
                  @{c.handle}
                  {c.platform === 'youtube' && <span className="font-normal text-ink/45">YouTube</span>}
                </a>
              </li>
            ))}
          </ul>
        </div>
      )}

      {primaryLink?.href && (
        <a
          href={primaryLink.href}
          target="_blank"
          rel="noopener noreferrer"
          className="mt-5 inline-flex items-center gap-1 text-sm font-semibold text-ink/70 hover:text-ink"
        >
          Visit {primaryLink.name}
          <ArrowUpRight className="h-3.5 w-3.5" />
        </a>
      )}
    </motion.article>
  );
};

/** Portfolio grid of selected influencer marketing campaigns for the talent management service page. */
const SelectedCampaigns = () => {
  const featured = CAMPAIGNS.filter((c) => c.featured);
  const rest = CAMPAIGNS.filter((c) => !c.featured);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-canvas scroll-mt-24">
      <div className="container mx-auto px-4 sm:px-6">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="max-w-3xl mx-auto text-center mb-12"
        >
          <motion.span variants={fadeUp} className="eyebrow inline-block py-1 px-3 mb-5 rounded-pill bg-surface-soft">
            SELECTED WORK
          </motion.span>
          <motion.h2 variants={fadeUp} className="mb-4">
            Influencer Marketing Campaigns We Have Run Across India
          </motion.h2>
          <motion.p variants={fadeUp} className="text-ink/70 text-body-lg">
            A selection of launches, festive pushes, events and large scale creator activations our team has run in
            beauty, skincare, fashion, fitness, travel, spirits and live music. Some were run directly with the brand and
            some alongside agency partners. Every campaign was led by{' '}
            <Link to="/our-team/manasvi-pathak" className="font-semibold text-ink underline underline-offset-2 hover:no-underline">
              Manasvi Pathak, our Co Founder and Talent Manager
            </Link>
            .
          </motion.p>
        </motion.div>

        <motion.dl
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={staggerContainer}
          className="grid grid-cols-2 lg:grid-cols-4 gap-px overflow-hidden rounded-block border border-hairline bg-hairline mb-12"
        >
          {TALENT_HEADLINE_STATS.map((s) => (
            <motion.div key={s.label} variants={fadeUp} className="bg-canvas p-6 text-center">
              <dt className="sr-only">{s.label}</dt>
              <dd>
                <span className="block text-2xl min-[360px]:text-3xl md:text-4xl font-bold tracking-tight">{s.value}</span>
                <span className="text-sm text-ink/60">{s.label}</span>
              </dd>
            </motion.div>
          ))}
        </motion.dl>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-5 md:mb-6"
        >
          {featured.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.05 }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 md:gap-6"
        >
          {rest.map((c) => (
            <CampaignCard key={c.id} campaign={c} />
          ))}
        </motion.div>
      </div>
    </section>
  );
};

export default SelectedCampaigns;
