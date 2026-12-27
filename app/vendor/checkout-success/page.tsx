// app/vendor/checkout-success/page.tsx
//
// Landing page after a successful vendor-store checkout. Both CinetPay
// (CM buyers) and Flutterwave (diaspora buyers) redirect here via the
// backend's /api/payments/return and /api/payments/flutterwave-v3-return
// handlers after verifying the payment.
//
// Query params we may receive:
//   ?ref=EKIM-xxxxxx          — our merchant_transaction_id
//   ?payment_id=<uuid>        — our internal payments.id
// Both optional; the page is designed to work even if neither is present
// (defensive — never leave a buyer on a blank screen).

'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { CheckCircle2, ArrowRight, Smartphone } from 'lucide-react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { PaymentPartnersStrip } from '@/components/PaymentPartners';
import { useLang } from '@/lib/LanguageProvider';

const APP_STORE_URL = 'https://apps.apple.com/app/ekie';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ekie.app';

const COPY = {
  en: {
    title: 'Payment received',
    sub: 'Your order is confirmed. The vendor has been notified and will prepare it for you.',
    refLabel: 'Reference',
    nextTitle: "What's next",
    next1: "You'll get an email confirmation shortly (if you provided one).",
    next2: 'The vendor will contact you to arrange delivery or pickup.',
    getAppHead: 'Track your order in the Ékié app',
    getAppSub: 'Get order updates, chat with the vendor, and browse hundreds more Cameroonian shops.',
    appStore: 'Download on App Store',
    playStore: 'Get on Google Play',
    browseMore: 'Browse more shops in the app',
  },
  fr: {
    title: 'Paiement reçu',
    sub: 'Votre commande est confirmée. Le vendeur a été notifié et va la préparer.',
    refLabel: 'Référence',
    nextTitle: 'Et maintenant',
    next1: "Vous recevrez un email de confirmation sous peu (si vous en avez fourni un).",
    next2: 'Le vendeur vous contactera pour la livraison ou le retrait.',
    getAppHead: "Suivez votre commande dans l'app Ékié",
    getAppSub: "Recevez les mises à jour, discutez avec le vendeur et parcourez des centaines d'autres boutiques camerounaises.",
    appStore: "Télécharger sur l'App Store",
    playStore: 'Disponible sur Google Play',
    browseMore: "Parcourir plus de boutiques dans l'app",
  },
} as const;

function CheckoutSuccessInner() {
  const { lang } = useLang();
  const t = COPY[lang === 'fr' ? 'fr' : 'en'];
  const params = useSearchParams();
  const ref = params.get('ref') || params.get('payment_id') || '';

  return (
    <>
      <Nav />
      <section className="min-h-[calc(100vh-80px)] pt-24 pb-16 bg-cream">
        <div className="max-w-xl mx-auto px-6">
          <div className="bg-white rounded-3xl border border-border p-8 md:p-10 text-center">
            <div className="w-16 h-16 mx-auto rounded-full bg-green/10 flex items-center justify-center mb-5">
              <CheckCircle2 className="w-9 h-9 text-green" strokeWidth={1.8} />
            </div>
            <h1 className="font-display text-3xl md:text-4xl font-bold text-green mb-3">
              {t.title}
            </h1>
            <p className="text-muted mb-6 leading-relaxed">{t.sub}</p>

            {ref && (
              <div className="inline-block bg-cream border border-border rounded-full px-4 py-2 mb-6">
                <span className="text-xs text-muted uppercase tracking-wider">{t.refLabel}</span>
                <span className="ml-2 text-sm font-semibold text-ink font-mono">{ref}</span>
              </div>
            )}

            <div className="text-left bg-cream rounded-2xl p-5 mb-6">
              <h2 className="text-sm font-bold text-green uppercase tracking-wider mb-3">
                {t.nextTitle}
              </h2>
              <ul className="space-y-2 text-sm text-ink">
                <li className="flex gap-2">
                  <ArrowRight className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span>{t.next1}</span>
                </li>
                <li className="flex gap-2">
                  <ArrowRight className="w-4 h-4 text-gold flex-shrink-0 mt-0.5" />
                  <span>{t.next2}</span>
                </li>
              </ul>
            </div>
          </div>

          {/* App download prompt — same funnel as the vendor store page */}
          <div className="mt-6 bg-gradient-to-br from-green to-green-2 text-white rounded-3xl p-7 text-center">
            <Smartphone className="w-9 h-9 mx-auto text-gold mb-3" strokeWidth={1.8} />
            <h2 className="font-display text-xl font-bold mb-2">{t.getAppHead}</h2>
            <p className="text-white/80 text-sm mb-5 leading-relaxed">{t.getAppSub}</p>
            <div className="flex flex-wrap justify-center gap-2">
              <a
                href={APP_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-white text-green rounded-full px-5 py-2.5 text-xs font-bold hover:scale-[1.02] transition-transform"
              >
                {t.appStore}
              </a>
              <a
                href={PLAY_STORE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 bg-gold text-green rounded-full px-5 py-2.5 text-xs font-bold hover:scale-[1.02] transition-transform"
              >
                {t.playStore}
              </a>
            </div>
          </div>

          <div className="text-center mt-6">
            <Link href="/" className="text-sm text-green hover:text-gold underline">
              {t.browseMore}
            </Link>
          </div>

          {/* Trust strip — reassure the buyer their money went through the
              same licensed rails they saw at checkout. */}
          <div className="mt-8">
            <PaymentPartnersStrip />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default function CheckoutSuccessPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <CheckoutSuccessInner />
    </Suspense>
  );
}
