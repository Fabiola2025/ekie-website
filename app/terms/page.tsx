'use client';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLang } from '@/lib/LanguageProvider';

export default function TermsPage() {
  const { lang, t } = useLang();

  const en = (
    <>
      <h2>1. Who we are</h2>
      <p>Ékié is operated by <strong>EKIE LTD</strong>, a limited company registered in Cameroon (RCCM number on request). References to &ldquo;Ékié&rdquo;, &ldquo;we&rdquo;, &ldquo;us&rdquo; or &ldquo;our&rdquo; in these Terms mean EKIE LTD. References to &ldquo;you&rdquo; or &ldquo;User&rdquo; mean any person or entity using our mobile application, website, or admin portal.</p>
      <p>Contact: <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a></p>

      <h2>2. Acceptance of these Terms</h2>
      <p>By creating an account, logging in, or using any part of the Ékié platform, you accept these Terms of Service in full. If you do not accept these Terms, do not use the platform.</p>
      <p>We may update these Terms from time to time. We will give you at least <strong>15 days&apos; notice</strong> of material changes by email, SMS, or in-app notification. Continued use of the platform after that notice period means you accept the updated Terms.</p>

      <h2>3. The services we provide</h2>
      <p>Ékié is a financial-services platform connecting the Cameroonian diaspora with Cameroon-based service providers. The services include:</p>
      <ul>
        <li><strong>School fees payment</strong> — paying fees owed to partner schools on behalf of a named student, in local currency (XAF), funded from anywhere in the world by card or mobile money.</li>
        <li><strong>Marketplace</strong> — ordering goods (care packages, groceries, household items) from vetted Cameroon-based vendors, with pickup by a named beneficiary.</li>
        <li><strong>Service bookings</strong> — scheduling hospital visits, legal consultations, or other professional services for a named beneficiary.</li>
        <li><strong>Related notifications</strong> — push, SMS, and email notifications tied to the transactions above.</li>
      </ul>
      <p>Not every service is available to every user in every geography. We will tell you which services are available to you when you set up your account.</p>

      <h2>4. Who may use Ékié</h2>
      <p>You may use Ékié only if you:</p>
      <ul>
        <li>are at least <strong>18 years old</strong>;</li>
        <li>have the legal capacity to enter into a binding contract;</li>
        <li>live or operate in a country we serve (currently the United States, Canada, France, Germany, the United Kingdom, and Cameroon — the current list is maintained in the app);</li>
        <li>are not on any sanctions, embargo, or anti-money-laundering (AML) watch list;</li>
        <li>are not acting on behalf of someone else without that person&apos;s consent.</li>
      </ul>

      <h2>5. Your account</h2>
      <p>You create an account by giving us your full name, phone number, email address, and a PIN. You confirm that the information you give is true, current, and complete, and you agree to keep it up to date.</p>
      <p>You are responsible for keeping your PIN and any device sign-in secret. Tell us immediately at <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a> if you believe someone else is using your account.</p>
      <p>We may require additional verification (&ldquo;KYC&rdquo;) before enabling certain services, in particular higher-value payments, international transfers, or vendor payouts. KYC checks are carried out directly by us or by our licensed partners (Flutterwave, CinetPay, Africa&apos;s Talking, Akao). You agree to provide the documents and information reasonably requested.</p>

      <h2>6. Payments, fees, and settlement</h2>
      <p>Payments on Ékié are collected by one of two licensed payment service providers:</p>
      <ul>
        <li><strong>Flutterwave</strong> — for card payments and diaspora mobile-money collections.</li>
        <li><strong>CinetPay</strong> — for Cameroon-local mobile-money collections (Orange Money, MTN MoMo).</li>
      </ul>
      <p>Our fees are displayed on the payment screen <strong>before</strong> you authorize the payment. They are added on top of the amount you are sending (for example, if you pay 20,000 XAF of school fees with a 3% diaspora fee, your card is charged 20,600 XAF). The processor&apos;s own card or MoMo fee may also appear separately, depending on the rail.</p>
      <p>Vendor payouts are made via CinetPay Transfer (local MoMo) or, where applicable, by bank transfer. Payouts are settled on a <strong>T+5 business days</strong> schedule for card-funded orders (reflecting Flutterwave&apos;s settlement cycle) and <strong>T+1 business day</strong> for local MoMo-funded orders. Pending settlement is shown to vendors in the vendor dashboard.</p>

      <h2>7. Refunds</h2>
      <p>Refunds are governed by our <a href="/refund-policy" className="text-green font-medium underline">Refund Policy</a>, which forms part of these Terms. The headline rules:</p>
      <ul>
        <li><strong>Marketplace orders not picked up within 48 hours</strong> are automatically refunded to the original payment method.</li>
        <li><strong>Completed services</strong> (school fees transferred to the school, consultations attended, goods collected) are not refundable, except where the law requires otherwise.</li>
        <li>Refunds return to the original payment method within <strong>1–3 business days</strong> for CinetPay (local MoMo) and <strong>5–7 business days</strong> for Flutterwave (cards, diaspora MoMo).</li>
      </ul>

      <h2>8. Pickup verification and your PIN</h2>
      <p>When you place a marketplace order or a Skip the Queue order, we generate a unique pickup credential — a <strong>QR code</strong> (shown inside the Ékié app) and a <strong>6-digit PIN</strong> (sent to your phone by SMS). This credential is how the vendor confirms you have collected your order and releases our hold on the payment. Either form of the credential (QR or PIN) can be used to authorize a pickup.</p>
      <p><strong>Your responsibilities:</strong></p>
      <ul>
        <li>Keep your pickup PIN and QR code private. Treat them like a bank card PIN — anyone who has them can collect your order.</li>
        <li>Do not share your pickup credential by voice call, text, social media, or any public channel. If a trusted person is collecting on your behalf, show them the credential in person or send it through a direct, private channel, and consider that person fully authorized to collect for you.</li>
        <li>If your phone, SIM, or Ékié account is lost, stolen, or otherwise compromised, tell us immediately at <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a> so we can invalidate any pickup credentials still open on your account.</li>
      </ul>
      <p><strong>What Ékié is not responsible for:</strong></p>
      <ul>
        <li><strong>Pickups authorized with your credential.</strong> When a QR code or PIN that was sent to you is used at the vendor&apos;s location, the pickup is treated as authorized by you. We do not refund orders collected this way, even if you later say the collector was not authorized.</li>
        <li><strong>Lost, forwarded, or shared credentials.</strong> We are not responsible for pickups that happen because a credential was shared, forwarded, overheard, or seen by someone else — including by family members, colleagues, or anyone using your phone.</li>
        <li><strong>SIM-swap or phone compromise.</strong> If a third party gains access to your SMS inbox through SIM-swap fraud or any other compromise outside Ékié&apos;s systems, resulting pickups are treated as authorized under these Terms unless and until you notify us at <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a>.</li>
      </ul>
      <p><strong>What Ékié is responsible for:</strong></p>
      <ul>
        <li><strong>Vendor-side verification failures.</strong> If a vendor claims to have handed goods over without scanning the QR code or entering the PIN, and we have no record of a valid verification on our systems, we will investigate and may refund you; the vendor will not be paid for that order.</li>
        <li><strong>System errors.</strong> If an issue in our systems causes a credential to be accepted when it should not have been, we will refund you and absorb the loss.</li>
      </ul>
      <p><strong>Audit trail.</strong> Every pickup is logged with a timestamp, the verification method used (QR scan, PIN entry in the vendor app, or PIN entry in the vendor portal), the vendor account that confirmed it, and the technical metadata available to us at the time. If you dispute a pickup, email <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a> within <strong>24 hours</strong> of the alleged pickup. We will share the relevant audit record with you and investigate in good faith.</p>

      <h2>9. Your obligations</h2>
      <p>You agree not to:</p>
      <ul>
        <li>give false or misleading information at any point;</li>
        <li>use Ékié to launder money, finance terrorism, or evade sanctions;</li>
        <li>use Ékié for any illegal purpose under Cameroonian law or the law of your country of residence;</li>
        <li>resell or redistribute our services without our written agreement;</li>
        <li>attempt to interfere with the platform&apos;s security, availability, or integrity (including by scraping, reverse-engineering, or injecting malicious code);</li>
        <li>initiate a chargeback for a transaction you authorized and that was delivered as described — we treat this as fraud and may suspend the account and pursue recovery.</li>
      </ul>

      <h2>10. Vendor-specific terms</h2>
      <p>If you have been onboarded as a vendor, additional terms apply:</p>
      <ul>
        <li>You must complete vendor KYC (business registration, ID, bank or MoMo account for payouts) before going live.</li>
        <li>Marketplace orders have a <strong>48-hour pickup window</strong>. We send a reminder at the halfway mark (24 hours). If the beneficiary has not collected within 48 hours, the order is cancelled and the buyer refunded, and your payout for that order does not happen.</li>
        <li>You must mark pickup via the vendor app&apos;s QR scan, the vendor app&apos;s PIN entry, or the vendor web portal&apos;s PIN entry. We treat the verification record as proof of pickup, and the vendor confirming is treated as acknowledging that the correct goods were handed over to the holder of the credential.</li>
        <li>You must not accept, record, or facilitate a pickup without a valid QR scan or PIN entry on our systems. Handing over goods without verification is at your own risk — you may not be paid for that order and will have no claim against Ékié for the loss.</li>
        <li>You accept the fee schedule in force at the time of each order. We give at least 15 days&apos; notice of changes to the fee schedule.</li>
      </ul>

      <h2>11. Intellectual property</h2>
      <p>All content on the platform (brand, logo, text, graphics, software, design) belongs to EKIE LTD or its licensors. You may not copy, modify, redistribute, or create derivative works from it without our written permission. You keep ownership of any content you post to the platform (product listings, profile photos, etc.), but you grant us a worldwide, royalty-free licence to use that content to operate the service.</p>

      <h2>12. Limitation of liability</h2>
      <p>Within the limits of Cameroonian law, our total liability to you under these Terms (whether in contract, tort, statute, or otherwise) is capped at the total amount of fees you have paid to Ékié in the twelve (12) months before the event giving rise to the claim.</p>
      <p>We are not liable for indirect, incidental, or consequential losses, loss of profit, loss of data, or loss of opportunity, even if we were aware such losses were possible. Nothing in these Terms limits our liability for fraud, wilful misconduct, or any liability that cannot be excluded under Cameroonian law.</p>
      <p>Partner service providers (schools, hospitals, marketplace vendors, professional service providers) are independent third parties. We are not responsible for the quality, timing, or lawfulness of the service they deliver to you; we are responsible for operating the payment and coordination layer.</p>

      <h2>13. Indemnification</h2>
      <p>You agree to indemnify and hold EKIE LTD and its officers, employees, and partners harmless from any claim, loss, or expense (including reasonable legal fees) arising from your breach of these Terms, your misuse of the platform, or your infringement of a third party&apos;s rights.</p>

      <h2>14. Suspension and termination</h2>
      <p>We may suspend or close your account, with or without notice, if:</p>
      <ul>
        <li>you breach these Terms;</li>
        <li>we are required to do so by law, by a regulator, or by a court;</li>
        <li>we reasonably believe your account is being used for fraud, money laundering, or other illegal activity;</li>
        <li>your KYC or other required documentation is incomplete or inconsistent.</li>
      </ul>
      <p>You may close your account at any time by writing to <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a>. Pending transactions and outstanding payouts will be settled in accordance with these Terms before the account is closed.</p>

      <h2>15. Governing law and dispute resolution</h2>
      <p>These Terms are governed by the laws of the <strong>Republic of Cameroon</strong> and the applicable <strong>OHADA</strong> instruments. Any dispute arising out of or in connection with these Terms will first be referred to good-faith mediation. If mediation fails within 30 days, the dispute will be submitted to the competent <strong>Courts of Douala</strong>.</p>
      <p>Nothing in this clause limits any mandatory consumer protection right you have under the law of your country of residence.</p>

      <h2>16. Changes to these Terms</h2>
      <p>We may update these Terms. The &ldquo;last updated&rdquo; date at the top shows the version in force. Material changes take effect 15 days after we notify you.</p>

      <h2>17. Contact</h2>
      <ul>
        <li><strong>General</strong>: <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a></li>
        <li><strong>Legal / data protection</strong>: <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a></li>
        <li><strong>Security / incident reporting</strong>: <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a></li>
      </ul>
    </>
  );

  const fr = (
    <>
      <h2>1. Qui nous sommes</h2>
      <p>Ékié est exploitée par <strong>EKIE LTD</strong>, une société à responsabilité limitée immatriculée au Cameroun (numéro RCCM disponible sur demande). Les termes «&nbsp;Ékié&nbsp;», «&nbsp;nous&nbsp;» ou «&nbsp;notre&nbsp;» dans les présentes Conditions désignent EKIE LTD. Les termes «&nbsp;vous&nbsp;» ou «&nbsp;Utilisateur&nbsp;» désignent toute personne physique ou morale utilisant notre application mobile, notre site web ou notre portail d&apos;administration.</p>
      <p>Contact&nbsp;: <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a></p>

      <h2>2. Acceptation des présentes Conditions</h2>
      <p>En créant un compte, en vous connectant ou en utilisant toute partie de la plateforme Ékié, vous acceptez intégralement les présentes Conditions Générales d&apos;Utilisation. Si vous n&apos;acceptez pas ces Conditions, n&apos;utilisez pas la plateforme.</p>
      <p>Nous pouvons mettre à jour ces Conditions de temps à autre. Nous vous notifierons toute modification substantielle au moins <strong>15 jours</strong> à l&apos;avance, par e-mail, SMS ou notification in-app. Toute utilisation continue de la plateforme après ce délai vaut acceptation des Conditions mises à jour.</p>

      <h2>3. Les services que nous proposons</h2>
      <p>Ékié est une plateforme de services financiers qui met en relation la diaspora camerounaise avec des prestataires basés au Cameroun. Les services incluent&nbsp;:</p>
      <ul>
        <li><strong>Paiement des frais de scolarité</strong> — règlement en francs CFA (XAF) des frais dus à nos écoles partenaires pour un·e élève désigné·e, depuis n&apos;importe où dans le monde, par carte bancaire ou mobile money.</li>
        <li><strong>Marketplace</strong> — commande de biens (colis de soins, courses, articles ménagers) auprès de vendeurs camerounais vérifiés, avec retrait par un·e bénéficiaire désigné·e.</li>
        <li><strong>Prises de rendez-vous</strong> — réservation de consultations hospitalières, juridiques ou d&apos;autres services professionnels pour un·e bénéficiaire désigné·e.</li>
        <li><strong>Notifications associées</strong> — notifications push, SMS et e-mail liées aux transactions ci-dessus.</li>
      </ul>
      <p>Tous les services ne sont pas disponibles pour tous les utilisateurs dans toutes les géographies. Nous vous indiquerons quels services sont disponibles pour vous lors de la création de votre compte.</p>

      <h2>4. Qui peut utiliser Ékié</h2>
      <p>Vous pouvez utiliser Ékié uniquement si vous&nbsp;:</p>
      <ul>
        <li>avez au moins <strong>18 ans</strong>&nbsp;;</li>
        <li>avez la capacité juridique de conclure un contrat&nbsp;;</li>
        <li>résidez ou opérez dans un pays que nous desservons (actuellement les États-Unis, le Canada, la France, l&apos;Allemagne, le Royaume-Uni et le Cameroun — la liste à jour est maintenue dans l&apos;application)&nbsp;;</li>
        <li>ne figurez sur aucune liste de sanctions, d&apos;embargo ou de surveillance anti-blanchiment&nbsp;;</li>
        <li>n&apos;agissez pas pour le compte d&apos;une tierce personne sans son consentement.</li>
      </ul>

      <h2>5. Votre compte</h2>
      <p>Vous créez un compte en nous fournissant votre nom complet, votre numéro de téléphone, votre adresse e-mail et un code PIN. Vous confirmez que les informations fournies sont exactes, actuelles et complètes, et vous vous engagez à les tenir à jour.</p>
      <p>Vous êtes responsable de la confidentialité de votre PIN et de vos sessions sur vos appareils. Signalez-nous immédiatement à <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a> tout usage non autorisé suspecté de votre compte.</p>
      <p>Nous pouvons exiger une vérification supplémentaire («&nbsp;KYC&nbsp;») avant d&apos;activer certains services, notamment les paiements de valeur élevée, les transferts internationaux ou les versements aux vendeurs. Les vérifications KYC sont effectuées directement par nous ou par nos partenaires agréés (Flutterwave, CinetPay, Africa&apos;s Talking, Akao). Vous vous engagez à fournir les documents et informations raisonnablement demandés.</p>

      <h2>6. Paiements, frais et règlement</h2>
      <p>Les paiements sur Ékié sont collectés par l&apos;un de nos deux prestataires de services de paiement agréés&nbsp;:</p>
      <ul>
        <li><strong>Flutterwave</strong> — pour les paiements par carte et le mobile money diaspora.</li>
        <li><strong>CinetPay</strong> — pour le mobile money local au Cameroun (Orange Money, MTN MoMo).</li>
      </ul>
      <p>Nos frais sont affichés sur l&apos;écran de paiement <strong>avant</strong> que vous n&apos;autorisiez la transaction. Ils sont ajoutés en sus du montant que vous envoyez (par exemple, pour un paiement de 20&nbsp;000 XAF de frais de scolarité avec 3&nbsp;% de frais diaspora, votre carte est débitée de 20&nbsp;600 XAF). Les frais propres au processeur (carte ou MoMo) peuvent apparaître séparément selon le canal utilisé.</p>
      <p>Les versements aux vendeurs sont effectués via CinetPay Transfer (MoMo local) ou, le cas échéant, par virement bancaire. Les versements sont réglés selon un calendrier <strong>J+5 jours ouvrés</strong> pour les commandes financées par carte (reflétant le cycle de règlement Flutterwave) et <strong>J+1 jour ouvré</strong> pour les commandes financées par MoMo local. Le règlement en attente est visible par les vendeurs dans leur tableau de bord.</p>

      <h2>7. Remboursements</h2>
      <p>Les remboursements sont régis par notre <a href="/refund-policy" className="text-green font-medium underline">Politique de Remboursement</a>, qui fait partie intégrante des présentes Conditions. En résumé&nbsp;:</p>
      <ul>
        <li><strong>Les commandes marketplace non retirées dans les 48 heures</strong> sont automatiquement remboursées sur le moyen de paiement d&apos;origine.</li>
        <li><strong>Les services effectués</strong> (frais de scolarité transférés à l&apos;école, consultations honorées, biens retirés) ne sont pas remboursables, sauf obligation légale contraire.</li>
        <li>Les remboursements reviennent sur le moyen de paiement d&apos;origine sous <strong>1 à 3 jours ouvrés</strong> pour CinetPay (MoMo local) et <strong>5 à 7 jours ouvrés</strong> pour Flutterwave (cartes, MoMo diaspora).</li>
      </ul>

      <h2>8. Vérification du retrait et votre code PIN</h2>
      <p>Lorsque vous passez une commande marketplace ou une commande Skip the Queue, nous générons un identifiant de retrait unique — un <strong>QR code</strong> (affiché dans l&apos;application Ékié) et un <strong>code PIN à 6 chiffres</strong> (envoyé par SMS sur votre téléphone). Cet identifiant permet au vendeur de confirmer que vous avez récupéré votre commande et de libérer notre blocage du paiement. L&apos;une ou l&apos;autre forme de l&apos;identifiant (QR ou PIN) peut servir à autoriser un retrait.</p>
      <p><strong>Vos responsabilités&nbsp;:</strong></p>
      <ul>
        <li>Gardez votre PIN de retrait et votre QR code strictement confidentiels. Traitez-les comme le code d&apos;une carte bancaire — quiconque les détient peut récupérer votre commande.</li>
        <li>Ne partagez pas votre identifiant de retrait par appel, SMS, réseaux sociaux ou tout canal public. Si une personne de confiance récupère la commande pour vous, montrez-lui l&apos;identifiant en personne ou envoyez-le par un canal privé direct, et considérez-la comme pleinement autorisée à récupérer la commande en votre nom.</li>
        <li>Si votre téléphone, votre carte SIM ou votre compte Ékié est perdu, volé ou compromis de quelque manière que ce soit, signalez-le-nous immédiatement à <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a> afin que nous puissions invalider les identifiants de retrait encore actifs sur votre compte.</li>
      </ul>
      <p><strong>Ce dont Ékié n&apos;est pas responsable&nbsp;:</strong></p>
      <ul>
        <li><strong>Retraits autorisés avec votre identifiant.</strong> Lorsqu&apos;un QR code ou PIN qui vous a été envoyé est utilisé chez le vendeur, le retrait est considéré comme autorisé par vous. Nous ne remboursons pas les commandes récupérées de cette façon, même si vous déclarez ensuite que la personne qui les a récupérées n&apos;était pas autorisée.</li>
        <li><strong>Identifiants perdus, transférés ou partagés.</strong> Nous ne sommes pas responsables des retraits qui ont lieu parce qu&apos;un identifiant a été partagé, transféré, entendu ou vu par quelqu&apos;un d&apos;autre — y compris par des membres de la famille, des collègues ou toute personne utilisant votre téléphone.</li>
        <li><strong>Fraude SIM-swap ou compromission du téléphone.</strong> Si un tiers accède à votre boîte SMS par SIM-swap ou toute autre compromission hors des systèmes d&apos;Ékié, les retraits qui en résultent sont considérés comme autorisés au titre des présentes Conditions, tant que vous ne nous avez pas notifiés à <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a>.</li>
      </ul>
      <p><strong>Ce dont Ékié est responsable&nbsp;:</strong></p>
      <ul>
        <li><strong>Défauts de vérification côté vendeur.</strong> Si un vendeur prétend avoir remis des biens sans avoir scanné le QR code ni saisi le PIN, et que nous n&apos;avons aucune trace d&apos;une vérification valide dans nos systèmes, nous enquêterons et pourrons vous rembourser&nbsp;; le vendeur ne sera pas payé pour cette commande.</li>
        <li><strong>Erreurs système.</strong> Si une anomalie de nos systèmes entraîne l&apos;acceptation d&apos;un identifiant qui n&apos;aurait pas dû être accepté, nous vous remboursons et assumons la perte.</li>
      </ul>
      <p><strong>Piste d&apos;audit.</strong> Chaque retrait est enregistré avec un horodatage, la méthode de vérification utilisée (scan QR, saisie du PIN dans l&apos;application vendeur, ou saisie du PIN dans le portail vendeur), le compte vendeur qui a confirmé, et les métadonnées techniques dont nous disposons à ce moment. Si vous contestez un retrait, envoyez un e-mail à <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a> dans un délai de <strong>24 heures</strong> après le retrait présumé. Nous partagerons l&apos;enregistrement d&apos;audit concerné et enquêterons de bonne foi.</p>

      <h2>9. Vos obligations</h2>
      <p>Vous vous engagez à ne pas&nbsp;:</p>
      <ul>
        <li>fournir de fausses informations à quelque moment que ce soit&nbsp;;</li>
        <li>utiliser Ékié pour blanchir de l&apos;argent, financer le terrorisme ou contourner des sanctions&nbsp;;</li>
        <li>utiliser Ékié à toute fin illégale selon le droit camerounais ou le droit de votre pays de résidence&nbsp;;</li>
        <li>revendre ou redistribuer nos services sans notre accord écrit&nbsp;;</li>
        <li>tenter de porter atteinte à la sécurité, la disponibilité ou l&apos;intégrité de la plateforme (notamment par scraping, rétro-ingénierie ou injection de code malveillant)&nbsp;;</li>
        <li>initier un chargeback pour une transaction que vous avez autorisée et qui a été honorée — nous considérons ce comportement comme frauduleux et pouvons suspendre le compte et engager un recouvrement.</li>
      </ul>

      <h2>10. Conditions spécifiques aux vendeurs</h2>
      <p>Si vous êtes enregistré·e en tant que vendeur, les conditions supplémentaires suivantes s&apos;appliquent&nbsp;:</p>
      <ul>
        <li>Vous devez compléter le KYC vendeur (immatriculation, pièce d&apos;identité, compte bancaire ou MoMo pour les versements) avant la mise en service.</li>
        <li>Les commandes marketplace ont un <strong>délai de retrait de 48 heures</strong>. Nous envoyons un rappel à mi-parcours (24 heures). Si le·la bénéficiaire n&apos;a pas retiré la commande sous 48 heures, celle-ci est annulée et l&apos;acheteur·se remboursé·e, et votre versement pour cette commande n&apos;a pas lieu.</li>
        <li>Vous devez marquer le retrait via le scan QR de l&apos;application vendeur, la saisie du PIN dans l&apos;application vendeur, ou la saisie du PIN dans le portail web vendeur. Nous traitons l&apos;enregistrement de vérification comme preuve du retrait, et le vendeur qui confirme est réputé reconnaître que les biens corrects ont été remis au porteur de l&apos;identifiant.</li>
        <li>Vous ne devez ni accepter, ni enregistrer, ni faciliter un retrait sans un scan QR ou une saisie de PIN valide sur nos systèmes. Remettre des biens sans vérification est à vos propres risques — vous pourriez ne pas être payé pour cette commande et vous n&apos;aurez aucun recours contre Ékié pour la perte.</li>
        <li>Vous acceptez la grille tarifaire en vigueur au moment de chaque commande. Nous donnons un préavis d&apos;au moins 15 jours pour toute modification de la grille tarifaire.</li>
      </ul>

      <h2>11. Propriété intellectuelle</h2>
      <p>L&apos;ensemble des contenus de la plateforme (marque, logo, textes, graphismes, logiciels, design) appartient à EKIE LTD ou à ses concédants. Vous ne pouvez ni copier, ni modifier, ni redistribuer, ni créer d&apos;œuvres dérivées sans notre autorisation écrite. Vous conservez la propriété de tout contenu que vous publiez sur la plateforme (fiches produit, photos de profil, etc.), mais vous nous accordez une licence mondiale, gratuite et non exclusive d&apos;utilisation de ce contenu aux fins d&apos;exploitation du service.</p>

      <h2>12. Limitation de responsabilité</h2>
      <p>Dans les limites autorisées par le droit camerounais, notre responsabilité totale envers vous au titre des présentes Conditions (contractuelle, délictuelle, légale ou autre) est plafonnée au montant total des frais que vous nous avez versés au cours des douze (12) mois précédant l&apos;événement à l&apos;origine de la réclamation.</p>
      <p>Nous ne sommes pas responsables des dommages indirects, accessoires ou consécutifs, de la perte de profit, de la perte de données ou de la perte d&apos;opportunité, même si nous avions connaissance de leur possibilité. Aucune disposition des présentes Conditions ne limite notre responsabilité en cas de fraude, de faute intentionnelle, ou pour toute responsabilité qui ne peut être exclue selon le droit camerounais.</p>
      <p>Les prestataires partenaires (écoles, hôpitaux, vendeurs marketplace, prestataires de services professionnels) sont des tiers indépendants. Nous ne sommes pas responsables de la qualité, du délai ou de la licéité du service qu&apos;ils vous fournissent&nbsp;; nous sommes responsables de l&apos;exploitation de la couche de paiement et de coordination.</p>

      <h2>13. Indemnisation</h2>
      <p>Vous vous engagez à indemniser et à tenir EKIE LTD, ses dirigeants, employés et partenaires indemnes de toute réclamation, perte ou dépense (y compris les frais juridiques raisonnables) résultant de votre violation des présentes Conditions, de votre usage abusif de la plateforme ou de la violation des droits d&apos;un tiers.</p>

      <h2>14. Suspension et clôture</h2>
      <p>Nous pouvons suspendre ou clôturer votre compte, avec ou sans préavis, si&nbsp;:</p>
      <ul>
        <li>vous enfreignez les présentes Conditions&nbsp;;</li>
        <li>la loi, un régulateur ou un tribunal nous y oblige&nbsp;;</li>
        <li>nous avons des motifs raisonnables de croire que votre compte est utilisé à des fins de fraude, de blanchiment ou d&apos;autres activités illégales&nbsp;;</li>
        <li>votre KYC ou tout autre document requis est incomplet ou incohérent.</li>
      </ul>
      <p>Vous pouvez clôturer votre compte à tout moment en écrivant à <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a>. Les transactions en cours et les versements en attente seront réglés conformément aux présentes Conditions avant la clôture du compte.</p>

      <h2>15. Droit applicable et règlement des différends</h2>
      <p>Les présentes Conditions sont régies par le droit de la <strong>République du Cameroun</strong> et par les instruments <strong>OHADA</strong> applicables. Tout différend né des présentes ou en lien avec celles-ci sera soumis en premier lieu à une médiation de bonne foi. En cas d&apos;échec de la médiation dans un délai de 30 jours, le différend sera porté devant les <strong>tribunaux compétents de Douala</strong>.</p>
      <p>Aucune disposition de cette clause ne limite les droits impératifs que vous détenez en matière de protection des consommateurs selon le droit de votre pays de résidence.</p>

      <h2>16. Modification des Conditions</h2>
      <p>Nous pouvons mettre à jour ces Conditions. La date «&nbsp;dernière mise à jour&nbsp;» en tête indique la version en vigueur. Les modifications substantielles prennent effet 15 jours après notification.</p>

      <h2>17. Contact</h2>
      <ul>
        <li><strong>Général</strong>&nbsp;: <a href="mailto:support@myekie.com" className="text-green font-medium">support@myekie.com</a></li>
        <li><strong>Juridique / protection des données</strong>&nbsp;: <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a></li>
        <li><strong>Sécurité / signalement d&apos;incident</strong>&nbsp;: <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a></li>
      </ul>
    </>
  );

  return (
    <>
      <Nav />
      <article className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <h1 className="font-display text-4xl md:text-5xl font-black text-green mb-2">{t.legal.terms.title}</h1>
          <p className="text-sm text-muted mb-10">{t.legal.terms.lastUpdated}</p>
          <div className="prose-content text-ink/85 leading-relaxed space-y-4
            [&_h2]:font-display [&_h2]:text-xl [&_h2]:text-green [&_h2]:font-bold [&_h2]:mt-8 [&_h2]:mb-3
            [&_p]:text-[15px] [&_p]:leading-relaxed
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5 [&_ul]:text-[15px]
            [&_li]:leading-relaxed
            [&_strong]:font-semibold [&_strong]:text-ink">
            {lang === 'fr' ? fr : en}
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}
