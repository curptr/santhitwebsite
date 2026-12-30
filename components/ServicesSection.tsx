'use client';

import { motion } from 'motion/react';
import {
  ArrowRight,
  CheckCircle2,
  CloudCog,
  Code2,
  Headphones,
  Presentation,
  Users,
} from 'lucide-react';
import { InquiryTabKey } from '@/lib/data';

interface ServicesSectionProps {
  onSelectInquiry: (tab: InquiryTabKey, preselect?: string) => void;
}

export default function ServicesSection({ onSelectInquiry }: ServicesSectionProps) {
  return (
    <section id="services" className="bg-light-surface py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 flex flex-col gap-10">
        {/* Section header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="flex flex-col gap-2 max-w-2xl">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.015em] font-bold text-brand-navy text-balance">
              Five Core Capabilities Under One Roof
            </h2>
            <p className="text-[16px] lg:text-[17px] leading-[1.6] text-light-on-surface-variant text-pretty">
              Every service on our corporate charter works together—from custom software and cloud
              infrastructure to ongoing team education and helpdesk support.
            </p>
          </div>
          <button
            type="button"
            onClick={() => onSelectInquiry('quote')}
            className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 self-start md:self-auto cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
          >
            <span>Request a Custom Proposal</span>
            <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
          </button>
        </div>

        {/* Top Row: 2 Featured Engineering Pillars */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 items-stretch">
          {/* Pillar 1: IT Solution Development */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full flex flex-col justify-between gap-6 p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-200 hover:border-light-secondary/50"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div className="w-12 h-12 rounded-xl bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <Code2 className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-[12px] font-semibold text-light-on-surface-variant tracking-[0.01em]">
                  01 · Custom Engineering
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[24px] leading-[1.25] font-bold text-brand-navy">
                  IT Solution Development
                </h3>
                <p className="text-[15px] leading-[1.6] text-light-on-surface-variant text-pretty">
                  Tailored web applications, internal ERP modules, inventory portals, and API
                  integrations designed around your exact business workflows.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <li className="flex items-center gap-2 text-[14px] text-light-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>Web &amp; Enterprise Portals</span>
                </li>
                <li className="flex items-center gap-2 text-[14px] text-light-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>Legacy System Modernization</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-light-surface-variant flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectInquiry('quote', 'Custom Web / ERP Platform')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                <span>Request Solution Quote</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </motion.article>

          {/* Pillar 2: Cloud & Infrastructure */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.06, ease: [0.16, 1, 0.3, 1] }}
            className="h-full flex flex-col justify-between gap-6 p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-200 hover:border-light-secondary/50"
          >
            <div className="flex flex-col gap-5">
              <div className="flex items-center justify-between gap-4">
                <div className="w-12 h-12 rounded-xl bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center shrink-0">
                  <CloudCog className="w-6 h-6" aria-hidden="true" />
                </div>
                <span className="text-[12px] font-semibold text-light-on-surface-variant tracking-[0.01em]">
                  02 · Infrastructure &amp; Security
                </span>
              </div>

              <div className="flex flex-col gap-2">
                <h3 className="font-headline text-[24px] leading-[1.25] font-bold text-brand-navy">
                  Cloud &amp; Infrastructure
                </h3>
                <p className="text-[15px] leading-[1.6] text-light-on-surface-variant text-pretty">
                  Reliable cloud migrations, hybrid server virtualization, automated backups, and
                  hardened office networking built for zero unplanned downtime.
                </p>
              </div>

              <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2.5 pt-1">
                <li className="flex items-center gap-2 text-[14px] text-light-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>Cloud Migration &amp; Hosting</span>
                </li>
                <li className="flex items-center gap-2 text-[14px] text-light-on-surface">
                  <CheckCircle2 className="w-4 h-4 text-brand-green shrink-0" aria-hidden="true" />
                  <span>Firewall &amp; Backup Audits</span>
                </li>
              </ul>
            </div>

            <div className="pt-4 border-t border-light-surface-variant flex items-center justify-between">
              <button
                type="button"
                onClick={() => onSelectInquiry('consultation', 'Cloud & Infrastructure')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                <span>Schedule Infrastructure Review</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        </div>

        {/* Bottom Row: 3 Advisory, Training & Support Pillars */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
          {/* Pillar 3: IT Consulting */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
            className="h-full flex flex-col justify-between gap-5 p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-200 hover:border-light-secondary/50"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-light-surface-container text-brand-navy flex items-center justify-center shrink-0">
                  <Users className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[12px] font-semibold text-light-on-surface-variant">03</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-[20px] leading-[1.3] font-bold text-brand-navy">
                  IT Consulting
                </h3>
                <p className="text-[15px] leading-[1.55] text-light-on-surface-variant text-pretty">
                  Practical architecture reviews, vendor selection, and phased digital roadmaps
                  aligned with your budget.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-light-surface-variant">
              <button
                type="button"
                onClick={() => onSelectInquiry('consultation', 'IT Consulting & Audit')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                <span>Book an IT Consultation</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </motion.article>

          {/* Pillar 4: Training & Education */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.05, ease: [0.16, 1, 0.3, 1] }}
            className="h-full flex flex-col justify-between gap-5 p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-200 hover:border-light-secondary/50"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-light-surface-container text-brand-navy flex items-center justify-center shrink-0">
                  <Presentation className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[12px] font-semibold text-light-on-surface-variant">04</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-[20px] leading-[1.3] font-bold text-brand-navy">
                  Training &amp; Education
                </h3>
                <p className="text-[15px] leading-[1.55] text-light-on-surface-variant text-pretty">
                  Hands-on workshops for corporate staff, cybersecurity hygiene, and applied cloud
                  engineering tracks.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-light-surface-variant">
              <button
                type="button"
                onClick={() => onSelectInquiry('training', 'Cloud & DevOps Fundamentals')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                <span>Enroll in IT Training</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </motion.article>

          {/* Pillar 5: Technical Support */}
          <motion.article
            initial={{ opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.2 }}
            transition={{ duration: 0.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
            className="h-full flex flex-col justify-between gap-5 p-6 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant transition-colors duration-200 hover:border-brand-green/50"
          >
            <div className="flex flex-col gap-4">
              <div className="flex items-center justify-between gap-3">
                <div className="w-11 h-11 rounded-xl bg-brand-green-soft text-light-on-tertiary-container flex items-center justify-center shrink-0">
                  <Headphones className="w-5 h-5" aria-hidden="true" />
                </div>
                <span className="text-[12px] font-semibold text-light-on-surface-variant">05</span>
              </div>
              <div className="flex flex-col gap-1.5">
                <h3 className="font-headline text-[20px] leading-[1.3] font-bold text-brand-navy">
                  Technical Support
                </h3>
                <p className="text-[15px] leading-[1.55] text-light-on-surface-variant text-pretty">
                  Dedicated remote helpdesk and on-site Yangon engineers for rapid troubleshooting
                  and preventive care.
                </p>
              </div>
            </div>
            <div className="pt-4 border-t border-light-surface-variant">
              <button
                type="button"
                onClick={() => onSelectInquiry('support', 'Critical — System Down (< 15m)')}
                className="inline-flex items-center gap-1.5 text-[14px] font-semibold text-light-secondary hover:text-light-primary transition-colors duration-150 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary rounded"
              >
                <span>Get Technical Support</span>
                <ArrowRight className="w-4 h-4 shrink-0" aria-hidden="true" />
              </button>
            </div>
          </motion.article>
        </div>
      </div>
    </section>
  );
}
