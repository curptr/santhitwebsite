'use client';

import { motion } from 'motion/react';
import { GraduationCap, Headphones } from 'lucide-react';
import { InquiryTabKey, OFFICE_CONTACT } from '@/lib/data';
import SafeImage from './SafeImage';

interface SpotlightSectionProps {
  onSelectInquiry: (tab: InquiryTabKey, preselect?: string) => void;
}

export default function SpotlightSection({ onSelectInquiry }: SpotlightSectionProps) {
  return (
    <section
      id="consulting"
      className="bg-light-surface-container-low border-y border-light-outline-variant py-16 lg:py-24"
    >
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-16 lg:gap-20">
        {/* Row 1: Consulting */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-6 rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <SafeImage
              src="/images/consulting-session.jpg"
              alt="San Thit senior IT consultant reviewing systems architecture with enterprise leaders"
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              fallbackTitle="San Thit Systems Architecture Consulting"
            />
          </div>

          <div className="lg:col-span-6 flex flex-col gap-5">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.015em] font-bold text-brand-navy text-balance">
              Clarity Before You Commit Budget
            </h2>
            <p className="text-[16px] lg:text-[17px] leading-[1.6] text-light-on-surface-variant text-pretty">
              Whether you are scaling a growing business or modernizing enterprise operations, our
              consultants map your current bottlenecks and deliver a concrete technical plan within
              days.
            </p>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-1">
              <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1">
                <span className="font-title text-[16px] font-semibold text-brand-navy">
                  Architecture Audit
                </span>
                <span className="text-[13px] leading-snug text-light-on-surface-variant">
                  Security, cloud spend, and performance review.
                </span>
              </div>
              <div className="p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant flex flex-col gap-1">
                <span className="font-title text-[16px] font-semibold text-brand-navy">
                  Delivery Roadmap
                </span>
                <span className="text-[13px] leading-snug text-light-on-surface-variant">
                  Clear milestones, staffing, and fixed-scope quotes.
                </span>
              </div>
            </div>

            <div className="pt-2">
              <button
                type="button"
                onClick={() => onSelectInquiry('consultation', 'IT Consulting & Audit')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-brand-navy focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer"
              >
                Book an IT Consultation
              </button>
            </div>
          </div>
        </motion.div>

        {/* Row 2: Training & Support */}
        <motion.div
          id="training"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
        >
          <div className="lg:col-span-6 order-2 lg:order-1 flex flex-col gap-5">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.015em] font-bold text-brand-navy text-balance">
              Equip Your Team &amp; Keep Systems Running
            </h2>
            <p className="text-[16px] lg:text-[17px] leading-[1.6] text-light-on-surface-variant text-pretty">
              Great software only works when your people are confident using it. Enroll teams in
              our Yangon training cohorts or pair your office with our 24/7 technical support desk.
            </p>

            <div id="support" className="flex flex-col gap-3 pt-1">
              <div className="flex items-center gap-4 p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
                <div className="w-10 h-10 rounded-lg bg-light-secondary-container/70 text-brand-blue flex items-center justify-center shrink-0">
                  <GraduationCap className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-[16px] font-semibold text-brand-navy">
                    Corporate IT &amp; Cloud Workshops
                  </span>
                  <span className="text-[13px] leading-snug text-light-on-surface-variant">
                    In-person at Innovation Street or on-site at your office
                  </span>
                </div>
              </div>

              <div className="flex items-center gap-4 p-4 rounded-xl bg-light-surface-container-lowest border border-light-outline-variant">
                <div className="w-10 h-10 rounded-lg bg-brand-green-soft text-brand-green flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" aria-hidden="true" />
                </div>
                <div className="flex flex-col min-w-0">
                  <span className="font-title text-[16px] font-semibold text-brand-navy">
                    Managed Helpdesk &amp; On-Site Care
                  </span>
                  <span className="text-[13px] leading-snug text-light-on-surface-variant">
                    Direct hotline{' '}
                    <a
                      href={OFFICE_CONTACT.phoneHref}
                      className="font-mono font-medium text-brand-navy tabular-nums hover:underline"
                    >
                      {OFFICE_CONTACT.phoneDisplay}
                    </a>{' '}
                    for urgent incidents
                  </span>
                </div>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-3.5 pt-2">
              <button
                type="button"
                onClick={() => onSelectInquiry('training', 'Custom Corporate Bootcamp')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg bg-light-secondary text-light-on-secondary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-primary focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer"
              >
                Enroll in IT Training
              </button>
              <button
                type="button"
                onClick={() => onSelectInquiry('support', 'Managed SLA Inquiry')}
                className="inline-flex items-center justify-center px-6 py-3 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-light-primary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-light-surface-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer"
              >
                Get Technical Support
              </button>
            </div>
          </div>

          <div className="lg:col-span-6 order-1 lg:order-2 rounded-2xl overflow-hidden border border-light-outline-variant bg-light-surface-container-lowest">
            <SafeImage
              src="/images/training-workshop.jpg"
              alt="San Thit corporate IT training workshop in Yangon"
              aspectClassName="aspect-[4/3]"
              sizes="(max-width: 1024px) 100vw, 50vw"
              fallbackTitle="San Thit Corporate IT Training Workshop"
            />
          </div>
        </motion.div>
      </div>
    </section>
  );
}
