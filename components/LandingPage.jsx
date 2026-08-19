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
import ImmediateWorkforce from '@/components/sections/ImmediateWorkforce';
import Corridor from '@/components/sections/Corridor';
import WhyDifferent from '@/components/sections/WhyDifferent';
import Industries from '@/components/sections/Industries';
import BuiltForAbuDhabi from '@/components/sections/BuiltForAbuDhabi';
import Vision from '@/components/sections/Vision';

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
        <ImmediateWorkforce content={content.immediateWorkforce} />
        <Corridor content={content.corridor} />
        <WhyDifferent content={content.whyDifferent} />
        <Industries content={content.industries} />
        <BuiltForAbuDhabi content={content.builtFor} />
        <Vision content={content.vision} />
      </main>

      <Footer content={content.footer} />
    </>
  );
}
