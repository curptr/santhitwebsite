'use client';

import { motion } from 'motion/react';
import { BadgeCheck, Calendar, GraduationCap, Headphones } from 'lucide-react';
import { HERO_METRICS, InquiryTabKey } from '@/lib/data';
import SafeImage from './SafeImage';

interface HeroSectionProps {
  onSelectInquiry: (tab: InquiryTabKey, preselect?: string) => void;
}

export default function HeroSection({ onSelectInquiry }: HeroSectionProps) {
  return (
    <section className="bg-light-surface-container-lowest border-b border-light-outline-variant">
      <div className="max-w-7xl mx-auto px-6 py-14 lg:py-20 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
        {/* Left Copy & Primary CTAs */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-6"
        >
          <div className="flex items-center gap-2 text-[13px] font-semibold text-light-on-secondary-container">
            <BadgeCheck className="w-4 h-4 text-light-secondary shrink-0" aria-hidden="true" />
            <span>Yangon, Myanmar</span>
            <span aria-hidden="true" className="text-light-outline">
              ·
            </span>
            <span className="text-light-on-surface-variant font-medium">
              Enterprise &amp; SME Technology Partner
            </span>
          </div>

          <h1 className="font-headline text-[clamp(2.25rem,4vw,3.25rem)] leading-[1.12] tracking-[-0.02em] font-extrabold text-brand-navy text-balance">
            Building a Smarter Digital Future Together
          </h1>

          <p className="text-[17px] leading-[1.6] text-light-on-surface-variant max-w-prose text-pretty">
            San Thit delivers end-to-end IT solution development, resilient cloud infrastructure,
            strategic consulting, practical team training, and responsive 24/7 technical support
            for organizations across Myanmar.
          </p>

          {/* Primary & Secondary Action Row */}
          <div className="flex flex-wrap items-center gap-3.5 pt-1">
            <button
              type="button"
              onClick={() => onSelectInquiry('consultation')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 cursor-pointer"
            >
              <Calendar className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Book an IT Consultation</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectInquiry('quote')}
              className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-primary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container-low focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer"
            >
              <span>Request a Project Quote</span>
            </button>
          </div>

          {/* Quick Links for Support & Training */}
          <div className="flex flex-wrap items-center gap-6 pt-5 border-t border-light-surface-variant">
            <button
              type="button"
              onClick={() => onSelectInquiry('support')}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
            >
              <Headphones className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Get Technical Support</span>
            </button>

            <button
              type="button"
              onClick={() => onSelectInquiry('training')}
              className="inline-flex items-center gap-2 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
            >
              <GraduationCap className="w-4 h-4 shrink-0" aria-hidden="true" />
              <span>Enroll in IT Training</span>
            </button>
          </div>
        </motion.div>

        {/* Right Visual Frame + Metric Strip */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
          className="lg:col-span-6 flex flex-col gap-4"
        >
          <div className="rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-low shadow-sm">
            <SafeImage
              src="/images/hero-yangon-tech.jpg"
              alt="San Thit engineering and IT consulting team collaborating in a modern Yangon office"
              aspectClassName="aspect-video"
              sizes="(max-width: 1024px) 100vw, 50vw"
              priority
              fallbackTitle="San Thit Engineering & Consulting — Yangon"
            />
          </div>

          {/* Compact Metric Strip */}
          <div className="grid grid-cols-3 gap-3 sm:gap-4">
            {HERO_METRICS.map((metric) => (
              <div
                key={metric.label}
                className="p-4 rounded-xl bg-light-surface-container-low border border-light-outline-variant flex flex-col gap-1"
              >
                <span className="font-mono text-[18px] sm:text-[20px] leading-tight font-semibold text-brand-navy tabular-nums">
                  {metric.value}
                </span>
                <span className="text-[12px] sm:text-[13px] leading-snug text-light-on-surface-variant">
                  {metric.label}
                </span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
