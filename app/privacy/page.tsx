'use client';
import ReturnLink from '@/components/ReturnLink';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { useLang } from '@/lib/LanguageProvider';

export default function PrivacyPage() {
  const { lang, t } = useLang();

  const en = (
    <>
      <h2>1. Who this policy covers</h2>
      <p>This policy explains how <strong>EKIE LTD</strong> (operator of the Ékié platform) collects, uses, shares, and protects your personal data when you use our mobile app, website, or admin portal. EKIE LTD is the data controller for the information described here.</p>
      <p>Contact the data-protection point at <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a> for anything in this policy. For emergencies, see the Security section.</p>

      <h2>2. The data we collect</h2>
      <p>We collect only the data we need to operate Ékié safely and lawfully. Grouped by category:</p>
      <p><strong>Account data</strong> (you give us):</p>
      <ul>
        <li>Full name</li>
        <li>Phone number and country code</li>
        <li>Email address</li>
        <li>A PIN (we store a secure hash — we never see the PIN itself)</li>
        <li>Role (buyer / vendor / school admin / platform admin)</li>
        <li>Preferred language (FR or EN)</li>
        <li>Profile photo (optional)</li>
      </ul>
      <p><strong>KYC and verification data</strong> (we collect when the service requires it):</p>
      <ul>
        <li>Government-issued ID (national ID, passport, residence permit)</li>
        <li>Address proof</li>
        <li>For vendors: business registration document, bank or MoMo payout account details, representative&apos;s ID</li>
        <li>Verification is run by our licensed KYC partners: <strong>Akao</strong> (identity) and the payment processors for payer verification.</li>
      </ul>
      <p><strong>Transaction data</strong> (generated as you use the platform):</p>
      <ul>
        <li>Amounts, currencies, timestamps</li>
        <li>Counterparties (which school, which vendor, which beneficiary name and phone)</li>
        <li>Payment method used (Flutterwave card, CinetPay Orange Money, etc.)</li>
        <li>Order and settlement status</li>
        <li>Fees applied</li>
      </ul>
      <p><strong>Device and session data</strong> (automatically):</p>
      <ul>
        <li>IP address, device model, operating system, app version</li>
        <li>Login timestamps, session duration</li>
        <li>Anonymous crash reports and basic analytics (page views, clicks)</li>
        <li>Cookies: session cookies for login persistence; no third-party advertising cookies</li>
      </ul>

      <h2>3. Why we collect it, and the legal basis</h2>
      <table>
        <thead>
          <tr><th>Purpose</th><th>Legal basis</th></tr>
        </thead>
        <tbody>
          <tr><td>Operating the platform, making payments, delivering orders</td><td>Performance of the contract between you and us</td></tr>
          <tr><td>KYC checks, sanctions screening, fraud prevention</td><td>Legal obligation (anti-money-laundering, counter-terrorist financing)</td></tr>
          <tr><td>Keeping accounting records</td><td>Legal obligation (OHADA accounting rules, CEMAC regulations)</td></tr>
          <tr><td>Sending transaction confirmations, receipts, refund notifications</td><td>Performance of the contract</td></tr>
          <tr><td>Product improvement and anonymized analytics</td><td>Our legitimate interest in running a stable, improving service</td></tr>
          <tr><td>Marketing emails or messages (if any)</td><td>Your consent — we ask before sending, and you can withdraw anytime</td></tr>
        </tbody>
      </table>

      <h2>4. Who we share it with</h2>
      <p>We do not sell your personal data. We share it only with the partners we need to deliver the service:</p>
      <table>
        <thead>
          <tr><th>Partner</th><th>What they get</th><th>Why</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Flutterwave</strong></td><td>Payer name, phone, email, amount, payment method</td><td>Processing card and diaspora MoMo payments</td></tr>
          <tr><td><strong>CinetPay</strong></td><td>Payer phone, amount, vendor payout details</td><td>Processing local MoMo payments and vendor payouts</td></tr>
          <tr><td><strong>Africa&apos;s Talking</strong></td><td>Recipient phone, SMS text</td><td>Sending SMS confirmations and OTPs</td></tr>
          <tr><td><strong>AWS SES / Sendgrid</strong></td><td>Recipient email, email body</td><td>Sending transactional emails</td></tr>
          <tr><td><strong>Akao</strong></td><td>ID photo, name, date of birth</td><td>Identity verification</td></tr>
          <tr><td><strong>AWS (eu-west-1)</strong></td><td>All data — stored in the AWS Ireland region</td><td>Hosting and database</td></tr>
          <tr><td><strong>Partner schools / vendors</strong></td><td>Only what they need (student name, order content, pickup person&apos;s name/phone)</td><td>Service delivery</td></tr>
        </tbody>
      </table>
      <p>We may also disclose data where we are legally required to do so — to a regulator, a court, or law-enforcement authority acting under proper authority.</p>

      <h2>5. International transfers</h2>
      <p>Our primary processing happens on AWS in the <strong>EU (Ireland) region (eu-west-1)</strong>. Some partners process data outside Cameroon (Flutterwave in Nigeria, dLocal in Uruguay, Akao in France, Africa&apos;s Talking in Kenya). Each of these transfers is covered by the partner&apos;s own data protection obligations and by the contract between us and that partner.</p>

      <h2>6. How long we keep it</h2>
      <ul>
        <li><strong>Account data</strong>: for as long as your account is open, and for <strong>5 years</strong> after closure.</li>
        <li><strong>KYC data</strong>: <strong>10 years</strong> after the end of the business relationship (as required by the CEMAC anti-money-laundering rules and the Cameroon law on cybersecurity and cybercriminality of 2010).</li>
        <li><strong>Transaction and accounting records</strong>: <strong>10 years</strong> from the end of the relevant financial year (OHADA Uniform Act on General Accounting Law).</li>
        <li><strong>Device and session logs</strong>: <strong>12 months</strong> rolling.</li>
        <li><strong>Support communications</strong>: <strong>3 years</strong>.</li>
        <li><strong>Marketing consents</strong>: until you withdraw them.</li>
      </ul>

      <h2>7. Your rights</h2>
      <p>Under Cameroonian law and relevant international standards, you have the right to:</p>
      <ul>
        <li><strong>Access</strong> the personal data we hold on you;</li>
        <li><strong>Rectify</strong> data that is inaccurate or incomplete;</li>
        <li><strong>Delete</strong> data where we no longer have a legal basis to keep it (the retention periods in section 6 may delay a deletion request for KYC/accounting data);</li>
        <li><strong>Restrict</strong> or <strong>object to</strong> processing in certain cases;</li>
        <li><strong>Portability</strong> — ask for a copy of your account and transaction data in a machine-readable format;</li>
        <li><strong>Withdraw consent</strong> at any time where the processing is based on your consent (for example, marketing messages).</li>
      </ul>
      <p>Send your request to <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a>. We will respond within <strong>30 days</strong>. If we cannot satisfy a request — for example, because a retention obligation prevents deletion — we will explain why.</p>

      <h2>8. Cookies and tracking</h2>
      <p>Our website uses only the cookies and local storage necessary to run it. See our <a href="/cookies" className="text-green font-medium underline">Cookie Policy</a> for the full breakdown. We do not use third-party advertising cookies, cross-site trackers, or fingerprinting.</p>

      <h2>9. Minors</h2>
      <p>Ékié is not for users under <strong>18</strong>. If you believe a minor has created an account or a payment has been made using a minor&apos;s data, contact us at <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a> and we will close the account and delete the data within 7 days.</p>

      <h2>10. Security</h2>
      <p>We protect your data through:</p>
      <ul>
        <li>Encryption in transit (TLS) and at rest (AES-256);</li>
        <li>Secure PIN hashing (bcrypt);</li>
        <li>Role-based access control for internal tools;</li>
        <li>Audit logging of all admin actions;</li>
        <li>Rate limiting and fraud-detection heuristics on critical endpoints;</li>
        <li>Vendor and processor contracts that mandate equivalent safeguards.</li>
      </ul>
      <p>No system is ever 100% secure. If a data breach affects you, we will notify you without undue delay and, in any event, within the time limits required by Cameroonian law.</p>

      <h2>11. Data breach notification</h2>
      <p>If a personal-data breach is likely to result in significant risk to your rights and freedoms, we will notify you by email, SMS, or in-app notification, and we will notify the competent Cameroonian authority where required.</p>

      <h2>12. Changes to this policy</h2>
      <p>We may update this policy. The &ldquo;last updated&rdquo; date at the top shows the version in force. Material changes are notified in advance (at least 15 days) by email or in-app notification.</p>

      <h2>13. Contact</h2>
      <ul>
        <li><strong>Data protection / privacy requests</strong>: <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a></li>
        <li><strong>Security incident</strong>: <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a></li>
      </ul>
    </>
  );

  const fr = (
    <>
      <h2>1. À qui s&apos;adresse cette politique</h2>
      <p>La présente politique explique comment <strong>EKIE LTD</strong> (exploitant de la plateforme Ékié) collecte, utilise, partage et protège vos données personnelles lorsque vous utilisez notre application mobile, notre site web ou notre portail d&apos;administration. EKIE LTD est responsable du traitement des données décrites ici.</p>
      <p>Pour toute question relative à cette politique, contactez le point protection des données à <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a>. Pour les urgences, voir la section Sécurité.</p>

      <h2>2. Les données que nous collectons</h2>
      <p>Nous ne collectons que les données nécessaires au fonctionnement sûr et légal d&apos;Ékié. Par catégorie&nbsp;:</p>
      <p><strong>Données de compte</strong> (vous nous les fournissez)&nbsp;:</p>
      <ul>
        <li>Nom complet</li>
        <li>Numéro de téléphone et indicatif pays</li>
        <li>Adresse e-mail</li>
        <li>Un code PIN (nous stockons un hachage sécurisé — nous ne voyons jamais le PIN lui-même)</li>
        <li>Rôle (acheteur·se / vendeur·se / administrateur·trice école / administrateur·trice plateforme)</li>
        <li>Langue préférée (FR ou EN)</li>
        <li>Photo de profil (facultatif)</li>
      </ul>
      <p><strong>Données KYC et de vérification</strong> (collectées lorsque le service l&apos;exige)&nbsp;:</p>
      <ul>
        <li>Pièce d&apos;identité officielle (CNI, passeport, titre de séjour)</li>
        <li>Justificatif de domicile</li>
        <li>Pour les vendeurs&nbsp;: document d&apos;immatriculation, coordonnées bancaires ou MoMo pour les versements, pièce d&apos;identité du·de la représentant·e</li>
        <li>La vérification est effectuée par nos partenaires KYC agréés&nbsp;: <strong>Akao</strong> (identité) et les processeurs de paiement pour la vérification payeur.</li>
      </ul>
      <p><strong>Données de transaction</strong> (générées lors de votre utilisation)&nbsp;:</p>
      <ul>
        <li>Montants, devises, horodatages</li>
        <li>Contreparties (quelle école, quel vendeur, quel·le bénéficiaire et numéro)</li>
        <li>Moyen de paiement utilisé (carte Flutterwave, Orange Money CinetPay, etc.)</li>
        <li>Statut de la commande et du règlement</li>
        <li>Frais appliqués</li>
      </ul>
      <p><strong>Données appareil et session</strong> (automatiquement)&nbsp;:</p>
      <ul>
        <li>Adresse IP, modèle d&apos;appareil, système d&apos;exploitation, version de l&apos;app</li>
        <li>Horodatages de connexion, durée de session</li>
        <li>Rapports de plantage anonymisés et analyses basiques (vues de pages, clics)</li>
        <li>Cookies&nbsp;: cookies de session pour maintenir la connexion&nbsp;; aucun cookie publicitaire tiers</li>
      </ul>

      <h2>3. Pourquoi nous collectons, et la base légale</h2>
      <table>
        <thead>
          <tr><th>Finalité</th><th>Base légale</th></tr>
        </thead>
        <tbody>
          <tr><td>Exploitation de la plateforme, exécution des paiements, livraison des commandes</td><td>Exécution du contrat entre vous et nous</td></tr>
          <tr><td>Vérifications KYC, filtrage sanctions, prévention de la fraude</td><td>Obligation légale (lutte anti-blanchiment, lutte contre le financement du terrorisme)</td></tr>
          <tr><td>Tenue de la comptabilité</td><td>Obligation légale (droit comptable OHADA, réglementation CEMAC)</td></tr>
          <tr><td>Envoi des confirmations de transaction, reçus, notifications de remboursement</td><td>Exécution du contrat</td></tr>
          <tr><td>Amélioration du produit et analyses anonymisées</td><td>Notre intérêt légitime à exploiter un service stable et amélioré</td></tr>
          <tr><td>E-mails ou messages marketing (le cas échéant)</td><td>Votre consentement — nous demandons avant d&apos;envoyer, et vous pouvez le retirer à tout moment</td></tr>
        </tbody>
      </table>

      <h2>4. Avec qui nous partageons</h2>
      <p>Nous ne vendons pas vos données personnelles. Nous ne les partageons qu&apos;avec les partenaires nécessaires à la prestation du service&nbsp;:</p>
      <table>
        <thead>
          <tr><th>Partenaire</th><th>Ce qu&apos;il reçoit</th><th>Pourquoi</th></tr>
        </thead>
        <tbody>
          <tr><td><strong>Flutterwave</strong></td><td>Nom, téléphone, e-mail du payeur, montant, moyen de paiement</td><td>Traitement des paiements carte et MoMo diaspora</td></tr>
          <tr><td><strong>CinetPay</strong></td><td>Téléphone du payeur, montant, coordonnées de versement vendeur</td><td>Traitement des paiements MoMo locaux et versements aux vendeurs</td></tr>
          <tr><td><strong>Africa&apos;s Talking</strong></td><td>Téléphone destinataire, texte du SMS</td><td>Envoi des confirmations SMS et OTP</td></tr>
          <tr><td><strong>AWS SES / Sendgrid</strong></td><td>E-mail destinataire, corps de l&apos;e-mail</td><td>Envoi des e-mails transactionnels</td></tr>
          <tr><td><strong>Akao</strong></td><td>Photo d&apos;identité, nom, date de naissance</td><td>Vérification d&apos;identité</td></tr>
          <tr><td><strong>AWS (eu-west-1)</strong></td><td>L&apos;ensemble des données — stockées dans la région AWS Irlande</td><td>Hébergement et base de données</td></tr>
          <tr><td><strong>Écoles / vendeurs partenaires</strong></td><td>Uniquement ce dont ils ont besoin (nom de l&apos;élève, contenu de la commande, nom/téléphone de la personne qui retire)</td><td>Prestation du service</td></tr>
        </tbody>
      </table>
      <p>Nous pouvons également divulguer vos données lorsque la loi nous y oblige — à un régulateur, un tribunal ou une autorité répressive agissant dans le cadre de ses prérogatives.</p>

      <h2>5. Transferts internationaux</h2>
      <p>Notre traitement principal se fait sur AWS en <strong>région UE (Irlande) (eu-west-1)</strong>. Certains partenaires traitent des données hors Cameroun (Flutterwave au Nigeria, dLocal en Uruguay, Akao en France, Africa&apos;s Talking au Kenya). Chacun de ces transferts est couvert par les obligations propres de protection des données du partenaire et par le contrat conclu entre nous.</p>

      <h2>6. Durées de conservation</h2>
      <ul>
        <li><strong>Données de compte</strong>&nbsp;: pendant toute la durée du compte, puis <strong>5 ans</strong> après clôture.</li>
        <li><strong>Données KYC</strong>&nbsp;: <strong>10 ans</strong> après la fin de la relation d&apos;affaires (conformément aux règles CEMAC anti-blanchiment et à la loi camerounaise de 2010 sur la cybersécurité et la cybercriminalité).</li>
        <li><strong>Données transactionnelles et comptables</strong>&nbsp;: <strong>10 ans</strong> à compter de la clôture de l&apos;exercice concerné (Acte Uniforme OHADA relatif au Droit Comptable).</li>
        <li><strong>Journaux appareil et session</strong>&nbsp;: <strong>12 mois</strong> glissants.</li>
        <li><strong>Communications support</strong>&nbsp;: <strong>3 ans</strong>.</li>
        <li><strong>Consentements marketing</strong>&nbsp;: jusqu&apos;à retrait.</li>
      </ul>

      <h2>7. Vos droits</h2>
      <p>Conformément au droit camerounais et aux standards internationaux applicables, vous disposez des droits suivants&nbsp;:</p>
      <ul>
        <li><strong>Accès</strong> aux données personnelles que nous détenons sur vous&nbsp;;</li>
        <li><strong>Rectification</strong> des données inexactes ou incomplètes&nbsp;;</li>
        <li><strong>Effacement</strong> des données lorsque nous n&apos;avons plus de base légale pour les conserver (les durées de conservation en section 6 peuvent retarder une demande d&apos;effacement pour les données KYC/comptables)&nbsp;;</li>
        <li><strong>Limitation</strong> ou <strong>opposition</strong> au traitement dans certains cas&nbsp;;</li>
        <li><strong>Portabilité</strong> — demande d&apos;une copie de vos données de compte et transactionnelles dans un format lisible par machine&nbsp;;</li>
        <li><strong>Retrait du consentement</strong> à tout moment lorsque le traitement repose sur votre consentement (par exemple, les messages marketing).</li>
      </ul>
      <p>Adressez votre demande à <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a>. Nous répondrons dans un délai de <strong>30 jours</strong>. Si nous ne pouvons satisfaire une demande — par exemple parce qu&apos;une obligation de conservation l&apos;empêche — nous vous l&apos;expliquerons.</p>

      <h2>8. Cookies et traçage</h2>
      <p>Notre site web n&apos;utilise que les cookies et le stockage local nécessaires à son fonctionnement. Voir notre <a href="/cookies" className="text-green font-medium underline">Politique de Cookies</a> pour le détail complet. Nous n&apos;utilisons aucun cookie publicitaire tiers, aucun traceur inter-sites, ni empreinte numérique (fingerprinting).</p>

      <h2>9. Mineurs</h2>
      <p>Ékié n&apos;est pas destiné aux utilisateur·trices de moins de <strong>18 ans</strong>. Si vous pensez qu&apos;un·e mineur·e a créé un compte ou qu&apos;un paiement a été effectué avec les données d&apos;un·e mineur·e, contactez-nous à <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a> et nous clôturerons le compte et supprimerons les données sous 7 jours.</p>

      <h2>10. Sécurité</h2>
      <p>Nous protégeons vos données par&nbsp;:</p>
      <ul>
        <li>Le chiffrement en transit (TLS) et au repos (AES-256)&nbsp;;</li>
        <li>Un hachage sécurisé du PIN (bcrypt)&nbsp;;</li>
        <li>Un contrôle d&apos;accès par rôle pour les outils internes&nbsp;;</li>
        <li>Une journalisation d&apos;audit de toutes les actions administratives&nbsp;;</li>
        <li>Une limitation de débit et des heuristiques de détection de fraude sur les endpoints critiques&nbsp;;</li>
        <li>Des contrats avec nos vendeurs et processeurs imposant des protections équivalentes.</li>
      </ul>
      <p>Aucun système n&apos;est totalement sûr. En cas de violation de données vous concernant, nous vous informerons sans délai excessif et, en tout état de cause, dans les délais requis par le droit camerounais.</p>

      <h2>11. Notification de violation de données</h2>
      <p>Si une violation de données personnelles est susceptible de présenter un risque significatif pour vos droits et libertés, nous vous notifierons par e-mail, SMS ou notification in-app, et nous notifierons l&apos;autorité camerounaise compétente lorsque requis.</p>

      <h2>12. Modification de cette politique</h2>
      <p>Nous pouvons mettre à jour cette politique. La date «&nbsp;dernière mise à jour&nbsp;» en tête indique la version en vigueur. Les modifications substantielles sont notifiées à l&apos;avance (au moins 15 jours) par e-mail ou notification in-app.</p>

      <h2>13. Contact</h2>
      <ul>
        <li><strong>Protection des données / demandes de confidentialité</strong>&nbsp;: <a href="mailto:legal@myekie.com" className="text-green font-medium">legal@myekie.com</a></li>
        <li><strong>Incident de sécurité</strong>&nbsp;: <a href="mailto:security@myekie.com" className="text-green font-medium">security@myekie.com</a></li>
      </ul>
    </>
  );

  return (
    <>
      <Nav />
      <article className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <ReturnLink/>
          <h1 className="font-display text-4xl md:text-5xl font-black text-green mb-2">{t.legal.privacy.title}</h1>
          <p className="text-sm text-muted mb-10">{t.legal.privacy.lastUpdated}</p>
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
