// app/vendor/[id]/page.tsx — Public vendor store page (shareable link surface)
//
// This is the conversion surface for a single vendor. Vendors paste the link
// into WhatsApp bios, Instagram, Facebook — a one-tap view of just THEIR
// store, with products and a buy path. Discovery (browse many stores, filter
// by location) stays in the mobile app so the web stays focused and the app
// retains its reason-to-download value.
//
// Backend:
//   GET /api/marketplace/vendors/:id  → { success, vendor, products }
//     where vendor includes the Phase-3 rich-profile fields
//     (quartier, address, cover_photo_url, description, working_hours, …)
//
// Checkout model (built in Item 5, separate patch):
//   • Diaspora visitor → Flutterwave hosted (international cards)
//   • Cameroon visitor → CinetPay hosted (MoMo + local cards)
//   Detection via Accept-Language on the server plus a client fallback.

'use client';

import {acceptPolicy,policyVersion} from '@/lib/acceptPolicy';
import { API_BASE as ekieOrigin } from '@/lib/api-origin';
import { useEffect, useMemo, useState } from 'react';
import { useParams } from 'next/navigation';
import Link from 'next/link';
import {
  ArrowLeft, MapPin, Share2, Smartphone, ShoppingBag, Store, Clock, Check,
} from 'lucide-react';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { PaymentPartnersStrip } from '@/components/PaymentPartners';
import { useLang } from '@/lib/LanguageProvider';

interface Vendor {
  id: string;
  business_name: string;
  categories?: string[];
  city?: string;
  quartier?: string;
  address?: string;
  landmark?: string;
  latitude?: number;
  longitude?: number;
  cover_photo_url?: string;
  business_photo_url?: string;
  description?: string;
  working_hours?: Record<string, { isOpen: boolean; open: string; close: string }>;
  store_live?: boolean;
}

interface Product {
  id: string;
  name: string;
  description?: string;
  price: number;
  sizes?: string[];
  colors?: string[];
  photos?: string[];
  image_url?: string;
  image_url_2?: string;
  image_url_3?: string;
  stock?: number;
  ready_now?: boolean;
}

// Device-region guess, used to route checkout provider (v1 always CinetPay,
// but the backend records the region so a future Flutterwave split can read
// it without a frontend change). Null when the device can't say.
function detectRegion(): string | null {
  try {
    const loc = (Intl as any)?.DateTimeFormat?.().resolvedOptions?.().locale as string | undefined;
    if (loc && loc.includes('-')) {
      const reg = loc.split('-').pop() || '';
      if (/^[A-Za-z]{2}$/.test(reg)) return reg.toUpperCase();
    }
  } catch {}
  try {
    if (typeof navigator !== 'undefined' && navigator.language && navigator.language.includes('-')) {
      const reg = navigator.language.split('-').pop() || '';
      if (/^[A-Za-z]{2}$/.test(reg)) return reg.toUpperCase();
    }
  } catch {}
  return null;
}

const API_URL = ekieOrigin;
const APP_STORE_URL = 'https://apps.apple.com/app/ekie';
const PLAY_STORE_URL = 'https://play.google.com/store/apps/details?id=com.ekie.app';

const formatXAF = (n: number) =>
  Number(n || 0).toLocaleString('en-US') + ' XAF';

