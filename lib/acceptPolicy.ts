export const policyVersion='EK-R2';
export function acceptPolicy(fr:boolean):Promise<boolean>{
 return new Promise(resolve=>{
  if(document.querySelector('dialog[data-ekie-policy]'))return resolve(false);
  const d=document.createElement('dialog');
  d.dataset.ekiePolicy='true';
  d.style.cssText='margin:auto;padding:26px;border-radius:22px;width:min(92vw,440px);color:#103b30;background:#fffdf7;box-shadow:0 0 0 100vmax #001b1580';
  d.innerHTML='<h2 style="font-size:22px;font-weight:bold"></h2><p style="margin:16px 0"></p><a href="/refund-policy" target="_blank" rel="noopener" style="text-decoration:underline"></a><label style="display:flex;gap:12px;margin:22px 0"><input type="checkbox" style="accent-color:#0d3b2e;width:22px;flex:none"><span></span></label><button disabled style="width:100%;border-radius:26px;padding:12px;background:#0d3b2e;color:white;opacity:.45"></button><button style="width:100%;padding:12px"></button>';
  const [pay,cancel]=Array.from(d.querySelectorAll('button')),box=d.querySelector('input')!;
  d.querySelector('h2')!.textContent=fr?'Vérifiez votre paiement':'Please review your payment';
  d.querySelector('p')!.textContent=fr?'Vérifiez les articles, le montant et le bénéficiaire. L’annulation dépend de la préparation, de l’envoi et du retrait. Les frais scolaires crédités nécessitent un examen.':'Check your items, amount, recipient and collection arrangements. Cancellation depends on preparation, dispatch and pickup. Credited school fees require review.';
  d.querySelector('a')!.textContent=(fr?'Lire la politique complète':'Read the full refund policy')+' · '+policyVersion;
  d.querySelector('span')!.textContent=fr?'J’ai vérifié mon paiement et j’accepte la politique d’annulation et de remboursement d’Ékié.':'I have reviewed my payment and agree to Ékié’s cancellation and refund policy.';
  box.onchange=()=>{pay.disabled=!box.checked;pay.style.opacity=box.checked?'1':'.45'};
  pay.textContent=fr?'Confirmer et payer':'Confirm & Pay';cancel.textContent=fr?'Annuler':'Cancel';
  pay.onclick=()=>{if(box.checked)d.close('yes')};cancel.onclick=()=>d.close();
  d.onclose=()=>{d.remove();resolve(d.returnValue==='yes' && box.checked)};
  document.body.append(d);d.showModal();
 });
}
