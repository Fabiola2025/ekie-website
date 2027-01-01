'use client';
import { useState } from 'react';
import { useLang } from '@/lib/LanguageProvider';
import { Mail, MessageSquare, Briefcase, GraduationCap, Heart } from 'lucide-react';

const FORM_ENDPOINT = 'https://formsubmit.co/ajax/hello@myekie.com';

async function submitToFormsubmit(payload: Record<string, unknown>): Promise<boolean> {
  try {
    const res = await fetch(FORM_ENDPOINT, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    });
    return res.ok;
  } catch {
    return false;
  }
}

// ============ WAITLIST FORM ============
export function WaitlistForm() {
  const { t } = useLang();
  const [email, setEmail] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async () => {
    if (!email || !email.includes('@')) { alert(t.waitlist.invalidEmail); return; }
    setSubmitting(true);
    await submitToFormsubmit({
      email,
      subject: 'New Ékié Waitlist Signup',
      message: `New waitlist signup: ${email}`,
      _autoresponse:
        "You're on the Ékié waitlist — thank you! We'll let you know the moment you can get started.\n\nWith care,\nThe Ékié Team\nYour world, cared for.\nhttps://myekie.com",
    });
    setSubmitting(false);
    setDone(true);
    setEmail('');
    setTimeout(() => setDone(false), 6000);
  };

  return (
    <div className="bg-white border border-border rounded-2xl p-6 shadow-soft">
      <h3 className="text-green font-bold text-sm mb-1">{t.waitlist.title}</h3>
      <p className="text-muted text-xs mb-4 leading-relaxed">{t.waitlist.sub}</p>
      <div className="flex flex-col sm:flex-row gap-3">
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder={t.waitlist.placeholder}
          className="flex-1 bg-cream border border-border text-ink placeholder-muted rounded-full px-5 py-3 text-sm focus:outline-none focus:border-green focus:bg-white transition-colors"
          onKeyDown={(e) => e.key === 'Enter' && onSubmit()}
        />
        <button
          onClick={onSubmit}
          disabled={submitting}
          className="bg-gold text-green rounded-full px-6 py-3 text-sm font-bold hover:scale-[1.02] active:scale-95 transition-transform disabled:opacity-60"
        >
          {submitting ? '...' : t.waitlist.submit}
        </button>
      </div>
      {done && <p className="text-green text-xs mt-3 font-medium">{t.waitlist.success}</p>}
    </div>
  );
}