// Local copy — kept inline so this page is self-contained. The global i18n
// file is for shared chrome (Nav, Footer, CookieBanner); per-page copy that
// doesn't appear anywhere else lives with the page to keep diffs tight.
const COPY = {
  en: {
    back: 'Back to Ékié',
    notFound: "Store not found",
    notFoundSub: "This store may have been removed or the link is incorrect.",
    goHome: 'Go home',
    loading: 'Loading…',
    description: 'About this shop',
    hours: 'Opening hours',
    location: 'Find us',
    products: 'Products',
    from: 'From',
    buyInApp: 'Buy in Ékié app',
    buyNow: 'Buy now',
    share: 'Share this store',
    shareFallback: 'Link copied to clipboard',
    noProducts: 'No products yet — check back soon.',
    categoriesLabel: 'Categories',
    openToday: 'Open today',
    closedToday: 'Closed today',
    // Buy modal
    checkout: 'Checkout',
    checkoutTitle: 'Your details',
    checkoutSub: "We'll send the receipt here and let the vendor know you're coming.",
    buyerName: 'Full name',
    buyerPhone: 'Phone (with country code)',
    buyerEmail: 'Email for your pickup code',
    quantityLabel: 'Quantity',
    qtyMinus: 'Decrease quantity',
    qtyPlus: 'Increase quantity',
    totalLabel: 'Total',
    payNow: 'Pay now',
    payingNow: 'Opening secure checkout…',
    payError: "Couldn't start checkout. Please try again.",
    cancelBtn: 'Cancel',
    paySecure: 'Secure checkout via CinetPay. Your card and MoMo details never touch our servers.',
    getAppHeadline: 'Want to see more shops?',
    getAppSub: 'Browse hundreds of Cameroonian vendors in the Ékié app. Filter by city or quartier, get order updates, and chat with sellers.',
    appStore: 'Download on App Store',
    playStore: 'Get on Google Play',
    secured: 'Secured payments via MTN MoMo, Orange Money, Flutterwave & CinetPay',
    closed: 'Closed',
  },
  fr: {
    back: 'Retour à Ékié',
    notFound: 'Boutique introuvable',
    notFoundSub: "Cette boutique a peut-être été supprimée ou le lien est incorrect.",
    goHome: 'Accueil',
    loading: 'Chargement…',
    description: 'À propos de cette boutique',
    hours: "Heures d'ouverture",
    location: 'Nous trouver',
    products: 'Produits',
    from: 'À partir de',
    buyInApp: "Acheter dans l'app Ékié",
    buyNow: 'Acheter maintenant',
    share: 'Partager cette boutique',
    shareFallback: 'Lien copié dans le presse-papiers',
    noProducts: 'Aucun produit pour le moment — revenez bientôt.',
    categoriesLabel: 'Catégories',
    openToday: "Ouvert aujourd'hui",
    closedToday: "Fermé aujourd'hui",
    // Buy modal
    checkout: 'Paiement',
    checkoutTitle: 'Vos coordonnées',
    checkoutSub: "Nous enverrons le reçu ici et préviendrons le vendeur.",
    buyerName: 'Nom complet',
    buyerPhone: 'Téléphone (avec code pays)',
    buyerEmail: 'E-mail pour le code de retrait',
    quantityLabel: 'Quantité',
    qtyMinus: 'Diminuer la quantité',
    qtyPlus: 'Augmenter la quantité',
    totalLabel: 'Total',
    payNow: 'Payer maintenant',
    payingNow: 'Ouverture du paiement sécurisé…',
    payError: "Impossible de démarrer le paiement. Réessayez.",
    cancelBtn: 'Annuler',
    paySecure: "Paiement sécurisé via CinetPay. Vos données carte et MoMo ne transitent jamais par nos serveurs.",
    getAppHeadline: "Voir plus de boutiques ?",
    getAppSub: "Parcourez des centaines de vendeurs camerounais dans l'app Ékié. Filtrez par ville ou quartier, recevez vos mises à jour de commande et discutez avec les vendeurs.",
    appStore: "Télécharger sur l'App Store",
    playStore: 'Disponible sur Google Play',
    secured: 'Paiements sécurisés via MTN MoMo, Orange Money, Flutterwave et CinetPay',
    closed: 'Fermé',
  },
} as const;

