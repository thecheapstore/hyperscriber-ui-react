import { motion } from "framer-motion";
import { ArrowRight, Instagram } from "lucide-react";
import { Link } from "@/lib/routerLink";
import { fadeUp, staggerContainer, viewportOnce } from "@/lib/motion";
import BrandMark from "@/components/services/talent/BrandMark";
import {
  CAMPAIGNS,
  ROSTER_CREATORS,
  TALENT_HEADLINE_STATS,
  TALENT_SERVICE_PATH,
  brandById,
  creatorInstagram,
} from "@/data/influencerCampaigns";

/** Compact view of the Calibre Associates influencer campaigns, for the Talent Manager's profile. */
const TalentManagerWork = () => (
  <motion.div
    initial="hidden"
    whileInView="visible"
    viewport={viewportOnce}
    variants={staggerContainer}
    className="max-w-5xl mx-auto"
  >
    <motion.dl variants={fadeUp} className="grid grid-cols-2 lg:grid-cols-4 gap-3 mb-8">
      {TALENT_HEADLINE_STATS.map((s) => (
        <div key={s.label} className="rounded-block border border-hairline bg-surface-soft p-5 text-center">
          <dt className="sr-only">{s.label}</dt>
          <dd>
            <span className="block text-2xl md:text-3xl font-bold tracking-tight">{s.value}</span>
            <span className="text-xs md:text-sm text-ink/60">{s.label}</span>
          </dd>
        </div>
      ))}
    </motion.dl>

    <motion.ul variants={staggerContainer} className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3 mb-8">
      {CAMPAIGNS.map((c) => {
        const brands = c.brandIds.map(brandById).filter((b): b is NonNullable<typeof b> => Boolean(b));
        return (
          <motion.li
            key={c.id}
            variants={fadeUp}
            className="flex items-center gap-3 rounded-block border border-hairline bg-canvas p-3.5"
          >
            <div className="flex shrink-0">
              {brands.map((b, i) => (
                <BrandMark key={b.id} brand={b} className={`h-11 w-11 ${i > 0 ? "-ml-3 ring-2 ring-canvas" : ""}`} />
              ))}
            </div>
            <div className="min-w-0">
              <span className="block text-sm font-bold leading-tight">{c.brandLabel}</span>
              <span className="block text-xs text-ink/60 leading-snug">{c.title}</span>
            </div>
          </motion.li>
        );
      })}
    </motion.ul>

    <motion.div
      variants={fadeUp}
      className="flex flex-col gap-6 rounded-block border border-hairline bg-block-lilac/30 p-6 md:flex-row md:items-center md:justify-between"
    >
      <div>
        <span className="block font-mono text-[11px] uppercase tracking-[0.5px] text-ink/50 mb-3">Creators managed</span>
        <ul className="flex flex-wrap gap-2">
          {ROSTER_CREATORS.map((c) => (
            <li key={c.id}>
              <a
                href={creatorInstagram(c)}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-pill border border-hairline bg-canvas py-1 pl-1 pr-3 text-xs font-semibold hover:bg-surface-soft transition-colors"
              >
                <img src={c.image} alt={c.name} width={28} height={28} loading="lazy" className="h-7 w-7 rounded-full object-cover" />
                <Instagram className="h-3 w-3 text-ink/50" />
                {c.handle}
              </a>
            </li>
          ))}
        </ul>
      </div>
      <Link
        to={TALENT_SERVICE_PATH}
        className="group inline-flex shrink-0 items-center gap-1.5 rounded-pill bg-ink text-inverse-ink px-5 py-3 text-sm font-semibold"
      >
        See the full campaign portfolio
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </Link>
    </motion.div>
  </motion.div>
);

export default TalentManagerWork;
