'use client';

import { useLanguage } from '@/context/LanguageProvider';
import Header from '@/components/layout/Header';
import Footer from '@/components/layout/Footer';
import Hero from '@/components/sections/Hero';
import TrustSection from '@/components/sections/TrustSection';
import Challenge from '@/components/sections/Challenge';
import Solutions from '@/components/sections/Solutions';
import WhyChoose from '@/components/sections/WhyChoose';
import Platform from '@/components/sections/Platform';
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
        <TrustSection content={content.trust} />
        <Challenge content={content.challenge} />
        <Solutions content={content.solutions} />
        <WhyChoose content={content.whyChoose} />
        <Platform content={content.platform} />
        <Testimonials content={content.testimonials} />
        <CtaBanner content={content.cta} />
      </main>

      <Footer content={content.footer} />
    </>
  );
}
