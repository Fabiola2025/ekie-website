'use client';
import { useEffect, useRef, useState } from 'react';
import { ShoppingBag, X, Expand } from 'lucide-react';
import { useCountry } from '@/lib/useCountry';
import { getRate, type FxRate, type DisplayCurrency, SUPPORTED_DISPLAY_CURRENCIES } from '@/lib/fx';
import { acceptPolicy, policyVersion } from '@/lib/acceptPolicy';
import { API_BASE } from '@/lib/api-origin';
import type { Product } from './page';

type Line = {productId:string; quantity:number; selectedSize:string; selectedColor:string};
type Quote = {customer_total:number; vendor_receives:number; key:string};
const endpoint=API_BASE+'/api/marketplace/initiate-web';
const green='rounded-full bg-green text-white font-semibold px-4 py-3 disabled:opacity-50';
const outline='rounded-full border border-green text-green font-semibold px-4 py-3 disabled:opacity-50';
const field='mt-1 p-3 rounded-xl w-full border border-border bg-white';
const same=(a:Line,b:Line)=>a.productId===b.productId&&a.selectedSize===b.selectedSize&&a.selectedColor===b.selectedColor;
function colourPhotos(p:Product,colour?:string){
 const variants=p.color_images;
 if(!variants)return [];
 const sets=Array.isArray(variants)?variants:Object.entries(variants).map(([color,urls])=>({color,images:[urls].flat()}));
 return [...new Set(sets.filter(v=>!colour||v?.color?.trim().toLowerCase()===colour.trim().toLowerCase())
   .flatMap(v=>v?.images||[]).filter(url=>typeof url==='string'&&url.trim()))];
}
const images=(p:Product)=>Array.from(new Set([p.image_url,p.image_url_2,p.image_url_3,...(p.photos||[]),...colourPhotos(p)].filter((v):v is string=>typeof v==='string'&&!!v)));
const limit=(p:Product)=>Math.min(99,p.stock??99);
function ProductPhotos({product,colour,zoom,scale,fr}:{product:Product;colour:string;zoom:number;scale:(n:number)=>void;fr:boolean}){
 const matched=colour?colourPhotos(product,colour):[];
 const general=[product.image_url,product.image_url_2,product.image_url_3,...(product.photos||[])].filter((v):v is string=>!!v);
 const photos=matched.length?matched:colour?[...new Set(general)]:images(product);
 const [index,setIndex]=useState(0);
 const [offset,move]=useState({x:0,y:0});
 const start=useRef({x:0,y:0,left:0,top:0});
 const drag=useRef(false);
 const image=useRef<HTMLImageElement>(null);
 const t=(en:string,f:string)=>fr?f:en;
 function change(i:number){
   setIndex(Math.max(0,Math.min(i,photos.length-1)));scale(1);move({x:0,y:0});
 }
 const btn='rounded-full border border-green/20 w-10 h-10 text-xl disabled:opacity-30 bg-white';
 const fallback=colour&&!matched.length?<p role="status" className="text-sm bg-cream p-3 rounded-xl">{colour} · {t('No matching photo yet. Check the colour with the seller.','Photo indisponible pour ce coloris. Vérifiez auprès du vendeur.')}</p>:null;
 if(!photos.length)return fallback;
 return <div className="space-y-3">
 <button type="button" aria-label={zoom>1?t('Reset zoom','Réinitialiser'):t('Zoom photo','Agrandir la photo')}
 className="block relative w-full overflow-hidden rounded-xl bg-cream select-none"
 style={{touchAction:zoom>1?'none':'pan-y pinch-zoom',cursor:zoom>1?'move':'zoom-in'}}
 onKeyDown={e=>{if(e.key==='ArrowRight')change(index+1);if(e.key==='ArrowLeft')change(index-1)}}
 onPointerDown={e=>{
  if(!e.isPrimary)return;
  drag.current=false;start.current={x:e.clientX,y:e.clientY,left:offset.x,top:offset.y};
  e.currentTarget.setPointerCapture(e.pointerId);
 }}
 onPointerMove={e=>{
  if(!e.isPrimary||!e.currentTarget.hasPointerCapture(e.pointerId))return;
  const dx=e.clientX-start.current.x,dy=e.clientY-start.current.y;
  if(Math.hypot(dx,dy)>7)drag.current=true;
  if(zoom<=1)return;
  const w=e.currentTarget.clientWidth,h=e.currentTarget.clientHeight;
  const ratio=(image.current?.naturalWidth||w)/(image.current?.naturalHeight||h);
  const mx=Math.max(0,(Math.min(w,h*ratio)*zoom-w)/2),my=Math.max(0,(Math.min(h,w/ratio)*zoom-h)/2);
  move({x:Math.max(-mx,Math.min(mx,start.current.left+dx)),y:Math.max(-my,Math.min(my,start.current.top+dy))});
 }}
 onPointerUp={e=>{
   if(!e.isPrimary)return;
   const dx=e.clientX-start.current.x,dy=e.clientY-start.current.y;
   if(Math.abs(dx)>32&&Math.abs(dx)>Math.abs(dy)&&zoom===1){drag.current=true;change(index+(dx<0?1:-1))}
 }}
 onClick={e=>{if(drag.current&&e.detail)return;move({x:0,y:0});scale(zoom===1?2:1)}}>
 <img ref={image} draggable={false} src={photos[index]} alt={product.name} className="w-full h-[42dvh] object-contain pointer-events-none" style={{transform:'translate('+offset.x+'px,'+offset.y+'px) scale('+zoom+')'}}/>
 </button>
 <div className="flex items-center justify-between gap-2">
 <button className={btn} aria-label={t('Previous photo','Photo précédente')} disabled={!index} onClick={()=>change(index-1)}>‹</button>
 <span aria-live="polite">{index+1} / {photos.length}</span>
 <button className={btn} aria-label={t('Next photo','Photo suivante')} disabled={index===photos.length-1} onClick={()=>change(index+1)}>›</button>
 <button className={btn} aria-label={t('Zoom out','Réduire')} disabled={zoom<=1} onClick={()=>{move({x:0,y:0});scale(zoom-1)}}>−</button>
 <span>{zoom}×</span>
 <button className={btn} aria-label={t('Zoom in','Agrandir')} disabled={zoom>=4} onClick={()=>scale(zoom+1)}>+</button>
 </div>
 {photos.length>1&&<div className="flex gap-2 overflow-auto">{photos.map((src,i)=><button key={src} onClick={()=>change(i)} aria-pressed={index===i} className={'shrink-0 rounded-lg border-2 '+(index===i?'border-green':'border-transparent')}><img src={src} alt={'Photo '+(i+1)} className="h-16 w-16 object-contain"/></button>)}</div>}
 {fallback}
 {matched.length>0&&<p className="text-sm" role="status">{colour}</p>}
 </div>
}
export default function Shop({products,id,fr,open}:{products:Product[];id:string;fr:boolean;open:boolean}){
 const t=(en:string,f:string)=>fr?f:en;
 const {country,setCountry,supportedCountries,loading}=useCountry();
 const [rate,fx]=useState<FxRate>();
 useEffect(()=>{
   let live=true;fx(undefined);
   const code=country.currency as DisplayCurrency;
   if(SUPPORTED_DISPLAY_CURRENCIES.includes(code))getRate(code).then(r=>{if(live)fx(r)}).catch(()=>{});
   return ()=>{live=false};
 },[country.currency]);
 function money(v:number){
   const local=rate?.toCurrency===country.currency?new Intl.NumberFormat(fr?'fr-FR':'en-US',{style:'currency',currency:country.currency,currencyDisplay:'code'}).format(v*rate.rate):'';
   return <span className="block">{Number(v).toLocaleString(fr?'fr-FR':'en-US')} XAF{local&&<small className="block font-normal text-muted">≈ {local}</small>}</span>;
 }
 const storage='ekie-bag-'+id;
 const [cart,save]=useState<Line[]>([]);
 function store(next:Line[]){save(next);try{sessionStorage.setItem(storage,JSON.stringify(next))}catch{}}
 useEffect(()=>{
   try{
    const lines=JSON.parse(sessionStorage.getItem(storage)||'[]');
    if(Array.isArray(lines))save(lines.filter(l=>l&&products.some(p=>p.id===l.productId)&&Number.isInteger(l.quantity)&&l.quantity>0&&typeof l.selectedSize==='string'&&typeof l.selectedColor==='string').slice(0,30));
   }catch{}
 },[products,storage]);
 const dialog=useRef<HTMLDialogElement>(null);
 const [step,go]=useState<'details'|'bag'|'review'>('bag');
 const [product,pick]=useState<Product>();
 const [zoom,enlarge]=useState(1);
 const [size,setSize]=useState(''),[colour,setColour]=useState(''),[qty,amount]=useState(1);
 const [direct,buy]=useState<Line|null>(null);
 const [other,setOther]=useState(false),[busy,wait]=useState(false);
 const [error,warn]=useState('');
 const [price,quote]=useState<Quote|null>(null);
 const [retry,refresh]=useState(0);
 const items=direct?[direct]:cart;
 const key=JSON.stringify({vendorId:id,buyerRegion:country.code,items,quoteOnly:true});
 const current=price?.key===key?price:null;
 useEffect(()=>{
   if(step!=='review'||loading)return;
   let live=true;quote(null);warn('');
   fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},body:key})
    .then(r=>r.json()).then(d=>{if(live){if(d.quote)quote({...d.quote,key});else warn(d.code==='MARKET_REVIEW'?t('Marketplace checkout is paused. You have not been charged.','Le paiement est suspendu. Aucun débit.'):d.message||'Check order')}})
    .catch(()=>{if(live)warn(t('Could not load fees.','Frais indisponibles.'))});
   return ()=>{live=false};
 },[step,key,loading,retry]);
 function panel(s:typeof step){
   go(s);warn('');enlarge(1);
   if(!dialog.current?.open)dialog.current?.showModal();
   dialog.current?.scrollTo(0,0);
 }
 function detail(p:Product){
   pick(p);amount(1);setSize('');setColour('');buy(null);panel('details');
 }
 function choose(now:boolean){
   if(!product)return;
   if((product.sizes?.some(Boolean)&&!size)||(product.colors?.some(Boolean)&&!colour)){
     warn(t('Select all available options.','Sélectionnez toutes les options.'));return;
   }
   const line={productId:product.id,quantity:qty,selectedSize:size,selectedColor:colour};
   if(now){buy(line);panel('review');return}
   const total=cart.filter(l=>l.productId===product.id).reduce((v,l)=>v+l.quantity,qty);
   const next=cart.some(l=>same(l,line))?cart.map(l=>same(l,line)?{...l,quantity:l.quantity+qty}:l):[...cart,line];
   if(total>limit(product)||next.length>30){warn(t('Check stock and cart quantities.','Vérifiez les quantités du panier.'));return}
   store(next);buy(null);panel('bag');
 }
 async function pay(form:HTMLFormElement){
   if(!current||busy||!open||loading)return;
   const fields=Object.fromEntries(new FormData(form));
   wait(true);warn('');
   try{
     if(!await acceptPolicy(fr))return;
     const r=await fetch(endpoint,{method:'POST',headers:{'Content-Type':'application/json'},
      body:JSON.stringify({...JSON.parse(key),...fields,quoteOnly:false,recipientName:other?fields.recipientName:fields.buyerName,
       recipientPhone:other?fields.recipientPhone:fields.buyerPhone,expectedTotal:current.customer_total,policyVersion,lang:fr?'fr':'en'})});
     const d=await r.json();
     if(d.success&&d.paymentUrl){
       if(!direct&&d.paymentId){
         try{sessionStorage.setItem('ekie-checkout-'+d.paymentId,JSON.stringify({storage,cart}))}catch{}
       }
       window.location.assign(d.paymentUrl);return
     }
     if(r.status===409)quote(null);
     warn(d.message||t('Checkout unavailable.','Paiement indisponible.'));
   }catch{warn(t('Connection interrupted. Check your payment before trying again.','Connexion interrompue. Vérifiez votre paiement avant de réessayer.'))}
   finally{wait(false)}
 }
 const countryPicker=<label className="text-sm">{t('Paying from','Pays de paiement')} <select disabled={busy} className="rounded-full border px-3 py-2 bg-white" value={country.code} onChange={e=>setCountry(e.target.value)}>
   {!supportedCountries.some(c=>c.code===country.code)&&<option value={country.code}>{country.name}</option>}
   {supportedCountries.map(c=><option key={c.code} value={c.code}>{c.flag} {c.code} · {c.currency}</option>)}
 </select></label>;
 const cartLabel=t('Cart','Panier');
 const add=t('Add to cart','Ajouter au panier');
 const later=t('Continue shopping','Continuer mes achats');
 const bag=()=>{buy(null);panel('bag')};
 return <section className="bg-white border-t border-border py-10 text-green">
 <div className="max-w-4xl mx-auto px-5">
 <div className="flex flex-wrap items-center justify-between gap-3"><h2 className="font-display text-3xl font-bold">{t('Products','Produits')}</h2>
 {countryPicker}<button className={green} onClick={bag}><ShoppingBag className="inline w-4 h-4"/> {cartLabel} ({cart.reduce((s,l)=>s+l.quantity,0)})</button></div>
 {country.currency!=='XAF'&&<p className="text-xs mt-3 text-muted">{t('Conversions are estimates. Your card is charged in XAF.','Conversions indicatives. Paiement en XAF.')}</p>}
 {!products.length&&<p className="py-8">{t('No products available.','Aucun produit disponible.')}</p>}
 <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mt-6">
 {products.map(p=><article key={p.id} className="flex flex-col rounded-2xl border border-border overflow-hidden">
 <button onClick={()=>detail(p)} className="text-left">
 <div className="aspect-square bg-cream grid place-items-center relative">{images(p)[0]?<img src={images(p)[0]} className="absolute inset-0 w-full h-full object-contain" alt={p.name}/>:<ShoppingBag/>}<Expand className="absolute right-2 bottom-2 bg-white rounded p-1 w-6 h-6"/></div>
 <h3 className="font-semibold px-3 pt-3">{p.name}</h3></button>
 <div className="p-3 mt-auto font-bold">{money(p.price)}
 <button disabled={!open||limit(p)<1} onClick={()=>detail(p)} className={green+' mt-3 w-full text-sm'}>{!open?t('Closed','Fermé'):limit(p)<1?t('Sold out','Épuisé'):add}</button></div></article>)}
 </div></div>
 <dialog ref={dialog} onCancel={e=>{if(busy)e.preventDefault()}} onClose={()=>{go('bag');quote(null);buy(null);setOther(false)}} aria-label={step==='details'?product?.name:cartLabel}
 className="m-auto rounded-3xl w-[94vw] max-w-xl max-h-[92dvh] overflow-y-auto bg-white text-green backdrop:bg-black/60">
 <div className="sticky top-0 bg-white z-10 px-5 py-4 border-b flex justify-between items-center">
 <button disabled={busy} onClick={()=>{if(zoom>1)enlarge(1);else if(step==='review')panel(direct?'details':'bag');else dialog.current?.close()}}>← {t('Back','Retour')}</button>
 <button disabled={busy} aria-label={t('Close','Fermer')} onClick={()=>dialog.current?.close()}><X/></button></div>
 <div className="p-5 space-y-5">
 {step==='details'&&product&&<>
 <ProductPhotos key={product.id+':'+colour} product={product} colour={colour} zoom={zoom} scale={enlarge} fr={fr}/>
 <h2 className="font-display text-2xl font-bold">{product.name}</h2>{money(product.price)}
 <p className="text-sm whitespace-pre-line">{product.description}</p>
 {[{name:t('Colour','Couleur'),values:product.colors,val:colour,select:(c:string)=>{setColour(c===colour?'':c);enlarge(1)}},
 {name:t('Size','Taille'),values:product.sizes,val:size,select:setSize}].map(o=>o.values?.some(Boolean)&&<fieldset key={o.name}><legend className="font-bold mb-2">{o.name}</legend>{o.values.filter(Boolean).map(v=><button key={v} aria-pressed={o.val===v} className={(o.val===v?green:outline)+' mr-2 mb-2'} onClick={()=>o.select(v)}>{v}</button>)}</fieldset>)}
 <label>{t('Quantity','Quantité')} <select className="border p-2 rounded-xl" value={qty} onChange={e=>amount(Number(e.target.value))}>{Array.from({length:limit(product)},(_,i)=><option key={i}>{i+1}</option>)}</select></label>
 <div className="grid gap-3 sm:grid-cols-2"><button className={green} disabled={!open||limit(product)<qty} onClick={()=>choose(false)}>{add}</button><button className={outline} disabled={!open||limit(product)<qty} onClick={()=>choose(true)}>{t('Buy now','Acheter')}</button></div>
 </>}
 {step!=='details'&&<>
 <h2 className="text-2xl font-display font-bold">{step==='bag'?cartLabel:t('Review your order','Vérifier la commande')}</h2>
 {!items.length&&<p>{t('Your cart is empty.','Votre panier est vide.')}</p>}
 {items.map((l,i)=>{
   const p=products.find(x=>x.id===l.productId);if(!p)return null;
   return <div key={i} className="flex flex-wrap gap-3 border-b pb-4">
   {images(p)[0]&&<img alt="" src={images(p)[0]} className="h-16 w-16 object-contain"/>}
   <div className="flex-1"><strong>{p.name}</strong><p className="text-sm">{[l.selectedSize,l.selectedColor,'× '+l.quantity].filter(Boolean).join(' · ')}</p>
   {step==='bag'&&<div className="flex gap-3 items-center">
   {[-1,1].map(n=><button key={n} className="border rounded-full w-9 h-9" disabled={n<0?l.quantity<=1:cart.filter(x=>x.productId===p.id).reduce((s,x)=>s+x.quantity,0)>=limit(p)} onClick={()=>store(cart.map((x,j)=>j===i?{...x,quantity:x.quantity+n}:x))}>{n<0?'−':'+'}</button>)}
   <button className="underline text-sm" onClick={()=>store(cart.filter((_,j)=>j!==i))}>{t('Remove','Retirer')}</button></div>}</div>
   {money(p.price*l.quantity)}</div>
 })}
 {step==='bag'?<>
 {items.length>0&&<><div className="flex justify-between font-bold">{t('Subtotal','Sous-total')}{money(cart.reduce((s,l)=>s+Number(products.find(p=>p.id===l.productId)?.price||0)*l.quantity,0))}</div>
 <button className={green+' w-full'} disabled={!open} onClick={()=>panel('review')}>{t('Continue to checkout','Passer à la commande')}</button></>}
 <button className="underline w-full" onClick={()=>dialog.current?.close()}>{later}</button></>:<>
 {countryPicker}
 <form className="space-y-4" onSubmit={e=>{e.preventDefault();void pay(e.currentTarget)}}>
 <fieldset disabled={busy} className="grid gap-3">
 <legend className="font-semibold mb-3">{t('Your information','Vos coordonnées')}</legend>
 <label>{t('Full name','Nom complet')}<input name="buyerName" autoComplete="name" className={field} minLength={2} required/></label>
 <label>{t('Phone with country code','Téléphone avec indicatif')}<input name="buyerPhone" autoComplete="tel" type="tel" className={field} minLength={6} required/></label>
 <label>{t('Email for pickup codes','E-mail pour les codes de retrait')}<input name="buyerEmail" type="email" autoComplete="email" className={field} required/></label>
 <label><input type="checkbox" checked={other} onChange={e=>setOther(e.target.checked)}/> {t('Someone else will collect the order','Une autre personne retirera la commande')}</label>
 <p>{t('Bring original ID matching the pickup name. Show the code after inspecting the goods. Without ID, contact support before paying. Never send a photo of your ID.','Présentez une pièce originale au nom du bénéficiaire. Montrez le code après vérification des articles. Sans pièce, contactez le support avant de payer. N’envoyez jamais de photo de votre pièce.')}</p>
 {other&&<><label>{t('Pickup person’s name','Nom du bénéficiaire')}<input name="recipientName" className={field} minLength={2} maxLength={100} required/></label>
 <label>{t('Pickup phone','Téléphone du bénéficiaire')}<input name="recipientPhone" type="tel" className={field} minLength={6} maxLength={25} required/></label></>}
 </fieldset>
 {current?<div className="rounded-xl bg-cream p-4 space-y-3 text-sm">
 {[[t('Store receives','Montant vendeur'),current.vendor_receives],[t('Processing fees','Frais de traitement'),current.customer_total-current.vendor_receives],[t('You pay','Total à payer'),current.customer_total]].map(([label,value])=><div key={label} className="flex justify-between gap-3 font-semibold">{label}{money(Number(value))}</div>)}
 <p>{country.code==='CM'?'CinetPay':'Flutterwave'} · {t('Charged in XAF','Débit en XAF')}</p>
 </div>:error?<button type="button" className={outline} onClick={()=>refresh(retry+1)}>{t('Refresh fees','Actualiser les frais')}</button>:<p>{t('Calculating fees…','Calcul des frais…')}</p>}
 <button disabled={!current||busy||loading||!open} className={green+' w-full'}>{busy?'…':t('Confirm & pay','Confirmer et payer')}</button>
 </form></>}
 </>}
 {error&&<p role="alert" className="text-red-700">{error}</p>}
 </div></dialog></section>
}
