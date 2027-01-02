import { motion } from 'framer-motion';
import { Instagram } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { CAMPAIGNS, ROSTER_CREATORS, creatorInstagram } from '@/data/influencerCampaigns';

/** Creators Calibre Associates has managed on campaigns, with links to their public profiles. */
const CreatorRoster = () => (
  <section className="py-20 md:py-24 bg-surface-soft">
    <div className="container mx-auto px-4 sm:px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <motion.span variants={fadeUp} className="eyebrow inline-block py-1 px-3 mb-5 rounded-pill bg-canvas">
          CREATORS WE HAVE MANAGED
        </motion.span>
        <motion.h2 variants={fadeUp} className="mb-4">
          Influencers and UGC Creators From Our Campaigns
        </motion.h2>
        <motion.p variants={fadeUp} className="text-ink/70 text-body-lg">
          A few of the creators we have briefed, coordinated and managed on brand campaigns, from comedy and lifestyle
          creators to actors and UGC talent. Follower counts are from their public Instagram profiles in December 2026.
        </motion.p>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 md:gap-5"
      >
        {ROSTER_CREATORS.map((c) => {
          const campaign = CAMPAIGNS.find((x) => x.id === c.campaignId);
          return (
            <motion.li key={c.id} variants={fadeUp}>
              <a
                href={creatorInstagram(c)}
                target="_blank"
                rel="noopener noreferrer"
                className="group block h-full rounded-block border border-hairline bg-canvas overflow-hidden transition-shadow duration-300 hover:shadow-card"
              >
                <div className="aspect-[4/5] overflow-hidden">
                  <img
                    src={c.image}
                    alt={`${c.name}, creator managed by Calibre Associates`}
                    width={480}
                    height={600}
                    loading="lazy"
                    decoding="async"
                    className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                </div>
                <div className="p-4">
                  <span className="block font-bold leading-tight">{c.name}</span>
                  <span className="mt-0.5 inline-flex items-center gap-1 text-xs text-ink/60">
                    <Instagram className="h-3 w-3" />@{c.handle}
                  </span>
                  <span className="mt-2 block text-sm font-semibold">{c.followers} followers</span>
                  <span className="block text-xs text-ink/60 mt-0.5">{c.niche}</span>
                  {campaign && (
                    <span className="mt-3 block font-mono text-[10px] uppercase tracking-[0.5px] text-ink/45">
                      {campaign.brandLabel}
                    </span>
                  )}
                </div>
              </a>
            </motion.li>
          );
        })}
      </motion.ul>
    </div>
  </section>
);

export default CreatorRoster;
