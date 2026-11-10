import HeroSection from '@/components/home/HeroSection';
import WhyChooseSection from '@/components/home/WhyChooseSection';
import TrendingSection from '@/components/home/TrendingSection';
import FeaturedStories from '@/components/home/FeaturedStories';
import CategoriesSection from '@/components/home/CategoriesSection';
import LatestStoriesSection from '@/components/home/LatestStoriesSection';
import ValuesSection from '@/components/home/ValuesSection';
import FeaturedAuthorsSection from '@/components/home/FeaturedAuthorsSection';
import NewsletterSection from '@/components/home/NewsletterSection';
import CTASection from '@/components/home/CTASection';

export default function HomePage() {
  return (
    <>
      {/* 1. Hero with Organic Backdrop & Trust Metrics */}
      <HeroSection />

      {/* 2. Why Choose InkSpace & Feature Pillars */}
      <WhyChooseSection />

      {/* 3. Trending on InkSpace (01 to 06 Numbered Ranking) */}
      <TrendingSection />

      {/* 3. Featured Stories (Matching Reference Image) */}
      <FeaturedStories />

      {/* 4. Curated Topics & Categories (With Live Dynamic Counts) */}
      <CategoriesSection />

      {/* 5. Editorial & Community Feed (Magazine Grid + Category Tabs) */}
      <LatestStoriesSection />

      {/* 6. InkSpace Editorial Values & Manifesto */}
      <ValuesSection />

      {/* 7. Featured Authors & Editorial Curators Spotlight */}
      <FeaturedAuthorsSection />

      {/* 8. The Sunday Dispatch Newsletter */}
      <NewsletterSection />

      {/* 9. Final Call-to-Action Banner */}
      <CTASection />
    </>
  );
}
