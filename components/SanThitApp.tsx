'use client';

import { useState } from 'react';
import { MotionConfig } from 'motion/react';
import { InquiryTabKey, TAB_CONFIGS } from '@/lib/data';
import Header from './Header';
import HeroSection from './HeroSection';
import ServicesSection from './ServicesSection';
import SpotlightSection from './SpotlightSection';
import EngageSection from './EngageSection';
import Footer from './Footer';

export default function SanThitApp() {
  const [activeTab, setActiveTab] = useState<InquiryTabKey>('consultation');
  const [selectedOption, setSelectedOption] = useState<string>(
    TAB_CONFIGS.consultation.options[0]
  );

  const handleTabChange = (tab: InquiryTabKey, preselect?: string) => {
    setActiveTab(tab);
    const options = TAB_CONFIGS[tab].options;
    if (preselect && options.includes(preselect)) {
      setSelectedOption(preselect);
    } else {
      setSelectedOption(options[0]);
    }
  };

  const handleSelectInquiry = (tab: InquiryTabKey, preselect?: string) => {
    handleTabChange(tab, preselect);
    const engageEl = document.getElementById('engage');
    if (engageEl) {
      engageEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen flex flex-col bg-light-surface text-light-on-surface">
        <Header onSelectInquiry={handleSelectInquiry} />
        <main id="top" className="flex-1">
          <HeroSection onSelectInquiry={handleSelectInquiry} />
          <ServicesSection onSelectInquiry={handleSelectInquiry} />
          <SpotlightSection onSelectInquiry={handleSelectInquiry} />
          <EngageSection
            activeTab={activeTab}
            selectedOption={selectedOption}
            onTabChange={handleTabChange}
            onOptionChange={setSelectedOption}
          />
        </main>
        <Footer />
      </div>
    </MotionConfig>
  );
}
