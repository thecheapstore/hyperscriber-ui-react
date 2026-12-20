import React from 'react';
import { portfolioSrcSet } from '@/lib/responsiveImages';

type MockupDevice = 'desktop' | 'tablet' | 'mobile';

interface WebsiteMockupProps {
  imageUrl?: string;
  alt?: string;
  className?: string;
  device?: MockupDevice;
  /** Set to "eager" together with fetchPriority only for the single LCP image on a page */
  loading?: 'lazy' | 'eager';
  /** Rendered width hint for srcset; the default fits cards in a two or three column grid */
  sizes?: string;
}

// Intrinsic dimensions reserve space (no layout shift) while CSS aspect ratio classes control the rendered size.
const INTRINSIC_SIZE: Record<MockupDevice, { width: number; height: number }> = {
  desktop: { width: 1280, height: 720 },
  tablet: { width: 768, height: 1024 },
  mobile: { width: 390, height: 844 },
};

const PlaceholderContent = () => (
  <div className="w-full h-full bg-surface-soft flex flex-col gap-2 p-4">
    <div className="h-3 w-2/3 rounded-full bg-hairline-soft" />
    <div className="h-2.5 w-1/2 rounded-full bg-hairline-soft" />
    <div className="flex-1 rounded-md bg-hairline-soft mt-2" />
  </div>
);

/** Reusable browser / tablet / phone frame used for portfolio thumbnails and case study screenshots. */
const WebsiteMockup = ({ imageUrl, alt = 'Website preview', className = '', device = 'desktop', loading = 'lazy', sizes = '(min-width: 1024px) 50vw, 100vw' }: WebsiteMockupProps) => {
  const content = imageUrl ? (
    <img
      src={imageUrl}
      srcSet={portfolioSrcSet(imageUrl)}
      sizes={sizes}
      alt={alt}
      width={INTRINSIC_SIZE[device].width}
      height={INTRINSIC_SIZE[device].height}
      loading={loading}
      decoding="async"
      className="w-full h-full object-cover object-top"
    />
  ) : (
    <PlaceholderContent />
  );

  if (device === 'tablet') {
    return (
      <div className={`bg-ink rounded-[1.75rem] p-3 shadow-card ${className}`}>
        <div className="w-full h-full rounded-lg overflow-hidden bg-canvas">{content}</div>
      </div>
    );
  }

  if (device === 'mobile') {
    return (
      <div className={`relative bg-ink rounded-[2.25rem] p-2.5 shadow-card ${className}`}>
        <div className="absolute top-2.5 left-1/2 -translate-x-1/2 w-14 h-3.5 rounded-full bg-ink z-10" />
        <div className="w-full h-full rounded-[1.5rem] overflow-hidden bg-canvas">{content}</div>
      </div>
    );
  }

  return (
    <div className={`bg-canvas rounded-lg border border-hairline shadow-card overflow-hidden flex flex-col ${className}`}>
      <div className="flex items-center gap-1.5 px-3 py-2 border-b border-hairline flex-shrink-0 bg-surface-soft">
        <span className="w-2 h-2 rounded-full bg-hairline" />
        <span className="w-2 h-2 rounded-full bg-hairline" />
        <span className="w-2 h-2 rounded-full bg-hairline" />
      </div>
      <div className="flex-1 overflow-hidden">{content}</div>
    </div>
  );
};

export default WebsiteMockup;
