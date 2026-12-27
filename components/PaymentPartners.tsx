'use client';
// components/PaymentPartners.tsx — Trust strip for the payment processing
// partners Ékié uses. Users seeing these names on the pay page, the vendor
// store pages, and in the footer helps the first-time payer trust the
// checkout: these are the licensed rails their money actually flows through.
//
// Logos live in /public/partners/<slug>.png. For partners whose brand
// assets we don't yet have (Visa/Mastercard — their usage terms are
// stricter), we fall back to a tinted text badge so the strip still shows
// the full stack.

import Image from 'next/image';
import { ShieldCheck } from 'lucide-react';
import { useLang } from '@/lib/LanguageProvider';

type Partner = {
  name: string;
  color: string;
  // If set, the <img src> for this partner. If absent, we render a text badge.
  logo?: string;
};

const PARTNERS: Partner[] = [
  { name: 'Visa',         color: '#1A1F71' },
  { name: 'Mastercard',   color: '#EB001B' },
  { name: 'Flutterwave',  color: '#F5A623', logo: '/partners/flutterwave.png' },
  { name: 'Orange Money', color: '#FF7900', logo: '/partners/orange.png' },
  { name: 'MTN MoMo',     color: '#FFCC00', logo: '/partners/mtn.png' },
  { name: 'CinetPay',     color: '#0F5E96', logo: '/partners/cinetpay.png' },
];

function TextBadge({ partner }: { partner: Partner }) {
  // Subtle tinted background — 10% opacity of the brand colour — with
  // the brand colour as the text. Fallback when we don't have the logo.
  return (
    <span
      className="inline-flex items-center px-3 py-1.5 rounded-lg text-xs font-semibold tracking-wide"
      style={{
        backgroundColor: `${partner.color}1A`, // 1A = 10% alpha in hex
        color: partner.color,
        border: `1px solid ${partner.color}33`,
      }}
    >
      {partner.name}
    </span>
  );
}

function LogoBadge({ partner }: { partner: Partner }) {
  // White pill with a 28px-tall logo — matches card height on both the
  // light trust strip and the dark footer strip, so one component works
  // in both places.
  return (
    <span
      className="inline-flex items-center justify-center bg-white rounded-lg px-2.5 py-1.5 border border-ink/10"
      style={{ minWidth: 60, height: 32 }}
      title={partner.name}
    >
      <Image
        src={partner.logo!}
        alt={partner.name}
        width={60}
        height={20}
        className="object-contain"
        style={{ maxHeight: 20, width: 'auto' }}
        unoptimized // Small PNGs — skip Next/Image optimizer round-trip
      />
    </span>
  );
}

function PartnerBadge({ partner }: { partner: Partner }) {
  return partner.logo ? <LogoBadge partner={partner} /> : <TextBadge partner={partner} />;
}

/**
 * Full trust strip for prominent placement (the pay page, a vendor
 * checkout screen). Shows the shield + the full label + all partner
 * badges on one row (wrapping on narrow screens).
 */
export function PaymentPartnersStrip() {
  const { lang } = useLang();
  const label = lang === 'fr'
    ? 'Paiements sécurisés par nos partenaires agréés :'
    : 'Secure payments via our licensed partners:';

  return (
    <div className="rounded-2xl bg-white/80 border border-ink/10 px-5 py-4 flex flex-col sm:flex-row sm:items-center gap-3">
      <div className="flex items-center gap-2 shrink-0">
        <ShieldCheck size={16} className="text-green" />
        <span className="text-xs font-semibold uppercase tracking-wider text-green">
          {label}
        </span>
      </div>
      <div className="flex flex-wrap items-center gap-1.5">
        {PARTNERS.map(p => <PartnerBadge key={p.name} partner={p} />)}
      </div>
    </div>
  );
}

/**
 * Compact dark-mode version for the site footer — same brands but
 * without the shield + label, so it reads as a quiet strip rather
 * than a trust callout.
 */
export function PaymentPartnersFooterStrip() {
  const { lang } = useLang();
  const label = lang === 'fr'
    ? 'Paiements traités par :'
    : 'Payments processed by:';

  return (
    <div className="flex flex-col sm:flex-row sm:items-center gap-3 pb-6 mb-6 border-b border-white/10">
      <span className="text-[11px] font-semibold uppercase tracking-wider text-white/40 shrink-0">
        {label}
      </span>
      <div className="flex flex-wrap items-center gap-1.5">
        {PARTNERS.map(p => <PartnerBadge key={p.name} partner={p} />)}
      </div>
    </div>
  );
}
