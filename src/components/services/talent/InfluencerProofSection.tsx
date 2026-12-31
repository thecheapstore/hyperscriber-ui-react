import type { ReactNode } from 'react';
import { motion } from 'framer-motion';
import { fadeUp, staggerContainer, viewportOnce } from '@/lib/motion';
import TalentManagerWork from '@/components/team-profile/TalentManagerWork';

interface InfluencerProofSectionProps {
  eyebrow?: string;
  title: string;
  intro: ReactNode;
  tone?: 'canvas' | 'soft';
  id?: string;
}

/** Reusable block of the selected influencer campaigns, for pages outside the talent management service page. */
const InfluencerProofSection = ({ eyebrow = 'INFLUENCER MARKETING WORK', title, intro, tone = 'canvas', id }: InfluencerProofSectionProps) => (
  <section id={id} className={`py-20 md:py-24 ${tone === 'soft' ? 'bg-surface-soft' : 'bg-canvas'}`}>
    <div className="container mx-auto px-4 sm:px-6">
      <motion.div
        initial="hidden"
        whileInView="visible"
        viewport={viewportOnce}
        variants={staggerContainer}
        className="text-center max-w-3xl mx-auto mb-12"
      >
        <motion.span
          variants={fadeUp}
          className={`eyebrow inline-block py-1 px-3 mb-5 rounded-pill ${tone === 'soft' ? 'bg-canvas' : 'bg-surface-soft'}`}
        >
          {eyebrow}
        </motion.span>
        <motion.h2 variants={fadeUp} className="mb-4">
          {title}
        </motion.h2>
        <motion.p variants={fadeUp} className="text-ink/70 text-body-lg">
          {intro}
        </motion.p>
      </motion.div>
      <TalentManagerWork />
    </div>
  </section>
);

export default InfluencerProofSection;
