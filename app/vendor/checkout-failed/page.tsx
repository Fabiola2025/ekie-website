// app/vendor/checkout-failed/page.tsx
//
// Landing page when a vendor-store checkout fails or is cancelled. Both
// CinetPay (CM buyers) and Flutterwave (diaspora buyers) redirect here
// via the backend when their respective hosted checkout returns a non-
// success status, or the customer closes the Flutterwave tab mid-payment.

'use client';

import { Suspense } from 'react';
import { useSearchParams } from 'next/navigation';
import Link from 'next/link';
import { XCircle, ArrowLeft } from 'lucide-react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { PaymentPartnersStrip } from '@/components/PaymentPartners';
import { useLang } from '@/lib/LanguageProvider';

const COPY = {
  en: {
    title: "Payment didn't go through",
    sub: "Don't worry — nothing was charged. You can try again, or come back later.",
    refLabel: 'Reference',
    reasons: 'Common reasons',
    reason1: 'The payment was cancelled on the payment page.',
    reason2: "There wasn't enough balance on your card or MoMo account.",
    reason3: 'The bank declined the transaction — try a different card.',
    reason4: "The connection dropped before Flutterwave / CinetPay confirmed.",
    tryAgain: 'Browse shops again',
    needHelp: 'Need help? Email ',
    helpEmail: 'support@myekie.com',
  },
  fr: {
    title: "Le paiement n'a pas abouti",
    sub: "Pas d'inquiétude — rien n'a été débité. Vous pouvez réessayer plus tard.",
    refLabel: 'Référence',
    reasons: 'Raisons courantes',
    reason1: 'Le paiement a été annulé sur la page de paiement.',
    reason2: 'Solde insuffisant sur votre carte ou votre compte MoMo.',
    reason3: 'La banque a refusé la transaction — essayez une autre carte.',
    reason4: "La connexion a été interrompue avant la confirmation de Flutterwave / CinetPay.",
    tryAgain: 'Parcourir les boutiques',
    needHelp: "Besoin d'aide ? Envoyez un email à ",
    helpEmail: 'support@myekie.com',
  },
} as const;

function CheckoutFailedInner() {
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
            <div className="w-16 h-16 mx-auto rounded-full bg-red-50 flex items-center justify-center mb-5">
              <XCircle className="w-9 h-9 text-red-600" strokeWidth={1.8} />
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
                {t.reasons}
              </h2>
              <ul className="space-y-2 text-sm text-ink list-disc list-inside">
                <li>{t.reason1}</li>
                <li>{t.reason2}</li>
                <li>{t.reason3}</li>
                <li>{t.reason4}</li>
              </ul>
            </div>

            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-green text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-green-2 transition-colors"
            >
              <ArrowLeft className="w-4 h-4" /> {t.tryAgain}
            </Link>

            <p className="text-xs text-muted mt-6">
              {t.needHelp}
              <a href={`mailto:${t.helpEmail}`} className="text-green underline">
                {t.helpEmail}
              </a>
            </p>
          </div>

          {/* Trust strip — on the failed page too, so the buyer sees the
              reassurance of real licensed partners before they retry. */}
          <div className="mt-8 max-w-2xl mx-auto">
            <PaymentPartnersStrip />
          </div>
        </div>
      </section>
      <Footer />
    </>
  );
}

export default function CheckoutFailedPage() {
  return (
    <Suspense fallback={<div className="min-h-screen bg-cream" />}>
      <CheckoutFailedInner />
    </Suspense>
  );
}
