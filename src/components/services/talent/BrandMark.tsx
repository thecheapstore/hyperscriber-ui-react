import { cn } from '@/lib/utils';
import type { InfluencerBrand } from '@/data/influencerCampaigns';

interface BrandMarkProps {
  brand: InfluencerBrand;
  className?: string;
}

/** Square brand logo, or a type tile for brands whose logo we do not show. */
const BrandMark = ({ brand, className }: BrandMarkProps) => {
  if (brand.logo) {
    return (
      <img
        src={brand.logo}
        alt={`${brand.name} logo`}
        width={160}
        height={160}
        loading="lazy"
        decoding="async"
        className={cn('rounded-2xl border border-hairline bg-canvas object-cover', className)}
      />
    );
  }
  return (
    <span
      role="img"
      aria-label={`${brand.name} logo`}
      className={cn(
        'rounded-2xl border border-hairline bg-ink text-inverse-ink flex items-center justify-center text-center font-bold [container-type:inline-size]',
        className,
      )}
    >
      <span className="text-[13cqw] leading-[1.1] tracking-[0.04em] uppercase">{brand.name}</span>
    </span>
  );
};

export default BrandMark;
