import { Link } from 'react-router-dom';
import { MapPin } from 'lucide-react';
import { locationPages } from '@/data/landingPages';

interface InfluencerCityLinksProps {
  title: string;
  intro: string;
  /** Path of the current page, left out of the list. */
  exclude?: string;
  tone?: 'canvas' | 'soft';
}

/** Chip list of every location page that covers influencer marketing (pages that declare `cityLinks`). */
const InfluencerCityLinks = ({ title, intro, exclude, tone = 'canvas' }: InfluencerCityLinksProps) => {
  const cities = locationPages.filter((p) => p.cityLinks && p.path !== exclude);
  const chip = tone === 'soft' ? 'bg-canvas' : 'bg-surface-soft';
  return (
    <section className={`py-16 md:py-20 ${tone === 'soft' ? 'bg-surface-soft' : 'bg-canvas'}`}>
      <div className="container mx-auto px-4 sm:px-6">
        <div className="max-w-3xl mx-auto text-center">
          <span className={`eyebrow inline-block py-1 px-3 mb-5 rounded-pill ${chip}`}>CITIES WE COVER</span>
          <h2 className="mb-4">{title}</h2>
          <p className="text-ink/70 text-body-lg mb-8">{intro}</p>
          <ul className="flex flex-wrap justify-center gap-3">
            {cities.map((p) => (
              <li key={p.path}>
                <Link
                  to={p.path}
                  className={`inline-flex items-center gap-2 rounded-pill border border-hairline ${chip} px-4 py-2 text-sm font-semibold text-ink transition-colors hover:bg-hairline-soft`}
                >
                  <MapPin className="h-3.5 w-3.5 shrink-0 text-ink/50" aria-hidden />
                  {p.navLabel.replace(/, India$/, '')}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
};

export default InfluencerCityLinks;
