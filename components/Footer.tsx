import { OFFICE_CONTACT } from '@/lib/data';

export default function Footer() {
  return (
    <footer className="bg-brand-navy text-light-on-primary">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div className="flex flex-col gap-1">
          <span className="font-headline text-[18px] sm:text-[20px] font-bold text-light-on-primary">
            {OFFICE_CONTACT.fullTitle}
          </span>
          <span className="text-[13px] text-light-on-primary-container">
            {OFFICE_CONTACT.tagline} · {OFFICE_CONTACT.address}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-6 text-[13px] text-light-on-primary-container">
          <a
            href={OFFICE_CONTACT.phoneHref}
            className="font-mono tabular-nums hover:text-white transition-colors whitespace-nowrap"
          >
            {OFFICE_CONTACT.phoneDisplay}
          </a>
          <a
            href={OFFICE_CONTACT.emailHref}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            {OFFICE_CONTACT.email}
          </a>
          <a
            href={OFFICE_CONTACT.websiteHref}
            className="hover:text-white transition-colors whitespace-nowrap"
          >
            {OFFICE_CONTACT.website}
          </a>
        </div>
      </div>

      {/* Bottom letterhead green/blue accent bar */}
      <div className="h-1.5 w-full flex" aria-hidden="true">
        <div className="w-1/4 bg-brand-green" />
        <div className="w-3/4 bg-brand-blue" />
      </div>
    </footer>
  );
}
