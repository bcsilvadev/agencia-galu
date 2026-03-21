import { HeroCarousel } from '../../components/sections/HeroCarousel';
import { PortfolioGrid } from '../../components/sections/PortfolioGrid';
import { PartnerTicker } from '../../components/sections/PartnerTicker';
import { ContactForm } from '../../components/sections/ContactForm';
import { AboutSection } from '../../components/sections/AboutSection';
import { ServicesSection } from '../../components/sections/ServicesSection';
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
    <div className="flex flex-col bg-background">
      <HeroCarousel items={carouselItems} />
      <AboutSection stats={stats} />
      <ServicesSection />
      <PartnerTicker partners={partners} />
      <PortfolioGrid items={portfolioItems} />
      <ContactForm />
    </div>
  );
}
