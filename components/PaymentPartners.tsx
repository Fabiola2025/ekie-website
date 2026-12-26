'use client';
// components/PaymentPartners.tsx — Trust strip for the payment processing
// partners Ékié uses. Users seeing these names on the pay page and in the
// footer helps the first-time payer trust the checkout: these are the
// licensed rails their money actually flows through.
//
// Right now these are text labels styled as small badges — once we have
// the official SVG/PNG logos from each partner's brand page, swap the
// <span> inside each Badge for <img src="/partners/<slug>.svg" alt="..."/>.
// Partner brand pages to pull from:
//   Flutterwave → https://flutterwave.com/press
//   CinetPay    → https://cinetpay.com (footer → Press kit)
//   Visa/MC     → their respective brand asset libraries
//   Orange/MTN  → their operator brand pages

import { ShieldCheck } from 'lucide-react';
import { useLang } from '@/lib/LanguageProvider';

type Partner = {
  name: string;
  // Brand colour — used for the subtle tint on the badge.
  color: string;
};

const PARTNERS: Partner[] = [
  { name: 'Visa',         color: '#1A1F71' },
  { name: 'Mastercard',   color: '#EB001B' },
  { name: 'Flutterwave',  color: '#F5A623' },
  { name: 'Orange Money', color: '#FF7900' },
  { name: 'MTN MoMo',     color: '#FFCC00' },
  { name: 'CinetPay',     color: '#0F5E96' },
];

function Badge({ partner }: { partner: Partner }) {
  // Subtle tinted background — 12% opacity of the brand colour — with
  // the brand colour as the text, so each badge reads as the partner
  // without needing their actual logo file.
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

/**
 * Full trust strip for prominent placement (the pay page, a checkout
 * screen). Shows the shield + the full label + all partner badges on
 * one row (wrapping on narrow screens).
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
      <div className="flex flex-wrap gap-1.5">
        {PARTNERS.map(p => <Badge key={p.name} partner={p} />)}
      </div>
    </div>
  );
}

/**
 * Compact dark-mode version for the site footer — same brands but
 * without the shield + label, so it reads as a quiet strip rather
 * than a trust callout. The brand colours stay vivid against the
 * dark footer background.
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
      <div className="flex flex-wrap gap-1.5">
        {PARTNERS.map(p => <Badge key={p.name} partner={p} />)}
      </div>
    </div>
  );
}
