'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLang } from '@/lib/LanguageProvider';

export default function RefundPolicyPage() {
  const { lang, t } = useLang();

  const en = (
    <>
      <h2>1. What this policy covers</h2>
      <p>This Refund Policy explains when and how you get your money back on the Ékié platform. It forms part of our <a href="/terms" className="text-green font-medium underline">Terms of Service</a>. If anything here conflicts with a specific contract you have signed with Ékié (for example, as a partner school or a corporate vendor), the specific contract wins.</p>

      <h2>2. The short version</h2>
      <ul>
        <li><strong>Marketplace orders not picked up within 48 hours</strong> are automatically cancelled and refunded, in full, to the original payment method.</li>
        <li><strong>School fees successfully transferred to the school</strong> are not refundable through Ékié — ask the school directly.</li>
        <li><strong>Service appointments</strong> are governed by the service provider&apos;s own cancellation policy, shown on the booking screen.</li>
        <li><strong>Refunds reach you</strong> in 1–3 business days (local MoMo) or 5–7 business days (card / diaspora MoMo).</li>
      </ul>
      <p>Read the sections below for the details.</p>

      <h2>3. Marketplace orders — the 48-hour pickup window</h2>
      <p>When you place a marketplace order on Ékié, the goods are prepared and held by the vendor for the beneficiary to collect. You tell us at checkout <strong>who</strong> will pick up (name and phone number).</p>
      <ul>
        <li>From the moment your payment is confirmed, the beneficiary has <strong>48 hours</strong> to collect.</li>
        <li>At the <strong>24-hour mark</strong>, we send the beneficiary a reminder by SMS and, where they have an Ékié account, by push notification.</li>
        <li>If the order is <strong>not collected within 48 hours</strong>, the order is automatically <strong>cancelled</strong> and a <strong>full refund</strong> is initiated to your original payment method.</li>
      </ul>
      <p>You do not need to ask for this refund — it happens automatically. You will receive a confirmation by email or SMS (and push, if you have the app) in the language you used to pay, as soon as the refund is in flight, and again when it reaches your account.</p>

      <h2>4. School fees</h2>
      <p>School fees paid through Ékié flow directly to the partner school shortly after the payment is confirmed.</p>
      <ul>
        <li><strong>Before the fees are transferred to the school</strong>: if you contact us within a short window (typically 24 hours, confirmed by the app) and the transfer has not yet gone out, we can cancel and refund.</li>
        <li><strong>After the fees have been transferred to the school</strong>: Ékié cannot refund them. You must speak directly with the school. If the school agrees to a refund, it will be issued by the school by its usual means, not by Ékié.</li>
        <li><strong>If the school returns the fees to Ékié</strong> (for example, because the student is no longer enrolled), we will refund those amounts to your original payment method, net of any processor fees the school passes on.</li>
      </ul>

      <h2>5. Service bookings (hospitals, legal, professional services)</h2>
      <p>Service bookings are governed by the <strong>service provider&apos;s own cancellation and refund policy</strong>, which is shown on the booking screen before you confirm. Where the service provider allows cancellation, Ékié will process the refund on their behalf according to their policy. Where the service provider operates a &ldquo;no-refund&rdquo; policy for completed appointments, Ékié follows that policy.</p>
      <p>If you believe the service was not delivered, not delivered as described, or caused you a loss, contact Ékié support — we will mediate with the provider and, where justified, refund you from the amount still owed to the provider.</p>

      <h2>6. How refunds are returned</h2>
      <p>Refunds return to the <strong>original payment method</strong>. We do not refund to a different card or MoMo wallet, because that is treated as money laundering risk by the processors.</p>
      <table>
        <thead>
          <tr><th>Rail</th><th>Typical timing</th></tr>
        </thead>
        <tbody>
          <tr><td>CinetPay (local MoMo — Orange Money, MTN MoMo)</td><td>1–3 business days</td></tr>
          <tr><td>Flutterwave (cards, diaspora MoMo)</td><td>5–7 business days</td></tr>
        </tbody>
      </table>
      <p>The exact timing depends on your card issuer or MoMo operator — we release the refund instantly on our side, but how long it then takes to appear in your account is outside our control.</p>

      <h2>7. When a refund is not available</h2>
      <p>Ékié will decline a refund request in the following cases:</p>
      <ul>
        <li>The service has already been delivered or the goods have already been collected, except where the law requires otherwise.</li>
        <li>The transaction is older than <strong>90 days</strong> from the refund request — some processors will not accept refunds past that window.</li>
        <li>The request is a duplicate of one we have already processed.</li>
        <li>There is reasonable evidence of fraud or policy abuse.</li>
        <li>You initiated a chargeback for the same transaction (we will defer to the chargeback outcome).</li>
      </ul>
      <p>If we decline a refund, we will explain why in writing and tell you what, if anything, you can do next.</p>

      <h2>8. Chargebacks</h2>
      <p>A <strong>chargeback</strong> is when you ask your card issuer or payment provider to reverse a transaction directly, instead of asking for a refund from Ékié.</p>
      <p>If you believe a transaction was unauthorized, fraudulent, or not delivered as described, <strong>contact Ékié first</strong> at <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a>. We can usually resolve the issue within 48 hours, without the friction and permanent record a chargeback puts on your account.</p>
      <p>Initiating a chargeback for a transaction you authorized and that was delivered as described is a breach of our Terms of Service. We may suspend your account, add the account to our internal fraud list, and seek recovery of amounts you owe us plus any chargeback fees imposed by the processor.</p>

      <h2>9. Refund failures and manual retries</h2>
      <p>In rare cases, an automatic refund can fail (card issuer rejection, MoMo wallet closed, processor outage). When this happens:</p>
      <ul>
        <li>We <strong>automatically retry</strong> the refund up to <strong>3 times</strong>, with increasing delays between attempts.</li>
        <li>If the 3 automatic retries all fail, the refund is placed in our <strong>manual-retry queue</strong> and our operations team will investigate within <strong>one business day</strong>.</li>
        <li>We will contact you by email or SMS to let you know we are investigating and, where we need information from you (an updated MoMo number, for example), to ask for it.</li>
        <li>Nothing you do or don&apos;t do affects your right to the refund — the obligation is ours and it does not expire.</li>
      </ul>

      <h2>10. How to ask about a refund</h2>
      <ul>
        <li>For an <strong>automatic pickup-window refund</strong>: nothing to do — wait for the confirmation message, then check your account in the stated timeframe.</li>
        <li>For any other refund request: email <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a> from the email address on your Ékié account, with the transaction reference (shown on your receipt), the amount, the date, and a brief description of the issue.</li>
        <li>We acknowledge all refund requests within <strong>two business days</strong> and decide within <strong>ten business days</strong>.</li>
      </ul>

      <h2>11. Contact</h2>
      <ul>
        <li><strong>Refund requests and status</strong>: <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a></li>
        <li><strong>Payment disputes</strong>: <a href="mailto:billing@myekie.com" className="text-green font-medium">billing@myekie.com</a></li>
      </ul>
    </>
  );

  const fr = (
    <>
      <h2>1. Objet de cette politique</h2>
      <p>La présente Politique de Remboursement explique quand et comment vous récupérez votre argent sur la plateforme Ékié. Elle fait partie intégrante de nos <a href="/terms" className="text-green font-medium underline">Conditions Générales d&apos;Utilisation</a>. En cas de contradiction entre la présente politique et un contrat spécifique que vous avez signé avec Ékié (par exemple en tant qu&apos;école partenaire ou vendeur entreprise), le contrat spécifique prévaut.</p>

      <h2>2. La version courte</h2>
      <ul>
        <li><strong>Les commandes marketplace non retirées dans les 48 heures</strong> sont automatiquement annulées et remboursées en intégralité sur le moyen de paiement d&apos;origine.</li>
        <li><strong>Les frais de scolarité déjà transférés à l&apos;école</strong> ne sont pas remboursables via Ékié — adressez-vous directement à l&apos;école.</li>
        <li><strong>Les prises de rendez-vous</strong> sont régies par la politique d&apos;annulation du prestataire, affichée sur l&apos;écran de réservation.</li>
        <li><strong>Les remboursements vous parviennent</strong> en 1 à 3 jours ouvrés (MoMo local) ou 5 à 7 jours ouvrés (carte / MoMo diaspora).</li>
      </ul>
      <p>Lisez les sections ci-dessous pour les détails.</p>

      <h2>3. Commandes marketplace — le délai de retrait de 48 heures</h2>
      <p>Lorsque vous passez une commande marketplace sur Ékié, les biens sont préparés et gardés par le vendeur en attendant le retrait par le·la bénéficiaire. Vous nous indiquez au moment du paiement <strong>qui</strong> retirera (nom et numéro de téléphone).</p>
      <ul>
        <li>À compter de la confirmation de votre paiement, le·la bénéficiaire dispose de <strong>48 heures</strong> pour retirer.</li>
        <li>À la <strong>24e heure</strong>, nous envoyons un rappel au·à la bénéficiaire par SMS et, s&apos;il·elle a un compte Ékié, par notification push.</li>
        <li>Si la commande <strong>n&apos;est pas retirée dans les 48 heures</strong>, elle est automatiquement <strong>annulée</strong> et un <strong>remboursement intégral</strong> est initié sur votre moyen de paiement d&apos;origine.</li>
      </ul>
      <p>Vous n&apos;avez pas à demander ce remboursement — il se déclenche automatiquement. Vous recevrez une confirmation par e-mail ou SMS (ainsi qu&apos;en push, si vous avez l&apos;application) dans la langue que vous avez utilisée pour payer, dès que le remboursement est en cours, puis à nouveau lorsqu&apos;il parvient sur votre compte.</p>

      <h2>4. Frais de scolarité</h2>
      <p>Les frais de scolarité payés via Ékié sont transférés directement à l&apos;école partenaire peu après la confirmation du paiement.</p>
      <ul>
        <li><strong>Avant le transfert à l&apos;école</strong>&nbsp;: si vous nous contactez dans un délai court (généralement 24 heures, confirmé par l&apos;application) et que le transfert n&apos;est pas encore parti, nous pouvons annuler et rembourser.</li>
        <li><strong>Après le transfert à l&apos;école</strong>&nbsp;: Ékié ne peut pas rembourser. Vous devez vous adresser directement à l&apos;école. Si l&apos;école accepte un remboursement, celui-ci sera émis par l&apos;école selon ses moyens habituels, pas par Ékié.</li>
        <li><strong>Si l&apos;école renvoie les frais à Ékié</strong> (par exemple parce que l&apos;élève n&apos;est plus inscrit·e), nous vous rembourserons ces montants sur votre moyen de paiement d&apos;origine, déduction faite des frais de processeur éventuellement répercutés par l&apos;école.</li>
      </ul>

      <h2>5. Prises de rendez-vous (hôpitaux, juridique, services professionnels)</h2>
      <p>Les prises de rendez-vous sont régies par la <strong>politique d&apos;annulation et de remboursement propre au prestataire</strong>, affichée sur l&apos;écran de réservation avant la confirmation. Lorsque le prestataire autorise l&apos;annulation, Ékié traite le remboursement pour son compte selon sa politique. Lorsque le prestataire applique une politique de «&nbsp;non-remboursement&nbsp;» pour les rendez-vous honorés, Ékié suit cette politique.</p>
      <p>Si vous estimez que le service n&apos;a pas été rendu, n&apos;a pas été rendu conformément à la description, ou vous a causé un préjudice, contactez le support Ékié — nous assurerons la médiation avec le prestataire et, lorsque justifié, vous rembourserons depuis les sommes encore dues au prestataire.</p>

      <h2>6. Comment les remboursements reviennent</h2>
      <p>Les remboursements reviennent sur le <strong>moyen de paiement d&apos;origine</strong>. Nous ne remboursons pas sur une autre carte ou un autre portefeuille MoMo, car cela est considéré comme un risque de blanchiment par les processeurs.</p>
      <table>
        <thead>
          <tr><th>Canal</th><th>Délai habituel</th></tr>
        </thead>
        <tbody>
          <tr><td>CinetPay (MoMo local — Orange Money, MTN MoMo)</td><td>1 à 3 jours ouvrés</td></tr>
          <tr><td>Flutterwave (cartes, MoMo diaspora)</td><td>5 à 7 jours ouvrés</td></tr>
        </tbody>
      </table>
      <p>Le délai exact dépend de votre émetteur de carte ou de votre opérateur MoMo — nous initions le remboursement instantanément de notre côté, mais le délai qu&apos;il met ensuite pour apparaître sur votre compte échappe à notre contrôle.</p>

      <h2>7. Lorsque le remboursement n&apos;est pas possible</h2>
      <p>Ékié refusera une demande de remboursement dans les cas suivants&nbsp;:</p>
      <ul>
        <li>Le service a déjà été rendu ou les biens ont déjà été retirés, sauf obligation légale contraire.</li>
        <li>La transaction remonte à plus de <strong>90 jours</strong> par rapport à la demande de remboursement — certains processeurs n&apos;acceptent pas les remboursements au-delà de ce délai.</li>
        <li>La demande fait doublon avec une demande déjà traitée.</li>
        <li>Il existe des indices raisonnables de fraude ou d&apos;abus de politique.</li>
        <li>Vous avez initié un chargeback pour la même transaction (nous nous en remettrons alors à l&apos;issue du chargeback).</li>
      </ul>
      <p>En cas de refus, nous vous expliquerons par écrit la raison et vous indiquerons, le cas échéant, les recours possibles.</p>

      <h2>8. Chargebacks</h2>
      <p>Un <strong>chargeback</strong> (ou «&nbsp;rétrofacturation&nbsp;») est le fait de demander à votre émetteur de carte ou votre fournisseur de paiement d&apos;inverser une transaction directement, au lieu de demander un remboursement à Ékié.</p>
      <p>Si vous estimez qu&apos;une transaction n&apos;a pas été autorisée, est frauduleuse ou n&apos;a pas été rendue conformément à la description, <strong>contactez d&apos;abord Ékié</strong> à <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a>. Nous pouvons généralement résoudre le problème en 48 heures, sans la friction et la trace permanente qu&apos;un chargeback laisse sur votre compte.</p>
      <p>Initier un chargeback pour une transaction que vous avez autorisée et qui a été honorée conformément à la description constitue une violation de nos Conditions Générales. Nous pouvons suspendre votre compte, inscrire ce dernier sur notre liste interne de fraude, et engager le recouvrement des sommes dues ainsi que des frais de chargeback imposés par le processeur.</p>

      <h2>9. Remboursements en échec et reprise manuelle</h2>
      <p>Dans de rares cas, un remboursement automatique peut échouer (refus de l&apos;émetteur de carte, portefeuille MoMo clôturé, panne du processeur). Lorsque cela se produit&nbsp;:</p>
      <ul>
        <li>Nous <strong>retentons automatiquement</strong> le remboursement jusqu&apos;à <strong>3 fois</strong>, avec des délais croissants entre les tentatives.</li>
        <li>Si les 3 tentatives automatiques échouent, le remboursement est placé dans notre <strong>file de reprise manuelle</strong> et notre équipe opérations enquête sous <strong>un jour ouvré</strong>.</li>
        <li>Nous vous contacterons par e-mail ou SMS pour vous informer que nous enquêtons et, lorsque nous avons besoin d&apos;informations (un nouveau numéro MoMo, par exemple), pour vous les demander.</li>
        <li>Rien de ce que vous faites ou ne faites pas n&apos;affecte votre droit au remboursement — l&apos;obligation est de notre côté et elle n&apos;expire pas.</li>
      </ul>

      <h2>10. Comment poser une question sur un remboursement</h2>
      <ul>
        <li>Pour un <strong>remboursement automatique de délai de retrait</strong>&nbsp;: rien à faire — attendez le message de confirmation, puis vérifiez votre compte dans les délais indiqués.</li>
        <li>Pour toute autre demande de remboursement&nbsp;: envoyez un e-mail à <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a> depuis l&apos;adresse e-mail de votre compte Ékié, en précisant la référence de la transaction (indiquée sur votre reçu), le montant, la date et une brève description du problème.</li>
        <li>Nous accusons réception de toute demande de remboursement sous <strong>deux jours ouvrés</strong> et nous décidons sous <strong>dix jours ouvrés</strong>.</li>
      </ul>

      <h2>11. Contact</h2>
      <ul>
        <li><strong>Demandes de remboursement et suivi</strong>&nbsp;: <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a></li>
        <li><strong>Litiges de paiement</strong>&nbsp;: <a href="mailto:billing@myekie.com" className="text-green font-medium">billing@myekie.com</a></li>
      </ul>
    </>
  );

  return (
    <>
      <Nav />
      <article className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h1 className="font-display text-4xl md:text-5xl font-black text-green mb-2">{t.legal.refund.title}</h1>
          <p className="text-sm text-muted mb-10">{t.legal.refund.lastUpdated}</p>
          <div className="prose-content text-ink/85 leading-relaxed space-y-4
            [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-green [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3
            [&_p]:text-[15px] [&_p]:leading-relaxed
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ul]:text-[15px]
            [&_li]:leading-relaxed
            [&_strong]:font-semibold [&_strong]:text-ink
            [&_table]:w-full [&_table]:text-sm [&_table]:my-5 [&_table]:border-collapse
            [&_th]:text-left [&_th]:font-semibold [&_th]:text-green [&_th]:border-b [&_th]:border-ink/15 [&_th]:py-2 [&_th]:pr-3 [&_th]:align-top
            [&_td]:border-b [&_td]:border-ink/10 [&_td]:py-2 [&_td]:pr-3 [&_td]:align-top">
            {lang === 'fr' ? fr : en}
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
