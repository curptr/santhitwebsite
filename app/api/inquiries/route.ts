import { NextRequest, NextResponse } from 'next/server';
import { InquiryTabKey, SubmittedInquiry, TAB_CONFIGS } from '@/lib/data';

const EMAIL_PATTERN = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

const RESPONSE_ETAS: Record<InquiryTabKey, string> = {
  consultation: 'Within 1 business day',
  quote: 'Within 2 business days',
  support: 'Under 15 minutes for critical incidents',
  training: 'Within 1 business day',
};

function isValidTab(value: unknown): value is InquiryTabKey {
  return typeof value === 'string' && value in TAB_CONFIGS;
}

function generateReferenceId(tab: InquiryTabKey): string {
  const prefixMap: Record<InquiryTabKey, string> = {
    consultation: 'CON',
    quote: 'QTE',
    support: 'SUP',
    training: 'TRN',
  };
  const year = new Date().getFullYear();
  const suffix = Math.floor(100000 + Math.random() * 900000);
  return `ST-${prefixMap[tab]}-${year}-${suffix}`;
}

export async function POST(req: NextRequest) {
  let body: Record<string, unknown>;
  try {
    body = (await req.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json(
      { error: 'Invalid JSON request payload.' },
      { status: 400 }
    );
  }

  const tab = body.tab;
  const fullName = typeof body.fullName === 'string' ? body.fullName.trim() : '';
  const email = typeof body.email === 'string' ? body.email.trim() : '';
  const organization =
    typeof body.organization === 'string' ? body.organization.trim().slice(0, 120) : '';
  const contextSelection =
    typeof body.contextSelection === 'string' ? body.contextSelection.trim().slice(0, 120) : '';
  const details = typeof body.details === 'string' ? body.details.trim().slice(0, 2000) : '';

  if (!isValidTab(tab)) {
    return NextResponse.json(
      { error: 'Please select a valid inquiry type.' },
      { status: 400 }
    );
  }

  if (fullName.length < 2 || fullName.length > 100) {
    return NextResponse.json(
      { error: 'Please enter your full name (2 to 100 characters).' },
      { status: 400 }
    );
  }

  if (!EMAIL_PATTERN.test(email) || email.length > 160) {
    return NextResponse.json(
      { error: 'Please enter a valid work email address.' },
      { status: 400 }
    );
  }

  const validOptions = TAB_CONFIGS[tab].options;
  const resolvedContext = validOptions.includes(contextSelection)
    ? contextSelection
    : validOptions[0];

  const inquiry: SubmittedInquiry = {
    referenceId: generateReferenceId(tab),
    tab,
    fullName,
    email,
    organization,
    contextSelection: resolvedContext,
    details,
    createdAt: new Date().toISOString(),
    responseEta: RESPONSE_ETAS[tab],
  };

  return NextResponse.json(
    {
      message: 'Request received. Our Yangon team will reach out shortly via email or phone.',
      inquiry,
    },
    { status: 201 }
  );
}