const DAYS_EN = ['monday','tuesday','wednesday','thursday','friday','saturday','sunday'];
const DAY_LABELS: Record<string, { en: string; fr: string }> = {
  monday:    { en: 'Mon',  fr: 'Lun' },
  tuesday:   { en: 'Tue',  fr: 'Mar' },
  wednesday: { en: 'Wed',  fr: 'Mer' },
  thursday:  { en: 'Thu',  fr: 'Jeu' },
  friday:    { en: 'Fri',  fr: 'Ven' },
  saturday:  { en: 'Sat',  fr: 'Sam' },
  sunday:    { en: 'Sun',  fr: 'Dim' },
};

function todayKey(): string {
  // JS Sunday=0, Monday=1 … Saturday=6; our schema uses monday..sunday
  const d = new Date().getDay();
  return d === 0 ? 'sunday' : DAYS_EN[d - 1];
}

export default function VendorStorePage() {
  const params = useParams();
  const { lang } = useLang();
  const t = COPY[lang === 'fr' ? 'fr' : 'en'];
  const path = Array.isArray(params.id) ? params.id[0] : (params.id as string);
  const id = path.match(/[\da-f]{8}-(?:[\da-f]{4}-){3}[\da-f]{12}$/i)?.[0] ?? path;

  const [vendor, setVendor] = useState<Vendor | null>(null);
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [sharedToast, setSharedToast] = useState(false);

  // Buy flow state — a single product is selected for checkout at a time.
  // Cart-of-many is a Phase 2 addition; v1 is "tap a product, buy that one".
  const [buyProduct, setBuyProduct] = useState<Product | null>(null);
  const [buyQty, setBuyQty] = useState(1);
  const [buyerName, setBuyerName] = useState('');
  const [buyerPhone, setBuyerPhone] = useState('');
  const [buyerEmail, setBuyerEmail] = useState('');
  const [paying, setPaying] = useState(false);
  const [payError, setPayError] = useState('');

  const [selectedSize, selectSize] = useState('');
  const [selectedColor, selectColor] = useState('');
  const [region, setRegion] = useState('CM');
  const [price, setPrice] = useState<{key:string; vendor_receives:number; customer_total:number} | null>();
  const key = JSON.stringify({ vendorId: id, productId: buyProduct?.id, quantity: buyQty, buyerRegion: region, quoteOnly: true });
  const quote = price?.key === key ? price : null;
  useEffect(() => {
    if (!buyProduct) return;
    let active = true;
    setPrice(undefined);
    fetch(API_URL + '/api/marketplace/initiate-web', {
      method: 'POST', headers: { 'Content-Type': 'application/json' }, body: key,
    }).then(res => res.json()).then(data => {
      if (active) setPrice(data.quote ? {...data.quote, key} : null);
    }).catch(() => { if (active) setPrice(null); });
    return () => { active = false; };
  }, [buyProduct, key]);

  const openBuy = (p: Product) => {
    selectSize('');
    selectColor('');
    setRegion(detectRegion() || 'CM');
    setBuyProduct(p);
    setBuyQty(1);
    setPayError('');
  };
  const closeBuy = () => {
    if (paying) return;
    setBuyProduct(null);
    setPayError('');
  };

  const startCheckout = async () => {
    if (!buyProduct || !vendor) return;
    if (buyerName.trim().length < 2) { setPayError(t.payError); return; }
    if (buyerPhone.trim().length < 6) { setPayError(t.payError); return; }
    if (!quote) return;
    if ((buyProduct.sizes?.some(Boolean) && !selectedSize) || (buyProduct.colors?.some(Boolean) && !selectedColor)) {
      setPayError(lang === 'fr' ? 'Sélectionnez les options du produit.' : 'Choose your product options.');
      return;
    }
    if(!(await acceptPolicy(lang==='fr')))return;
    setPaying(true);
    setPayError('');
    try {
      const res = await fetch(`${API_URL}/api/marketplace/initiate-web`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
        policyVersion,
          vendorId: vendor.id,
          productId: buyProduct.id,
          quantity: buyQty,
          buyerName: buyerName.trim(),
          buyerPhone: buyerPhone.trim(),
          buyerEmail: buyerEmail.trim() || undefined,
          lang,
          buyerRegion: region, selectedSize, selectedColor, expectedTotal: quote.customer_total,
        }),
      });
      const data = await res.json();
      if (data.success && data.paymentUrl) {
        // Redirect the browser to CinetPay's hosted page. The customer picks
        // MoMo vs card there, pays, and lands back on /api/payments/return
        // which routes to our success/failed page.
        window.location.href = data.paymentUrl;
        return;
      }
      setPayError(data.message || t.payError);
    } catch {
      setPayError(t.payError);
    } finally {
      setPaying(false);
    }
  };

  useEffect(() => {
    if (!id) return;
    fetch(`${API_URL}/api/marketplace/vendors/${id}`)
      .then(r => r.json())
      .then(data => {
        if (data.success && data.vendor) {
          setVendor(data.vendor);
          document.title = data.vendor.business_name + ' — Ékié';
          setProducts(Array.isArray(data.products) ? data.products : []);
        } else {
          setError(true);
        }
      })
      .catch(() => setError(true))
      .finally(() => setLoading(false));
  }, [id]);

  const location = useMemo(() => {
    if (!vendor) return '';
    return [vendor.quartier, vendor.city].filter(Boolean).join(', ');
  }, [vendor]);

  const minPrice = useMemo(() => {
    if (!products.length) return 0;
    return Math.min(...products.map(p => Number(p.price) || 0));
  }, [products]);

  const todayHours = useMemo(() => {
    if (!vendor?.working_hours) return null;
    const h = vendor.working_hours[todayKey()];
    if (!h) return null;
    return h;
  }, [vendor]);

  const share = async () => {
    const url = typeof window !== 'undefined' ? window.location.href : '';
    const title = vendor ? `${vendor.business_name} — Ékié` : 'Ékié';
    if (typeof navigator !== 'undefined' && (navigator as any).share) {
      try {
        await (navigator as any).share({ title, url });
        return;
      } catch { /* user dismissed native share sheet — fall through to clipboard */ }
    }
    if (typeof navigator !== 'undefined' && navigator.clipboard) {
      try {
        await navigator.clipboard.writeText(url);
        setSharedToast(true);
        setTimeout(() => setSharedToast(false), 2200);
      } catch { /* clipboard blocked — no further fallback */ }
    }
  };

  if (loading) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center bg-cream pt-20">
          <div className="text-muted">{t.loading}</div>
        </div>
      </>
    );
  }

  if (error || !vendor) {
    return (
      <>
        <Nav />
        <div className="min-h-screen flex items-center justify-center bg-cream pt-20 px-6">
          <div className="text-center max-w-md">
            <Store className="w-14 h-14 text-muted mx-auto mb-4" />
            <h1 className="font-display text-2xl font-bold text-green mb-2">{t.notFound}</h1>
            <p className="text-muted text-sm mb-6">{t.notFoundSub}</p>
            <Link
              href="/"
              className="inline-flex items-center gap-2 bg-green text-white rounded-full px-6 py-3 text-sm font-bold"
            >
              <ArrowLeft className="w-4 h-4" /> {t.goHome}
            </Link>
          </div>
        </div>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />

      {/* HERO — cover photo OR gradient fallback */}
      <section className="relative">
        {vendor.cover_photo_url ? (
          <div className="h-56 md:h-72 lg:h-80 w-full relative overflow-hidden bg-green">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={vendor.cover_photo_url}
              alt={vendor.business_name}
              className="absolute inset-0 w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-black/10 to-transparent" />
          </div>
        ) : (
          <div className="ek-store-cover h-40 md:h-52 w-full bg-gradient-to-br from-green to-green-2" />
        )}

        {/* Back chip, overlaid on hero */}
        <div className="absolute top-20 md:top-24 left-6">
          <Link
            href="/"
            className="inline-flex items-center gap-2 text-white/85 hover:text-gold text-sm bg-black/30 backdrop-blur-sm rounded-full px-4 py-2 transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> {t.back}
          </Link>
        </div>
      </section>

      {/* NAME + CATEGORIES + SHARE */}
      <section className="bg-cream pt-6 pb-8 md:pt-8">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <div className="flex items-start justify-between gap-4 flex-wrap">
            <div className="flex-1 min-w-0">
              <h1 className="font-display text-3xl md:text-4xl font-bold text-green mb-2 leading-tight break-words tracking-tight">
                {vendor.business_name}
              </h1>
              {vendor.categories && vendor.categories.length > 0 && (
                <div className="flex flex-wrap gap-2 mb-3">
                  {vendor.categories.slice(0, 4).map(c => (
                    <span key={c} className="bg-gold/15 border border-gold/25 text-green rounded-full px-3 py-1 text-xs font-medium">
                      {c}
                    </span>
                  ))}
                </div>
              )}
              {location && (
                <div className="flex items-center gap-2 text-sm text-muted">
                  <MapPin className="w-4 h-4 text-gold" /> {location}
                </div>
              )}
            </div>

            <button
              onClick={share}
              className="relative inline-flex items-center gap-2 border border-green text-green rounded-full px-5 py-2.5 text-sm font-semibold hover:bg-green hover:text-white transition-colors"
            >
              <Share2 className="w-4 h-4" /> {t.share}
              {sharedToast && (
                <span className="absolute -bottom-10 left-1/2 -translate-x-1/2 bg-green text-white text-xs rounded-full px-3 py-1.5 whitespace-nowrap">
                  <Check className="inline w-3 h-3 mr-1" /> {t.shareFallback}
                </span>
              )}
            </button>
          </div>
        </div>
      </section>

      {/* ABOUT + HOURS + LOCATION (grid on desktop) */}
      <section className="bg-cream pb-10">
        <div className="max-w-4xl mx-auto px-6 lg:px-10 grid md:grid-cols-[2fr_1fr] gap-6">
          {/* About */}
          {vendor.description && (
            <div className="bg-white rounded-2xl border border-border p-5 md:p-6">
              <h2 className="font-display text-base font-bold text-green mb-3 uppercase tracking-wide">
                {t.description}
              </h2>
              <p className="text-ink text-sm leading-relaxed whitespace-pre-line">
                {vendor.description}
              </p>
            </div>
          )}

          {/* Hours */}
          {vendor.working_hours && (
            <div className="bg-white rounded-2xl border border-border p-5 md:p-6">
              <h2 className="font-display text-base font-bold text-green mb-3 uppercase tracking-wide flex items-center gap-2">
                <Clock className="w-4 h-4 text-gold" /> {t.hours}
              </h2>
              {todayHours && (
                <div className={`text-xs font-semibold mb-3 ${todayHours.isOpen ? 'text-green' : 'text-muted'}`}>
                  {todayHours.isOpen
                    ? `${t.openToday} · ${todayHours.open}–${todayHours.close}`
                    : t.closedToday}
                </div>
              )}
              <div className="space-y-1.5">
                {DAYS_EN.map(d => {
                  const h = vendor.working_hours?.[d];
                  const label = DAY_LABELS[d][lang === 'fr' ? 'fr' : 'en'];
                  return (
                    <div key={d} className="flex justify-between text-xs">
                      <span className="text-muted">{label}</span>
                      <span className={h?.isOpen ? 'text-ink' : 'text-muted/60'}>
                        {h?.isOpen ? `${h.open}–${h.close}` : t.closed}
                      </span>
                    </div>
                  );
                })}
              </div>
            </div>
          )}

          {/* Location */}
          {(vendor.address || vendor.landmark) && (
            <div className="bg-white rounded-2xl border border-border p-5 md:p-6 md:col-span-2">
              <h2 className="font-display text-base font-bold text-green mb-3 uppercase tracking-wide flex items-center gap-2">
                <MapPin className="w-4 h-4 text-gold" /> {t.location}
              </h2>
              <div className="text-sm text-ink">
                {vendor.address && <div>{vendor.address}</div>}
                {vendor.landmark && <div className="text-muted text-xs mt-1">{vendor.landmark}</div>}
                {location && <div className="text-muted text-xs mt-1">{location}</div>}
              </div>
            </div>
          )}
        </div>
      </section>

      {/* PRODUCTS */}
      <section className="py-12 bg-white border-t border-border">
        <div className="max-w-4xl mx-auto px-6 lg:px-10">
          <h2 className="font-display text-2xl md:text-3xl font-bold text-green mb-2 flex items-center gap-2">
            <ShoppingBag className="w-6 h-6 text-gold" /> {t.products}
          </h2>
          {minPrice > 0 && products.length > 1 && (
            <p className="text-muted text-sm mb-6">
              {t.from} <span className="text-green font-bold">{formatXAF(minPrice)}</span>
            </p>
          )}

          {products.length === 0 ? (
            <p className="text-muted py-12 text-center">{t.noProducts}</p>
          ) : (
            <div className="ek-catalog grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 mt-6">
              {products.map(p => (
                <article
                  key={p.id}
                  className="bg-white rounded-2xl border border-border overflow-hidden flex flex-col hover:shadow-card transition-shadow"
                >
                  <div className="aspect-square bg-cream relative overflow-hidden">
                    {(p.image_url || p.photos?.[0] || p.image_url_2 || p.image_url_3) ? (
                      /* eslint-disable-next-line @next/next/no-img-element */
                      <img
                        src={p.image_url || p.photos?.[0] || p.image_url_2 || p.image_url_3}
                        alt={p.name}
                        className="absolute inset-0 w-full h-full object-cover"
                      />
                    ) : (
                      <div className="absolute inset-0 flex items-center justify-center text-gold/40">
                        <ShoppingBag className="w-10 h-10" />
                      </div>
                    )}
                  </div>
                  <div className="p-3 md:p-4 flex-1 flex flex-col">
                    <h3 className="font-semibold text-sm text-ink mb-1 line-clamp-2">{p.name}</h3>
                    <div className="mt-auto flex items-baseline justify-between pt-2">
                      <span className="text-sm font-bold text-green">{formatXAF(Number(p.price))}</span>
                    </div>
                    {/* In-browser buy — opens the modal to collect buyer
                        details, then POSTs /api/marketplace/initiate-web and
                        redirects to CinetPay's hosted checkout. Buyer's card
                        and MoMo details never touch our servers. */}
                    <button
                      disabled={!vendor.store_live || p.stock === 0}
                      onClick={() => openBuy(p)}
                      className="mt-3 inline-flex items-center justify-center gap-1.5 bg-green text-white rounded-full px-3 py-2 text-xs font-semibold hover:bg-green-2 transition-colors"
                    >
                      <ShoppingBag className="w-3 h-3" /> {!vendor.store_live ? (lang === 'fr' ? 'Boutique fermée' : 'Shop closed') : p.stock === 0 ? (lang === 'fr' ? 'Épuisé' : 'Sold out') : t.buyNow}
                    </button>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* GET THE APP — the download prompt that makes the shareable web page
          a conversion surface rather than a feature-complete store. */}
      <section className="py-16 bg-gradient-to-br from-green to-green-2 text-white">
        <div className="max-w-2xl mx-auto px-6 lg:px-10 text-center">
          <h3 className="font-display text-2xl md:text-3xl font-bold mb-3">
            {t.getAppHeadline}
          </h3>
          <p className="text-white/80 mb-8 text-sm md:text-base leading-relaxed">
            {t.getAppSub}
          </p>
          <div className="flex flex-wrap justify-center gap-3">
            <a
              href={APP_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-white text-green rounded-full px-6 py-3.5 text-sm font-bold hover:scale-[1.02] transition-transform"
            >
              {t.appStore}
            </a>
            <a
              href={PLAY_STORE_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 bg-gold text-green rounded-full px-6 py-3.5 text-sm font-bold hover:scale-[1.02] transition-transform"
            >
              {t.playStore}
            </a>
          </div>
          <p className="text-white/50 text-xs mt-6">{t.secured}</p>

          {/* Trust strip right above the footer — any buyer who scrolls to
              here is weighing whether to trust the checkout, so the licensed-
              partner callout is most useful at this spot. */}
          <div className="mt-8 max-w-2xl mx-auto">
            <PaymentPartnersStrip />
          </div>
        </div>
      </section>

      <Footer />

      {/* ─── CHECKOUT MODAL ──────────────────────────────────────
          Rendered conditionally, in-flow (not position:fixed so it
          plays nicely inside embeds). Backdrop is a full-viewport dark
          overlay; the panel is centered and vertically scrolls when
          the form overflows on a short mobile screen. */}
      {buyProduct && (
        <div
          role="dialog"
          aria-modal="true"
          aria-labelledby="checkout-title"
          className="fixed inset-0 z-50 bg-black/55 backdrop-blur-sm flex items-end sm:items-center justify-center p-4 overflow-y-auto"
          onClick={(e) => {
            if (e.target === e.currentTarget) closeBuy();
          }}
        >
          <div className="bg-white rounded-3xl max-w-md w-full max-h-[90dvh] overflow-y-auto p-6 md:p-7 shadow-2xl animate-in fade-in zoom-in-95">
            <div className="flex items-start justify-between gap-4 mb-1">
              <div>
                <p className="text-xs font-bold text-gold uppercase tracking-wider">{t.checkout}</p>
                <h3 id="checkout-title" className="font-display text-xl font-bold text-green mt-1 leading-tight">
                  {buyProduct.name}
                </h3>
                <p className="text-xs text-muted mt-1">
                  {formatXAF(Number(buyProduct.price))} {buyQty > 1 ? `× ${buyQty}` : ''}
                </p>
              </div>
              <button
                onClick={closeBuy}
                disabled={paying}
                className="text-muted hover:text-ink text-2xl leading-none disabled:opacity-40"
                aria-label={t.cancelBtn}
              >
                ×
              </button>
            </div>

            <p className="text-sm text-muted mt-3 mb-5">{t.checkoutSub}</p>

            {/* Quantity stepper */}
            <div className="flex items-center justify-between mb-4 bg-cream rounded-2xl px-4 py-3">
              <span className="text-sm font-semibold text-ink">{t.quantityLabel}</span>
              <div className="flex items-center gap-3">
                <button
                  type="button"
                  onClick={() => setBuyQty(q => Math.max(1, q - 1))}
                  disabled={paying || buyQty <= 1}
                  aria-label={t.qtyMinus}
                  className="w-8 h-8 rounded-full border border-border text-green font-bold hover:bg-green hover:text-white transition-colors disabled:opacity-30"
                >
                  −
                </button>
                <span className="w-8 text-center font-bold text-ink">{buyQty}</span>
                <button
                  type="button"
                  onClick={() => setBuyQty(q => Math.min(99, buyProduct.stock ?? 99, q + 1))}
                  disabled={paying}
                  aria-label={t.qtyPlus}
                  className="w-8 h-8 rounded-full border border-border text-green font-bold hover:bg-green hover:text-white transition-colors disabled:opacity-30"
                >
                  +
                </button>
              </div>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">{t.buyerName}</label>
                <input
                  type="text"
                  value={buyerName}
                  onChange={e => setBuyerName(e.target.value)}
                  disabled={paying}
                  className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:outline-none focus:border-green"
                  placeholder=" "
                  autoComplete="name"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">{t.buyerPhone}</label>
                <input
                  type="tel"
                  value={buyerPhone}
                  onChange={e => setBuyerPhone(e.target.value)}
                  disabled={paying}
                  className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:outline-none focus:border-green"
                  placeholder="+237 6XX XXX XXX"
                  autoComplete="tel"
                />
              </div>
              <div>
                <label className="block text-xs font-semibold text-ink mb-1.5">{t.buyerEmail}</label>
                <input
                  type="email"
                  value={buyerEmail}
                  onChange={e => setBuyerEmail(e.target.value)}
                  disabled={paying}
                  className="w-full px-4 py-3 rounded-xl border border-border text-sm focus:outline-none focus:border-green"
                  placeholder="you@example.com"
                  autoComplete="email"
                />
              </div>
            </div>

            {[
              { label: lang === 'fr' ? 'Taille' : 'Size', options: buyProduct.sizes, choice: selectedSize, select: selectSize },
              { label: lang === 'fr' ? 'Couleur' : 'Colour', options: buyProduct.colors, choice: selectedColor, select: selectColor },
            ].map(({label,options,choice,select}) => options?.some(Boolean) && <fieldset key={label} className="mt-4" disabled={paying}>
              <legend className="font-semibold text-sm mb-2">{label}</legend>
              {options.filter(Boolean).map(o => <button key={o} type="button" aria-pressed={o === choice} className={'border rounded-full px-4 py-2 mr-2 mb-2 ' + (o === choice ? 'bg-green text-white' : '')} onClick={() => select(o)}>{o}</button>)}
            </fieldset>)}
            <label className="block text-sm mt-4">{lang === 'fr' ? 'Lieu de paiement' : 'Paying from'}
              <select disabled={paying} className="block border p-2 rounded-xl mt-1 w-full" value={region === 'CM' ? 'CM' : 'INTL'} onChange={e => setRegion(e.target.value === 'CM' ? 'CM' : 'INTL')}>
                <option value="CM">{lang === 'fr' ? 'Cameroun' : 'Cameroon'}</option>
                <option value="INTL">{lang === 'fr' ? 'Hors Cameroun' : 'Outside Cameroon'}</option>
              </select>
            </label>
            {quote && <div className="mt-3 text-sm">
              <p>{lang === 'fr' ? 'Le vendeur reçoit' : 'Vendor receives'} · {formatXAF(quote.vendor_receives)}</p>
              <p>{lang === 'fr' ? 'Frais de traitement' : 'Processing fees'} · {formatXAF(quote.customer_total - quote.vendor_receives)}</p>
              {region !== 'CM' && <p>{lang === 'fr' ? 'Estimation. Vérifiez le montant final sur Flutterwave.' : 'Estimate. Check the final amount on Flutterwave.'}</p>}
            </div>}
            {/* Total */}
            <div className="flex justify-between items-baseline mt-5 pt-4 border-t border-border">
              <span className="text-sm font-semibold text-muted">{t.totalLabel}</span>
              <span className="text-2xl font-black text-green">
                {quote ? formatXAF(quote.customer_total) : price === null ? '—' : '…'}
              </span>
            </div>

              {price === null && !payError && (
                <p role="alert" className="mt-3 rounded-xl bg-red-50 px-4 py-3 text-sm text-red-800">
                  {lang === 'fr' ? 'Total indisponible. Fermez la fenêtre et réessayez.' : 'We couldn’t load the total. Close checkout and try again.'}
                </p>
              )}
              {payError && (
              <div className="mt-3 text-xs text-red-600 bg-red-50 border border-red-200 rounded-lg px-3 py-2">
                {payError}
              </div>
            )}

            <button
              onClick={startCheckout}
              disabled={paying || !quote}
              className="w-full mt-5 bg-green text-white rounded-full py-3.5 text-sm font-bold hover:bg-green-2 disabled:opacity-60 transition-colors flex items-center justify-center gap-2"
            >
              {paying ? t.payingNow : t.payNow}
            </button>

            <p className="text-[11px] text-muted mt-3 text-center leading-relaxed">
              {region === 'CM' ? t.paySecure : 'Flutterwave · XAF'}
            </p>
          </div>
        </div>
      )}
    </>
  );
}
