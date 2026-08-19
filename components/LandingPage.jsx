'use client';

import { useLanguage } from '@/context/LanguageProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import LogoStrip from '@/components/sections/LogoStrip';
import Categories from '@/components/sections/Categories';
import FeaturedJobs from '@/components/sections/FeaturedJobs';
import HowItWorks from '@/components/sections/HowItWorks';
import Features from '@/components/sections/Features';
import Testimonials from '@/components/sections/Testimonials';
import CtaBanner from '@/components/sections/CtaBanner';

/**
 * Page composition. Its only job is to pull the active dictionary once and
 * hand each section the slice it owns — sections never reach into the content
 * files themselves, which keeps them reusable and independently testable.
 */
export default function LandingPage() {
  const { content } = useLanguage();

  return (
    <>
      <a href="#main" className="skipLink">
        {content.nav.skipToContent}
      </a>

      <Header content={content.nav} />

      <main id="main">
        <Hero content={content.hero} />
        <LogoStrip content={content.logos} />
        <Categories content={content.categories} />
        <FeaturedJobs content={content.jobs} />
        <HowItWorks content={content.howItWorks} />
        <Features content={content.features} />
        <Testimonials content={content.testimonials} />
        <CtaBanner content={content.cta} />
      </main>

      <Footer content={content.footer} />
    </>
  );
}