// ============ VENDOR APPLICATION FORM ============
export function VendorForm() {
  const { t } = useLang();
  const [form, setForm] = useState({
    name: '', business: '', phone: '', email: '', type: '', city: '', description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async () => {
    if (!form.name || !form.business || !form.phone || !form.email) { alert(t.vendor.required); return; }
    setSubmitting(true);
    await submitToFormsubmit({
      subject: `New Ékié Vendor Application: ${form.business}`,
      ...form,
      _autoresponse:
        "Thank you for applying to sell on Ékié. We've received your application and will review it carefully. If it's a good fit, we'll reach out with next steps.\n\nWith care,\nThe Ékié Team\nYour world, cared for.\nhttps://myekie.com",
    });
    setSubmitting(false);
    setDone(true);
    setForm({ name: '', business: '', phone: '', email: '', type: '', city: '', description: '' });
    setTimeout(() => setDone(false), 8000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-soft border border-border p-8 lg:p-10">
      <div className="flex items-center gap-3 mb-2">
        <Briefcase className="text-green w-6 h-6" />
        <h3 className="font-display text-2xl text-green font-bold">{t.vendor.heading}</h3>
      </div>
      <p className="text-muted text-sm mb-6">{t.vendor.sub}</p>

      <div className="grid sm:grid-cols-2 gap-4">
        <input className="input-base" placeholder={t.vendor.name} value={form.name}
          onChange={e => setForm({...form, name: e.target.value})} />
        <input className="input-base" placeholder={t.vendor.business} value={form.business}
          onChange={e => setForm({...form, business: e.target.value})} />
        <input className="input-base" placeholder={t.vendor.phone} value={form.phone}
          onChange={e => setForm({...form, phone: e.target.value})} />
        <input className="input-base" type="email" placeholder={t.vendor.email} value={form.email}
          onChange={e => setForm({...form, email: e.target.value})} />
        <select className="input-base" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
          {t.vendor.typeOptions.map((o, i) => <option key={i} value={i === 0 ? '' : o}>{o}</option>)}
        </select>
        <input className="input-base" placeholder={t.vendor.city} value={form.city}
          onChange={e => setForm({...form, city: e.target.value})} />
      </div>
      <textarea className="input-base mt-4" placeholder={t.vendor.description}
        value={form.description} onChange={e => setForm({...form, description: e.target.value})} />

      <button onClick={onSubmit} disabled={submitting}
        className="mt-5 w-full sm:w-auto bg-green text-white rounded-full px-8 py-3.5 text-sm font-bold hover:bg-green-2 transition-colors disabled:opacity-60">
        {submitting ? '...' : t.vendor.submit}
      </button>
      {done && <p className="text-green text-sm mt-4 font-medium">{t.vendor.success}</p>}
    </div>
  );
}

// ============ CONTACT FORM ============
export function ContactForm() {
  const { t } = useLang();
  const [form, setForm] = useState({ name: '', email: '', type: '', message: '' });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async () => {
    if (!form.name || !form.email || !form.message) { alert(t.contact.required); return; }
    setSubmitting(true);
    await submitToFormsubmit({
      subject: `Ékié Contact: ${form.type || 'General'} — ${form.name}`,
      ...form,
      _autoresponse:
        "Thanks for reaching out to Ékié. We've received your message and will get back to you shortly.\n\nWith care,\nThe Ékié Team\nYour world, cared for.\nhttps://myekie.com",
    });
    setSubmitting(false);
    setDone(true);
    setForm({ name: '', email: '', type: '', message: '' });
    setTimeout(() => setDone(false), 8000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-soft border border-border p-8 lg:p-10">
      <div className="flex items-center gap-3 mb-2">
        <MessageSquare className="text-green w-6 h-6" />
        <h3 className="font-display text-2xl text-green font-bold">{t.contact.heading}</h3>
      </div>
      <p className="text-muted text-sm mb-6">{t.contact.sub}</p>

      <div className="grid sm:grid-cols-2 gap-4">
        <input className="input-base" placeholder={t.contact.name} value={form.name}
          onChange={e => setForm({...form, name: e.target.value})} />
        <input className="input-base" type="email" placeholder={t.contact.email} value={form.email}
          onChange={e => setForm({...form, email: e.target.value})} />
      </div>
      <select className="input-base mt-4" value={form.type} onChange={e => setForm({...form, type: e.target.value})}>
        {t.contact.typeOptions.map((o, i) => <option key={i} value={i === 0 ? '' : o}>{o}</option>)}
      </select>
      <textarea className="input-base mt-4" placeholder={t.contact.message}
        value={form.message} onChange={e => setForm({...form, message: e.target.value})} />

      <button onClick={onSubmit} disabled={submitting}
        className="mt-5 w-full sm:w-auto bg-green text-white rounded-full px-8 py-3.5 text-sm font-bold hover:bg-green-2 transition-colors disabled:opacity-60">
        {submitting ? '...' : t.contact.submit}
      </button>
      {done && <p className="text-green text-sm mt-4 font-medium">{t.contact.success}</p>}

      <div className="mt-8 pt-6 border-t border-border grid sm:grid-cols-3 gap-4 text-sm">
        <a href="mailto:hello@myekie.com" className="flex items-center gap-2 text-muted hover:text-green transition-colors">
          <Mail className="w-4 h-4" /> hello@myekie.com
        </a>
        <a href="mailto:support@myekie.com" className="flex items-center gap-2 text-muted hover:text-green transition-colors">
          <Mail className="w-4 h-4" /> support@myekie.com
        </a>
        <a href="mailto:partners@myekie.com" className="flex items-center gap-2 text-muted hover:text-green transition-colors">
          <Mail className="w-4 h-4" /> partners@myekie.com
        </a>
      </div>
    </div>
  );
}

// ============ SCHOOL FORM ============
export function SchoolForm() {
  const { t } = useLang();
  // Note: the full school KYC application lives on its own page at
  // /apply-school — multi-step form with document upload. This card
  // on the homepage is now a CTA pointing to it, while still letting
  // schools who just want to send a message use the inline form below
  // (which goes to admin@ via FormSubmit, same as before).
  const [form, setForm] = useState({
    schoolName: '', contactName: '', role: '', location: '',
    email: '', phone: '', students: '', schoolType: '', description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async () => {
    if (!form.schoolName || !form.contactName || !form.email || !form.phone) {
      alert(t.school.required);
      return;
    }
    setSubmitting(true);
    await submitToFormsubmit({
      subject: `New Ékié School Enquiry: ${form.schoolName}`,
      ...form,
      _autoresponse:
        "Thank you for your interest in bringing Ékié to your school. We've received your message.\n\nTo complete the official partner application and upload the required documents, please visit:\nhttps://myekie.com/apply-school\n\nWith care,\nThe Ékié Team\nYour world, cared for.\nhttps://myekie.com",
    });
    setSubmitting(false);
    setDone(true);
    setForm({
      schoolName: '', contactName: '', role: '', location: '',
      email: '', phone: '', students: '', schoolType: '', description: '',
    });
    setTimeout(() => setDone(false), 8000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-soft border border-border p-8 lg:p-10">
      <div className="flex items-center gap-3 mb-2">
        <GraduationCap className="text-green w-6 h-6" />
        <h3 className="font-display text-2xl text-green font-bold">{t.school.heading}</h3>
      </div>
      <p className="text-muted text-sm mb-6">{t.school.sub}</p>

      {/* Primary CTA — full KYC application with document upload. Schools
          who want to officially partner should click this; the inline form
          below stays as a quick-message path for general enquiries. */}
      <a
        href="/apply-school"
        className="block bg-green text-white rounded-2xl p-5 mb-6 hover:bg-green-2 transition-colors group"
      >
        <div className="flex items-center justify-between gap-4">
          <div>
            <div className="font-bold text-base mb-0.5">Ready to partner? Start the full application →</div>
            <div className="text-white/80 text-sm">Multi-step form with document upload. Approved in 3 business days.</div>
          </div>
          <div className="text-2xl group-hover:translate-x-1 transition-transform">→</div>
        </div>
      </a>

      <div className="text-xs text-muted mb-4 uppercase tracking-wide font-semibold">Or send us a quick message</div>

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          className="input-base"
          placeholder={t.school.schoolNamePlaceholder || t.school.schoolName}
          value={form.schoolName}
          onChange={e => setForm({ ...form, schoolName: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.school.contactName}
          value={form.contactName}
          onChange={e => setForm({ ...form, contactName: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.school.role}
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.school.locationPlaceholder || t.school.location}
          value={form.location}
          onChange={e => setForm({ ...form, location: e.target.value })}
        />
        <input
          className="input-base"
          type="email"
          placeholder={t.school.email}
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.school.phonePlaceholder || t.school.phone}
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.school.studentsPlaceholder || t.school.students}
          value={form.students}
          onChange={e => setForm({ ...form, students: e.target.value })}
        />
        <select
          className="input-base"
          value={form.schoolType}
          onChange={e => setForm({ ...form, schoolType: e.target.value })}
        >
          {t.school.typeOptions.map((o: string, i: number) => (
            <option key={i} value={i === 0 ? '' : o}>{o}</option>
          ))}
        </select>
      </div>

      <textarea
        className="input-base mt-4"
        rows={4}
        placeholder={t.school.description}
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <button
        onClick={onSubmit}
        disabled={submitting}
        className="mt-5 w-full sm:w-auto bg-green text-white rounded-full px-8 py-3.5 text-sm font-bold hover:bg-green-2 transition-colors disabled:opacity-60"
      >
        {submitting ? '...' : t.school.submit}
      </button>

      {done && <p className="text-green text-sm mt-4 font-medium">{t.school.success}</p>}
    </div>
  );
}

// ============ HOSPITAL FORM ============
// Mirrors SchoolForm. Hospitals and clinics (public, confessional, private)
// that want Ékié patients/families to settle consultation fees, lab tests
// and admission costs through the platform fill this on the public site,
// then we follow up by email to collect the KYB documents and set up
// the Flutterwave sub-account that routes each payment direct-to-hospital.
export function HospitalForm() {
  const { t, lang } = useLang();
  const [form, setForm] = useState({
    hospitalName: '', contactName: '', role: '', location: '',
    email: '', phone: '', hospitalType: '', services: '', description: '',
  });
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);

  const onSubmit = async () => {
    if (!form.hospitalName || !form.contactName || !form.email || !form.phone) {
      alert(t.hospital.required);
      return;
    }
    setSubmitting(true);
    const delivered=await submitToFormsubmit({
      subject: `New Ékié Hospital Application: ${form.hospitalName}`,
      ...form,
      _autoresponse:
        "Thank you for your interest in bringing Ékié to your facility. We've received your application and will be in touch soon.\n\nWith care,\nThe Ékié Team\nYour world, cared for.\nhttps://myekie.com",
    });
    setSubmitting(false);
    if(!delivered){alert(lang==='fr'?'Envoi impossible. Réessayez.':'Unable to send. Please try again.');return;}
    setDone(true);
    setForm({
      hospitalName: '', contactName: '', role: '', location: '',
      email: '', phone: '', hospitalType: '', services: '', description: '',
    });
    setTimeout(() => setDone(false), 8000);
  };

  return (
    <div className="bg-white rounded-3xl shadow-soft border border-border p-8 lg:p-10">
      <div className="flex items-center gap-3 mb-2">
        <Heart className="text-green w-6 h-6" />
        <h3 className="font-display text-2xl text-green font-bold">{t.hospital.heading}</h3>
      </div>
      <p className="text-muted text-sm mb-6">{t.hospital.sub}</p>
      <aside className="rounded-2xl bg-[#f3f6ed] p-4 mb-5 text-sm text-[#113e32]">
        <strong>{lang==='fr'?'Hôpitaux et pharmacies':'Hospitals and pharmacies'}</strong>
        <p className="mt-2">{lang==='fr'?'Pour inscrire un site, ouvrez Ékié → Santé et famille → Inscription. Ce formulaire sert aux demandes de contact. Aucun renseignement sur un patient, aucune ordonnance.':'To register a branch, open Ékié → Health & family → Apply. This form is for enquiries only. Leave out patient details and prescriptions.'}</p>
      </aside>

      <div className="grid sm:grid-cols-2 gap-4">
        <input
          className="input-base"
          placeholder={t.hospital.hospitalNamePlaceholder || t.hospital.hospitalName}
          value={form.hospitalName}
          onChange={e => setForm({ ...form, hospitalName: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.hospital.contactName}
          value={form.contactName}
          onChange={e => setForm({ ...form, contactName: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.hospital.role}
          value={form.role}
          onChange={e => setForm({ ...form, role: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.hospital.locationPlaceholder || t.hospital.location}
          value={form.location}
          onChange={e => setForm({ ...form, location: e.target.value })}
        />
        <input
          className="input-base"
          type="email"
          placeholder={t.hospital.email}
          value={form.email}
          onChange={e => setForm({ ...form, email: e.target.value })}
        />
        <input
          className="input-base"
          placeholder={t.hospital.phonePlaceholder || t.hospital.phone}
          value={form.phone}
          onChange={e => setForm({ ...form, phone: e.target.value })}
        />
        <select
          className="input-base"
          value={form.hospitalType}
          onChange={e => setForm({ ...form, hospitalType: e.target.value })}
        >
          {t.hospital.typeOptions.map((o: string, i: number) => (
            <option key={i} value={i === 0 ? '' : o}>{o}</option>
          ))}
        </select>
        <input
          className="input-base"
          placeholder={t.hospital.servicesPlaceholder || t.hospital.services}
          value={form.services}
          onChange={e => setForm({ ...form, services: e.target.value })}
        />
      </div>

      <textarea
        className="input-base mt-4"
        rows={4}
        placeholder={t.hospital.description}
        value={form.description}
        onChange={e => setForm({ ...form, description: e.target.value })}
      />

      <button
        onClick={onSubmit}
        disabled={submitting}
        className="mt-5 w-full sm:w-auto bg-green text-white rounded-full px-8 py-3.5 text-sm font-bold hover:bg-green-2 transition-colors disabled:opacity-60"
      >
        {submitting ? '...' : t.hospital.submit}
      </button>

      {done && <p className="text-green text-sm mt-4 font-medium">{t.hospital.success}</p>}
    </div>
  );
}
