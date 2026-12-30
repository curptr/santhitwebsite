'use client';

import { FormEvent, useCallback, useState, useSyncExternalStore } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import {
  AlertCircle,
  Check,
  CheckCircle2,
  ChevronDown,
  ChevronUp,
  Copy,
  Globe,
  Loader2,
  Mail,
  MapPin,
  Phone,
  Trash2,
} from 'lucide-react';
import {
  InquiryTabKey,
  OFFICE_CONTACT,
  SubmittedInquiry,
  TAB_CONFIGS,
  TAB_ORDER,
} from '@/lib/data';

const STORAGE_KEY = 'santhit_recent_inquiries_v1';
const STORAGE_EVENT = 'santhit-inquiries-change';
const EMPTY_INQUIRIES: SubmittedInquiry[] = [];

let cachedRawSnapshot: string | null = null;
let cachedParsedSnapshot: SubmittedInquiry[] = EMPTY_INQUIRIES;

function readInquiriesSnapshot(): SubmittedInquiry[] {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === cachedRawSnapshot) {
      return cachedParsedSnapshot;
    }
    cachedRawSnapshot = raw;
    if (!raw) {
      cachedParsedSnapshot = EMPTY_INQUIRIES;
      return cachedParsedSnapshot;
    }
    const parsed = JSON.parse(raw) as unknown;
    cachedParsedSnapshot = Array.isArray(parsed)
      ? (parsed as SubmittedInquiry[]).slice(0, 10)
      : EMPTY_INQUIRIES;
    return cachedParsedSnapshot;
  } catch {
    return EMPTY_INQUIRIES;
  }
}

function subscribeInquiries(onStoreChange: () => void): () => void {
  const handleChange = () => onStoreChange();
  window.addEventListener('storage', handleChange);
  window.addEventListener(STORAGE_EVENT, handleChange);
  return () => {
    window.removeEventListener('storage', handleChange);
    window.removeEventListener(STORAGE_EVENT, handleChange);
  };
}

interface EngageSectionProps {
  activeTab: InquiryTabKey;
  selectedOption: string;
  onTabChange: (tab: InquiryTabKey) => void;
  onOptionChange: (option: string) => void;
}

