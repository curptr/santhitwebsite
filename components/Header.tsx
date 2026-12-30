'use client';

import { useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { Menu, X } from 'lucide-react';
import { InquiryTabKey, NAV_LINKS } from '@/lib/data';
import SanThitLogo from './SanThitLogo';

interface HeaderProps {
  onSelectInquiry: (tab: InquiryTabKey, preselect?: string) => void;
}

export default function Header({ onSelectInquiry }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = () => {
    setMobileMenuOpen(false);
  };

  const handleActionClick = (tab: InquiryTabKey) => {
    setMobileMenuOpen(false);
    onSelectInquiry(tab);
  };

  return (
    <header className="sticky top-0 z-40 bg-light-surface-container-lowest/95 backdrop-blur-sm border-b border-light-outline-variant">
      {/* Subtle corporate top bar echoing the letterhead wave accent */}
      <div className="h-1.5 w-full bg-brand-navy flex" aria-hidden="true">
        <div className="w-3/4 bg-brand-navy" />
        <div className="w-1/6 bg-brand-blue" />
        <div className="w-1/12 bg-brand-green" />
      </div>

      <div className="max-w-7xl mx-auto px-6 h-[68px] flex items-center justify-between gap-8">
        {/* Zone 1: Brand mark (single-line wordmark) */}
        <a
          href="#top"
          className="flex items-center gap-3 shrink-0 rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary"
        >
          <SanThitLogo className="w-10 h-10 shrink-0" />
          <span className="font-headline text-[20px] font-extrabold tracking-tight text-brand-navy whitespace-nowrap shrink-0">
            SAN THIT
          </span>
        </a>

        {/* Zone 2: Clean single-line navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-8 text-[14px] font-semibold text-light-on-surface"
        >
          {NAV_LINKS.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="relative py-1 whitespace-nowrap shrink-0 text-light-on-surface hover:text-light-secondary transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded after:content-[''] after:absolute after:left-0 after:bottom-0 after:h-[1.5px] after:w-full after:origin-left after:scale-x-0 after:bg-light-secondary after:transition-transform after:duration-150 hover:after:scale-x-100"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single primary action + mobile menu button */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => handleActionClick('consultation')}
            className="hidden sm:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 cursor-pointer"
          >
            Book Consultation
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-expanded={mobileMenuOpen}
            aria-label={mobileMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-brand-navy hover:bg-light-surface-container-low transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Responsive mobile navigation drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.18, ease: [0.16, 1, 0.3, 1] }}
            className="md:hidden border-t border-light-outline-variant bg-light-surface-container-lowest"
          >
            <nav
              aria-label="Mobile Navigation"
              className="max-w-7xl mx-auto px-6 py-4 flex flex-col gap-1"
            >
              {NAV_LINKS.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={handleNavClick}
                  className="py-3 px-2 rounded-lg text-[15px] font-semibold text-light-on-surface hover:bg-light-surface-container-low hover:text-light-secondary transition-colors"
                >
                  {link.label}
                </a>
              ))}
              <div className="pt-3 mt-2 border-t border-light-surface-variant flex flex-col gap-2">
                <button
                  type="button"
                  onClick={() => handleActionClick('support')}
                  className="w-full py-3 px-4 rounded-lg border border-light-outline-variant text-[14px] font-semibold text-brand-navy hover:bg-light-surface-container-low transition-colors cursor-pointer"
                >
                  24/7 Support Desk
                </button>
                <button
                  type="button"
                  onClick={() => handleActionClick('consultation')}
                  className="w-full py-3 px-4 rounded-lg bg-light-primary text-light-on-primary text-[14px] font-semibold hover:bg-brand-navy transition-colors cursor-pointer"
                >
                  Book Consultation
                </button>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
