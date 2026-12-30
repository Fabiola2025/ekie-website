'use client';
import {policy} from '@/lib/refundTerms';
import ReturnLink from '@/components/ReturnLink';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLang } from '@/lib/LanguageProvider';

export default function RefundPolicyPage() {
  const { lang, t } = useLang();

  return (
    <>
      <Nav />
      <article className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <ReturnLink/>
          <h1 className="font-display text-4xl md:text-5xl font-black text-green mb-2">{t.legal.refund.title}</h1>
          <p className="text-sm text-muted mb-10">EK-R2</p>
          <div className="prose-content text-ink/85 leading-relaxed space-y-4
            [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-green [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3
            [&_p]:text-[15px] [&_p]:leading-relaxed
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ul]:text-[15px]
            [&_li]:leading-relaxed
            [&_strong]:font-semibold [&_strong]:text-ink
            [&_table]:w-full [&_table]:text-sm [&_table]:my-5 [&_table]:border-collapse
            [&_th]:text-left [&_th]:font-semibold [&_th]:text-green [&_th]:border-b [&_th]:border-ink/15 [&_th]:py-2 [&_th]:pr-3 [&_th]:align-top
            [&_td]:border-b [&_td]:border-ink/10 [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top">
            {policy[lang==='fr'?'fr':'en'].map(([title,body])=><section key={title}><h2>{title}</h2><p>{body}</p></section>)}
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
