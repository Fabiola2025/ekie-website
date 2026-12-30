'use client';
import {useLang} from '@/lib/LanguageProvider';

export default function ReturnLink(){
  const {lang}=useLang();
  return <a href="/" className="inline-flex items-center gap-2 mb-6 rounded-full border border-green/20 px-4 py-2 text-sm font-semibold text-green hover:bg-white"
    onClick={e=>{
      if(e.metaKey||e.ctrlKey||e.shiftKey||e.altKey)return;
      if(history.length>1 && document.referrer.startsWith(location.origin+'/')){
        e.preventDefault();history.back();
      }
    }}>
    <span aria-hidden="true">←</span> {lang==='fr'?'Retour':'Back'}
  </a>;
}