export default function EngageSection({
  activeTab,
  selectedOption,
  onTabChange,
  onOptionChange,
}: EngageSectionProps) {
  const config = TAB_CONFIGS[activeTab];

  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [organization, setOrganization] = useState('');
  const [details, setDetails] = useState('');

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [latestReceipt, setLatestReceipt] = useState<SubmittedInquiry | null>(null);
  const recentInquiries = useSyncExternalStore(
    subscribeInquiries,
    readInquiriesSnapshot,
    () => EMPTY_INQUIRIES
  );
  const [showHistory, setShowHistory] = useState(false);
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const persistHistory = useCallback((items: SubmittedInquiry[]) => {
    const trimmed = items.slice(0, 10);
    const serialized = JSON.stringify(trimmed);
    cachedRawSnapshot = serialized;
    cachedParsedSnapshot = trimmed;
    try {
      localStorage.setItem(STORAGE_KEY, serialized);
    } catch {
      // Ignore storage quota errors
    }
    window.dispatchEvent(new Event(STORAGE_EVENT));
  }, []);

  const handleCopy = async (value: string, label: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => {
        setCopiedField((prev) => (prev === label ? null : prev));
      }, 1800);
    } catch {
      // Clipboard API may be blocked in some contexts
    }
  };

  const handleTabSwitch = (nextTab: InquiryTabKey) => {
    setErrorMessage(null);
    setLatestReceipt(null);
    onTabChange(nextTab);
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setErrorMessage(null);

    const trimmedName = fullName.trim();
    const trimmedEmail = email.trim();

    if (trimmedName.length < 2) {
      setErrorMessage('Please enter your full name.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setErrorMessage('Please enter a valid work email address.');
      return;
    }

    setIsSubmitting(true);
    try {
      const response = await fetch('/api/inquiries', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          tab: activeTab,
          fullName: trimmedName,
          email: trimmedEmail,
          organization: organization.trim(),
          contextSelection: selectedOption,
          details: details.trim(),
        }),
      });

      const data = (await response.json()) as {
        error?: string;
        inquiry?: SubmittedInquiry;
      };

      if (!response.ok || !data.inquiry) {
        setErrorMessage(data.error || 'Could not submit your request. Please try again.');
        return;
      }

      setLatestReceipt(data.inquiry);
      persistHistory([data.inquiry, ...recentInquiries]);
      setDetails('');
    } catch {
      setErrorMessage('Network error while submitting your request. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleClearHistory = () => {
    persistHistory([]);
    setShowHistory(false);
  };

  return (
    <section id="engage" className="bg-light-surface py-16 lg:py-24">
      <div className="max-w-7xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-start">
        {/* Left Direct Contact & Office Details */}
        <div className="lg:col-span-5 flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <h2 className="font-headline text-[clamp(1.75rem,3vw,2.25rem)] leading-[1.2] tracking-[-0.015em] font-bold text-brand-navy text-balance">
              Start With the Right Path
            </h2>
            <p className="text-[16px] lg:text-[17px] leading-[1.6] text-light-on-surface-variant text-pretty">
              Choose what you need today—our Yangon engineering, consulting, training, or support
              leads will respond directly.
            </p>
          </div>

          <div className="p-6 sm:p-7 rounded-2xl bg-light-primary-container text-light-on-primary flex flex-col gap-5">
            <h3 className="font-headline text-[20px] font-bold text-light-on-primary">
              San Thit Head Office
            </h3>

            <div className="flex flex-col gap-4">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-5 h-5 text-brand-green shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="text-[15px] leading-snug text-light-on-primary-container">
                    {OFFICE_CONTACT.address}
                  </span>
                </div>
                <button
                  type="button"
                  onClick={() => handleCopy(OFFICE_CONTACT.address, 'address')}
                  aria-label="Copy office address"
                  className="p-1.5 rounded-md text-light-on-primary-container/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'address' ? (
                    <Check className="w-4 h-4 text-brand-green" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={OFFICE_CONTACT.phoneHref}
                  className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                >
                  <Phone className="w-5 h-5 text-brand-green shrink-0" aria-hidden="true" />
                  <span className="font-mono text-[15px] text-light-on-primary-container tabular-nums group-hover:text-white transition-colors">
                    {OFFICE_CONTACT.phoneDisplay}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(OFFICE_CONTACT.phoneDisplay, 'phone')}
                  aria-label="Copy phone number"
                  className="p-1.5 rounded-md text-light-on-primary-container/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'phone' ? (
                    <Check className="w-4 h-4 text-brand-green" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center justify-between gap-3">
                <a
                  href={OFFICE_CONTACT.emailHref}
                  className="flex items-center gap-3 group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                >
                  <Mail className="w-5 h-5 text-brand-green shrink-0" aria-hidden="true" />
                  <span className="text-[15px] text-light-on-primary-container group-hover:text-white transition-colors">
                    {OFFICE_CONTACT.email}
                  </span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy(OFFICE_CONTACT.email, 'email')}
                  aria-label="Copy email address"
                  className="p-1.5 rounded-md text-light-on-primary-container/80 hover:text-white hover:bg-white/10 transition-colors shrink-0 cursor-pointer"
                >
                  {copiedField === 'email' ? (
                    <Check className="w-4 h-4 text-brand-green" />
                  ) : (
                    <Copy className="w-4 h-4" />
                  )}
                </button>
              </div>

              <div className="flex items-center gap-3">
                <Globe className="w-5 h-5 text-brand-green shrink-0" aria-hidden="true" />
                <a
                  href={OFFICE_CONTACT.websiteHref}
                  className="text-[15px] text-light-on-primary-container hover:text-white transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/60 rounded"
                >
                  {OFFICE_CONTACT.website}
                </a>
              </div>
            </div>

            {copiedField && (
              <p className="text-[12px] font-medium text-brand-green-soft">
                Copied {copiedField} to clipboard.
              </p>
            )}
          </div>
        </div>

        {/* Right Interactive Multi-Goal Form Card */}
        <div className="lg:col-span-7 p-6 sm:p-8 rounded-2xl bg-light-surface-container-lowest border border-light-outline-variant shadow-sm flex flex-col gap-6">
          {/* 4-Action Switcher */}
          <div
            role="tablist"
            aria-label="Choose inquiry type"
            className="grid grid-cols-2 sm:grid-cols-4 gap-1.5 p-1.5 rounded-xl bg-light-surface-container-low border border-light-outline-variant"
          >
            {TAB_ORDER.map((tabKey) => {
              const isActive = tabKey === activeTab;
              return (
                <button
                  key={tabKey}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => handleTabSwitch(tabKey)}
                  className={`relative px-3 py-2.5 rounded-lg text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary cursor-pointer ${
                    isActive
                      ? 'text-light-on-primary'
                      : 'text-light-on-surface-variant hover:text-light-on-surface'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="santhit-active-tab"
                      transition={{ type: 'spring', stiffness: 450, damping: 36 }}
                      className="absolute inset-0 rounded-lg bg-light-primary"
                      aria-hidden="true"
                    />
                  )}
                  <span className="relative z-10">{TAB_CONFIGS[tabKey].tabLabel}</span>
                </button>
              );
            })}
          </div>

          <form onSubmit={handleSubmit} noValidate className="flex flex-col gap-5">
            <AnimatePresence mode="wait">
              <motion.div
                key={activeTab}
                initial={{ opacity: 0, y: 6 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.16, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-1"
              >
                <h3 className="font-headline text-[20px] font-bold text-brand-navy">
                  {config.heading}
                </h3>
                <p className="text-[14px] text-light-on-surface-variant">{config.subcopy}</p>
              </motion.div>
            </AnimatePresence>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-light-on-surface">
                  Full name
                </span>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  placeholder="Kyaw Zin Htet"
                  autoComplete="name"
                  className="w-full px-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-light-on-surface">
                  Work email
                </span>
                <div className="relative flex items-center">
                  <Mail
                    className="w-4 h-4 text-light-on-surface-variant absolute left-3.5 pointer-events-none"
                    aria-hidden="true"
                  />
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="kyaw@company.com.mm"
                    inputMode="email"
                    autoComplete="email"
                    className="w-full pl-10 pr-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors"
                  />
                </div>
              </label>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-light-on-surface">
                  Organization
                </span>
                <input
                  type="text"
                  value={organization}
                  onChange={(e) => setOrganization(e.target.value)}
                  placeholder="Company or institution name"
                  autoComplete="organization"
                  className="w-full px-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors"
                />
              </label>

              <label className="flex flex-col gap-1.5">
                <span className="text-[14px] font-semibold text-light-on-surface">
                  {config.contextLabel}
                </span>
                <select
                  value={selectedOption}
                  onChange={(e) => onOptionChange(e.target.value)}
                  className="w-full px-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors"
                >
                  {config.options.map((opt) => (
                    <option key={opt} value={opt}>
                      {opt}
                    </option>
                  ))}
                </select>
              </label>
            </div>

            <label className="flex flex-col gap-1.5">
              <span className="text-[14px] font-semibold text-light-on-surface">
                Project or request details
              </span>
              <textarea
                rows={3}
                value={details}
                onChange={(e) => setDetails(e.target.value)}
                placeholder={config.detailsPlaceholder}
                className="w-full px-4 py-2.5 rounded-lg border border-light-outline-variant bg-light-surface-container-lowest text-[15px] text-light-on-surface placeholder:text-light-outline focus:border-light-secondary focus:ring-2 focus:ring-light-secondary-container focus:outline-none transition-colors resize-y"
              />
            </label>

            {errorMessage && (
              <div
                role="alert"
                className="p-3.5 rounded-xl bg-light-error-container text-light-on-error-container flex items-center gap-2.5 text-[14px]"
              >
                <AlertCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
                <span>{errorMessage}</span>
              </div>
            )}

            <div className="flex flex-wrap items-center justify-between gap-4 pt-1">
              <span className="text-[13px] text-light-on-surface-variant">
                {config.responseNote}
              </span>
              <button
                type="submit"
                disabled={isSubmitting}
                className="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-lg bg-light-primary text-light-on-primary text-[14px] font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-brand-navy disabled:opacity-65 disabled:cursor-not-allowed focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-light-secondary focus-visible:ring-offset-2 cursor-pointer"
              >
                {isSubmitting ? (
                  <>
                    <Loader2 className="w-4 h-4 animate-spin shrink-0" aria-hidden="true" />
                    <span>Submitting...</span>
                  </>
                ) : (
                  <span>{config.submitLabel}</span>
                )}
              </button>
            </div>

            <AnimatePresence>
              {latestReceipt && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -4 }}
                  transition={{ duration: 0.2 }}
                  role="status"
                  className="p-4 rounded-xl bg-brand-green-soft text-light-on-tertiary-container flex flex-col gap-2"
                >
                  <div className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="w-5 h-5 text-brand-green shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <div className="flex flex-col gap-0.5 text-[14px]">
                      <span className="font-semibold">
                        Request received. Our Yangon team will reach out shortly via email or phone.
                      </span>
                      <span className="text-[13px] text-light-on-tertiary-container/85">
                        Reference:{' '}
                        <strong className="font-mono tabular-nums">
                          {latestReceipt.referenceId}
                        </strong>{' '}
                        · {latestReceipt.contextSelection} · {latestReceipt.responseEta}
                      </span>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </form>

          {/* Saved Inquiry History (localStorage) */}
          {recentInquiries.length > 0 && (
            <div className="pt-4 border-t border-light-surface-variant flex flex-col gap-3">
              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={() => setShowHistory((prev) => !prev)}
                  className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-brand-navy hover:text-light-secondary transition-colors cursor-pointer"
                >
                  <span>Your saved submissions ({recentInquiries.length})</span>
                  {showHistory ? (
                    <ChevronUp className="w-4 h-4" />
                  ) : (
                    <ChevronDown className="w-4 h-4" />
                  )}
                </button>
                {showHistory && (
                  <button
                    type="button"
                    onClick={handleClearHistory}
                    className="inline-flex items-center gap-1 text-[12px] font-medium text-light-on-surface-variant hover:text-light-error transition-colors cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" aria-hidden="true" />
                    <span>Clear history</span>
                  </button>
                )}
              </div>

              <AnimatePresence>
                {showHistory && (
                  <motion.ul
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -4 }}
                    transition={{ duration: 0.16 }}
                    className="divide-y divide-light-surface-variant border border-light-outline-variant rounded-xl bg-light-surface-container-low/50 px-4"
                  >
                    {recentInquiries.map((item) => (
                      <li
                        key={item.referenceId}
                        className="py-3 flex flex-wrap items-center justify-between gap-2 text-[13px]"
                      >
                        <div className="flex flex-col gap-0.5 min-w-0">
                          <span className="font-semibold text-brand-navy truncate">
                            {TAB_CONFIGS[item.tab].tabLabel} · {item.contextSelection}
                          </span>
                          <span className="text-light-on-surface-variant text-[12px]">
                            {item.fullName} · {item.email}
                          </span>
                        </div>
                        <span className="font-mono text-[12px] font-medium text-light-on-surface-variant tabular-nums shrink-0">
                          {item.referenceId}
                        </span>
                      </li>
                    ))}
                  </motion.ul>
                )}
              </AnimatePresence>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
