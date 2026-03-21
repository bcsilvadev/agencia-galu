import { HeroCarousel } from '../../components/sections/HeroCarousel';
import { PortfolioGrid } from '../../components/sections/PortfolioGrid';
import { PartnerTicker } from '../../components/sections/PartnerTicker';
import { ContactForm } from '../../components/sections/ContactForm';
import { AboutSection } from '../../components/sections/AboutSection';
import { getCarouselItems, getPartners, getPortfolioItems, getMissionStats } from '@/lib/fetch-content';

export const revalidate = 0; // Ensure fresh data

export default async function Home() {
  const [carouselItems, partners, portfolioItems, stats] = await Promise.all([
    getCarouselItems(),
    getPartners(),
    getPortfolioItems(),
    getMissionStats()
  ]);

  return (
    <div className="flex flex-col">
      <HeroCarousel items={carouselItems} />
      <AboutSection stats={stats} />
      <PartnerTicker partners={partners} />
      <PortfolioGrid items={portfolioItems} />
      <ContactForm />
    </div>
  );
}
