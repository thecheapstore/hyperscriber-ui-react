import { motion } from 'framer-motion';
import { Check } from 'lucide-react';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import { AGENCY_PARTNERS, INFLUENCER_BRANDS, TALENT_CAPABILITIES } from '@/data/influencerCampaigns';
import BrandMark from './BrandMark';

/** Brands, agency partners and core capabilities for the talent management service page. */
const BrandWall = () => (
  <section className="py-20 md:py-24 bg-canvas">
    <div className="container mx-auto px-4 sm:px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="max-w-3xl mx-auto text-center mb-12"
      >
        <motion.span variants={fadeUp} className="eyebrow inline-block py-1 px-3 mb-5 rounded-pill bg-surface-soft">
          BRANDS AND PARTNERS
        </motion.span>
        <motion.h2 variants={fadeUp} className="mb-4">
          Brands Behind Our Influencer Campaigns
        </motion.h2>
        <motion.p variants={fadeUp} className="text-ink/70 text-body-lg">
          We have partnered with more than 100 brands. These are the ones featured on this page, along with the
          marketing agencies we have worked with on creator campaigns.
        </motion.p>
      </motion.div>

      <motion.ul
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.1 }}
        variants={staggerContainer}
        className="grid grid-cols-2 min-[420px]:grid-cols-3 sm:grid-cols-4 lg:grid-cols-6 gap-4 md:gap-5 mb-14"
      >
        {INFLUENCER_BRANDS.map((brand) => {
          const inner = (
            <>
              <BrandMark brand={brand} className="h-20 w-20 md:h-24 md:w-24 mx-auto" />
              <span className="mt-3 block text-sm font-semibold leading-tight">{brand.name}</span>
              <span className="block text-xs text-ink/55 mt-0.5">{brand.category}</span>
            </>
          );
          return (
            <motion.li key={brand.id} variants={fadeUp} className="text-center">
              {brand.href ? (
                <a href={brand.href} target="_blank" rel="noopener noreferrer" className="block rounded-block p-2 hover:bg-surface-soft transition-colors">
                  {inner}
                </a>
              ) : (
                <div className="p-2">{inner}</div>
              )}
            </motion.li>
          );
        })}
      </motion.ul>

      <div className="grid gap-6 lg:grid-cols-2">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="rounded-block border border-hairline bg-surface-soft p-6 md:p-8"
        >
          <h3 className="text-xl font-bold mb-2">Agency partners</h3>
          <p className="text-sm text-ink/65 mb-6">Marketing agencies we have worked with on influencer and creator campaigns.</p>
          <ul className="grid grid-cols-2 min-[420px]:grid-cols-3 gap-4">
            {AGENCY_PARTNERS.map((a) => (
              <li key={a.id} className="text-center">
                <a href={a.href} target="_blank" rel="noopener noreferrer" className="block rounded-block p-2 hover:bg-canvas transition-colors">
                  <img
                    src={a.logo}
                    alt={`${a.name} logo`}
                    width={160}
                    height={160}
                    loading="lazy"
                    decoding="async"
                    className="h-20 w-20 mx-auto rounded-2xl border border-hairline object-cover"
                  />
                  <span className="mt-3 block text-sm font-semibold leading-tight">{a.name}</span>
                </a>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={viewportOnce}
          variants={fadeUp}
          className="rounded-block border border-hairline bg-ink text-inverse-ink p-6 md:p-8"
        >
          <h3 className="text-xl font-bold mb-2">Core capabilities</h3>
          <p className="text-sm text-inverse-ink/65 mb-6">What our talent management and influencer marketing team handles end to end.</p>
          <ul className="grid sm:grid-cols-2 gap-x-6 gap-y-3">
            {TALENT_CAPABILITIES.map((cap) => (
              <li key={cap} className="flex items-start gap-2 text-sm">
                <Check className="h-4 w-4 mt-0.5 shrink-0 text-block-lilac" />
                {cap}
              </li>
            ))}
          </ul>
        </motion.div>
      </div>
    </div>
  </section>
);

export default BrandWall;
