'use client';

// app/apply-school/page.tsx — School KYC application form.
//
// 6-step flow: Basics → Contact → Location → Documents → References → Review.
// Documents upload inline (one request per file) so the school can submit
// partial applications and come back later. The uploadToken returned by
// /api/schools/apply stays valid for 7 days.
//
// Calls:
//   POST /api/schools/apply                     — creates draft, returns {applicationId, uploadToken, docSpec}
//   POST /api/schools/applications/:id/upload-doc  — per document (multipart)
//   POST /api/schools/applications/:id/submit   — finalize (checks required docs server-side)

import { API_BASE as ekieOrigin } from '@/lib/api-origin';
import { useState } from 'react';
import { useRouter } from 'next/navigation';
import ReturnLink from '@/components/ReturnLink';
import Nav from '@/components/Nav';
import Footer from '@/components/Footer';
import { GraduationCap, Upload, Check, X, FileText, Image as ImageIcon, Loader2, ArrowRight, ArrowLeft } from 'lucide-react';

const API_URL = ekieOrigin;

interface DocSpec {
  required: boolean;
  array: boolean;
  label: string;
}

// Kept in sync with DOC_SPEC on the server (src/routes/schoolApplications.js).
const DOC_SPEC: Record<string, DocSpec> = {
  ministry_accreditation: { required: true,  array: false, label: 'Ministry accreditation certificate (MINEDUB / MINESEC / MINESUP)' },
  rccm:                   { required: true,  array: false, label: 'RCCM / business registration' },
  niu:                    { required: true,  array: false, label: 'NIU (Tax ID)' },
  director_id:            { required: true,  array: false, label: "Principal / Director's ID (CNI or passport)" },
  address_proof:          { required: true,  array: false, label: 'Proof of address (utility bill, lease, or landlord attestation)' },
  bank_proof:             { required: true,  array: false, label: 'Bank account statement OR MoMo proof (in the school\'s legal name)' },
  fee_structure:          { required: true,  array: false, label: 'Fee structure document (what parents actually pay)' },
  school_photos:          { required: true,  array: true,  label: 'School photos (exterior with signage + 2-3 classrooms + office)' },
  director_designation:   { required: false, array: false, label: 'Director appointment letter (optional)' },
  diocese_letter:         { required: false, array: false, label: 'Diocese / denomination letter (confessional schools only)' },
};

type DocValue = string | string[] | null;

const SCHOOL_TYPES = [
  { value: 'nursery', label: 'Nursery school' },
  { value: 'primary', label: 'Primary school' },
  { value: 'secondary', label: 'Secondary / High school' },
  { value: 'vocational', label: 'Vocational / HND institution' },
  { value: 'university', label: 'University' },
  { value: 'other', label: 'Other' },
];

export default function ApplySchoolPage() {
  const router = useRouter();

  const [step, setStep] = useState<1 | 2 | 3 | 4 | 5 | 6>(1);
  const [submitting, setSubmitting] = useState(false);
  const [done, setDone] = useState(false);
  const [error, setError] = useState<string | null>(null);

  // Basics
  const [form, setForm] = useState({
    school_name: '',
    school_type: '',
    students_count: '',
    description: '',
    contact_name: '',
    contact_role: '',
    contact_email: '',
    contact_phone: '',
    city: '',
    quartier: '',
    address: '',
  });

  const [parentRefs, setParentRefs] = useState<Array<{ name: string; phone: string }>>([
    { name: '', phone: '' },
    { name: '', phone: '' },
  ]);

  // After step 3 we create the draft application and get an upload token.
  const [appId, setAppId] = useState<string | null>(null);
  const [uploadToken, setUploadToken] = useState<string | null>(null);

  // Documents already uploaded. Key is doc_type. Value is URL (string) or string[] for arrays.
  const [docs, setDocs] = useState<Record<string, DocValue>>({});
  const [uploadingKey, setUploadingKey] = useState<string | null>(null);

  // ─── draft creation (end of step 3) ───
  async function createDraft() {
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/schools/apply`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          school_name: form.school_name,
          school_type: form.school_type,
          students_count: form.students_count ? parseInt(form.students_count, 10) : null,
          description: form.description,
          contact_name: form.contact_name,
          contact_role: form.contact_role,
          contact_email: form.contact_email,
          contact_phone: form.contact_phone,
          city: form.city,
          quartier: form.quartier,
          address: form.address,
          parent_references: parentRefs.filter(r => r.name || r.phone),
          source: 'website',
        }),
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Could not save your application.');
      setAppId(data.applicationId);
      setUploadToken(data.uploadToken);
      setStep(4);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not save your application.');
    } finally {
      setSubmitting(false);
    }
  }

  // ─── per-doc upload ───
  async function uploadOne(docType: string, file: File) {
    if (!appId || !uploadToken) return;
    setUploadingKey(docType);
    setError(null);
    try {
      const fd = new FormData();
      fd.append('doc_type', docType);
      fd.append('upload_token', uploadToken);
      fd.append('file', file);
      const res = await fetch(`${API_URL}/api/schools/applications/${appId}/upload-doc`, {
        method: 'POST',
        body: fd,
      });
      const data = await res.json();
      if (!data.success) throw new Error(data.message || 'Upload failed.');
      setDocs(data.documents || {});
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Upload failed.');
    } finally {
      setUploadingKey(null);
    }
  }

  // ─── final submit ───
  async function submitApplication() {
    if (!appId || !uploadToken) return;
    setSubmitting(true);
    setError(null);
    try {
      const res = await fetch(`${API_URL}/api/schools/applications/${appId}/submit`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ upload_token: uploadToken }),
      });
      const data = await res.json();
      if (!data.success) {
        throw new Error(
          data.missing && data.missing.length > 0
            ? `Please upload these before submitting:\n• ${data.missing.join('\n• ')}`
            : (data.message || 'Could not submit application.')
        );
      }
      setDone(true);
    } catch (e) {
      setError(e instanceof Error ? e.message : 'Could not submit application.');
    } finally {
      setSubmitting(false);
    }
  }

  // ─── step 1 validation ───
  const canAdvance1 = form.school_name && form.school_type;
  const canAdvance2 = form.contact_name && form.contact_email && form.contact_phone;
  const canAdvance3 = form.city;

  if (done) {
    return (
      <>
        <Nav />
        <article className="pt-32 pb-24 bg-cream min-h-screen">
          <div className="max-w-2xl mx-auto px-6 lg:px-10">
            <div className="bg-white rounded-3xl shadow-soft border border-border p-10 text-center">
              <div className="w-16 h-16 mx-auto bg-green/10 rounded-full flex items-center justify-center mb-6">
                <Check className="w-8 h-8 text-green" strokeWidth={2.5} />
              </div>
              <ReturnLink/>
          <h1 className="font-display text-3xl font-black text-green mb-3">Application submitted</h1>
              <p className="text-ink/80 mb-6 leading-relaxed">
                Thank you, <strong>{form.school_name}</strong>. We have received your application and all the documents you uploaded.
                Our team will review within <strong>3 business days</strong> and get in touch at <a href={`mailto:${form.contact_email}`} className="text-green font-medium underline">{form.contact_email}</a>.
              </p>
              <p className="text-sm text-muted mb-8">
                If approved, we will walk you through setting up your fee structure, onboarding parents, and your Ékié dashboard login.
                If we need more information, we will reach out.
              </p>
              <button
                onClick={() => router.push('/')}
                className="bg-green text-white rounded-full px-8 py-3 text-sm font-bold hover:bg-green-2"
              >
                Return home
              </button>
            </div>
          </div>
        </article>
        <Footer />
      </>
    );
  }

  return (
    <>
      <Nav />
      <article className="pt-32 pb-24 bg-cream min-h-screen">
        <div className="max-w-3xl mx-auto px-6 lg:px-10">
          <div className="mb-8">
            <ReturnLink/>
          <h1 className="font-display text-4xl md:text-5xl font-black text-green mb-2 flex items-center gap-3">
              <GraduationCap className="w-10 h-10" /> Partner with Ékié
            </h1>
            <p className="text-ink/80 leading-relaxed">
              Apply to accept school fee payments from parents through Ékié. Our team reviews every application to protect families from unauthorized collections.
            </p>
          </div>

          {/* Progress */}
          <div className="flex items-center gap-2 mb-8">
            {[1, 2, 3, 4, 5, 6].map(n => (
              <div
                key={n}
                className={`flex-1 h-2 rounded-full ${n <= step ? 'bg-green' : 'bg-border'}`}
              />
            ))}
          </div>
          <div className="text-sm text-muted mb-6">
            Step {step} of 6 — {['School basics', 'Contact person', 'Location', 'Documents', 'Parent references', 'Review & submit'][step - 1]}
          </div>

          <div className="bg-white rounded-3xl shadow-soft border border-border p-8 lg:p-10">
            {error && (
              <div className="mb-5 bg-red-50 border border-red-200 rounded-xl p-4 text-sm text-red-800 whitespace-pre-wrap">
                {error}
              </div>
            )}

            {/* ─── STEP 1 — Basics ─── */}
            {step === 1 && (
              <div className="space-y-4">
                <h2 className="font-display text-xl text-green font-bold mb-4">About the school</h2>
                <Field label="School name *" required>
                  <input className="input-base" placeholder="e.g. Collège Vogt"
                    value={form.school_name} onChange={e => setForm({ ...form, school_name: e.target.value })} />
                </Field>
                <Field label="School type *" required>
                  <select className="input-base"
                    value={form.school_type} onChange={e => setForm({ ...form, school_type: e.target.value })}>
                    <option value="">Select type...</option>
                    {SCHOOL_TYPES.map(t => <option key={t.value} value={t.value}>{t.label}</option>)}
                  </select>
                </Field>
                <Field label="Approximate student count">
                  <input className="input-base" placeholder="e.g. 450" type="number"
                    value={form.students_count} onChange={e => setForm({ ...form, students_count: e.target.value })} />
                </Field>
                <Field label="Tell us anything we should know">
                  <textarea className="input-base" rows={3} placeholder="Current payment method, fee collection timeline, specific needs..."
                    value={form.description} onChange={e => setForm({ ...form, description: e.target.value })} />
                </Field>
              </div>
            )}

            {/* ─── STEP 2 — Contact ─── */}
            {step === 2 && (
              <div className="space-y-4">
                <h2 className="font-display text-xl text-green font-bold mb-4">Who is applying?</h2>
                <Field label="Full name *" required>
                  <input className="input-base" placeholder="e.g. Marie Mbarga"
                    value={form.contact_name} onChange={e => setForm({ ...form, contact_name: e.target.value })} />
                </Field>
                <Field label="Role">
                  <input className="input-base" placeholder="e.g. Principal, Bursar, Administrator"
                    value={form.contact_role} onChange={e => setForm({ ...form, contact_role: e.target.value })} />
                </Field>
                <Field label="Email *" required>
                  <input className="input-base" type="email" placeholder="director@school.cm"
                    value={form.contact_email} onChange={e => setForm({ ...form, contact_email: e.target.value })} />
                </Field>
                <Field label="Phone (WhatsApp if possible) *" required>
                  <input className="input-base" placeholder="+237 6XX XX XX XX"
                    value={form.contact_phone} onChange={e => setForm({ ...form, contact_phone: e.target.value })} />
                </Field>
              </div>
            )}

            {/* ─── STEP 3 — Location ─── */}
            {step === 3 && (
              <div className="space-y-4">
                <h2 className="font-display text-xl text-green font-bold mb-4">Where is the school?</h2>
                <Field label="City *" required>
                  <input className="input-base" placeholder="e.g. Yaoundé"
                    value={form.city} onChange={e => setForm({ ...form, city: e.target.value })} />
                </Field>
                <Field label="Quartier / Neighborhood">
                  <input className="input-base" placeholder="e.g. Nlongkak, Bonanjo"
                    value={form.quartier} onChange={e => setForm({ ...form, quartier: e.target.value })} />
                </Field>
                <Field label="Full street address">
                  <input className="input-base" placeholder="Street address, landmark..."
                    value={form.address} onChange={e => setForm({ ...form, address: e.target.value })} />
                </Field>
              </div>
            )}

            {/* ─── STEP 4 — Documents ─── */}
            {step === 4 && appId && (
              <div className="space-y-5">
                <h2 className="font-display text-xl text-green font-bold mb-1">Required documents</h2>
                <p className="text-sm text-muted mb-5">
                  Upload each document below. PDF, JPG, PNG — up to 16 MB each. You can come back and upload more later using the link we email you.
                </p>
                {Object.entries(DOC_SPEC).map(([key, spec]) => (
                  <DocUploadRow
                    key={key}
                    docKey={key}
                    spec={spec}
                    uploaded={docs[key]}
                    uploading={uploadingKey === key}
                    onSelect={(file) => uploadOne(key, file)}
                  />
                ))}
              </div>
            )}

            {/* ─── STEP 5 — Parent references ─── */}
            {step === 5 && (
              <div className="space-y-4">
                <h2 className="font-display text-xl text-green font-bold mb-1">Parent references</h2>
                <p className="text-sm text-muted mb-5">
                  Give us 2 parents whose children are currently enrolled. Our Country Ops team will call one to confirm the school is real and operating. Their names and phone numbers are used ONLY for this verification call.
                </p>
                {parentRefs.map((ref, i) => (
                  <div key={i} className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                    <input className="input-base" placeholder={`Parent ${i + 1} name`}
                      value={ref.name}
                      onChange={e => {
                        const next = [...parentRefs]; next[i].name = e.target.value; setParentRefs(next);
                      }} />
                    <input className="input-base" placeholder={`Parent ${i + 1} phone (+237...)`}
                      value={ref.phone}
                      onChange={e => {
                        const next = [...parentRefs]; next[i].phone = e.target.value; setParentRefs(next);
                      }} />
                  </div>
                ))}
              </div>
            )}

            {/* ─── STEP 6 — Review ─── */}
            {step === 6 && (
              <div className="space-y-5">
                <h2 className="font-display text-xl text-green font-bold mb-3">Review your application</h2>
                <ReviewRow label="School" value={`${form.school_name} (${SCHOOL_TYPES.find(t => t.value === form.school_type)?.label || form.school_type})`} />
                <ReviewRow label="Students" value={form.students_count || '—'} />
                <ReviewRow label="Contact" value={`${form.contact_name}${form.contact_role ? `, ${form.contact_role}` : ''}`} />
                <ReviewRow label="Email" value={form.contact_email} />
                <ReviewRow label="Phone" value={form.contact_phone} />
                <ReviewRow label="Location" value={[form.city, form.quartier, form.address].filter(Boolean).join(' · ')} />
                <ReviewRow label="Parent references" value={parentRefs.filter(r => r.name || r.phone).map(r => `${r.name || '—'} / ${r.phone || '—'}`).join('  ·  ') || 'None provided'} />
                <ReviewRow
                  label="Documents"
                  value={
                    <div className="space-y-1 text-sm">
                      {Object.entries(DOC_SPEC).map(([key, spec]) => {
                        const v = docs[key];
                        const count = spec.array ? (Array.isArray(v) ? v.length : 0) : (v ? 1 : 0);
                        const ok = spec.array ? count > 0 : !!v;
                        return (
                          <div key={key} className="flex items-center gap-2">
                            {ok
                              ? <Check className="w-4 h-4 text-green" strokeWidth={2.5} />
                              : <X className={`w-4 h-4 ${spec.required ? 'text-red-600' : 'text-muted'}`} strokeWidth={2.5} />}
                            <span className={ok ? 'text-ink' : (spec.required ? 'text-red-700' : 'text-muted')}>
                              {spec.label} {spec.array && count > 0 ? `(${count})` : ''}
                              {!spec.required && !ok && ' (optional)'}
                            </span>
                          </div>
                        );
                      })}
                    </div>
                  }
                />
                <p className="text-xs text-muted border-t border-border pt-4 mt-4">
                  By submitting you confirm the information and documents you have provided are accurate and that you have the authority to apply on behalf of {form.school_name}.
                </p>
              </div>
            )}

            {/* ─── Nav buttons ─── */}
            <div className="flex items-center justify-between mt-8 pt-6 border-t border-border">
              <button
                type="button"
                onClick={() => setStep((s) => Math.max(1, s - 1) as 1 | 2 | 3 | 4 | 5 | 6)}
                disabled={step === 1 || submitting}
                className="flex items-center gap-1 text-sm text-muted hover:text-ink disabled:opacity-30"
              >
                <ArrowLeft className="w-4 h-4" /> Back
              </button>

              {step < 3 && (
                <button
                  onClick={() => setStep((s) => (s + 1) as 1 | 2 | 3 | 4 | 5 | 6)}
                  disabled={(step === 1 && !canAdvance1) || (step === 2 && !canAdvance2)}
                  className="bg-green text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-green-2 disabled:opacity-40 flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {step === 3 && !appId && (
                <button
                  onClick={createDraft}
                  disabled={!canAdvance3 || submitting}
                  className="bg-green text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-green-2 disabled:opacity-40 flex items-center gap-2"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <ArrowRight className="w-4 h-4" />}
                  {submitting ? 'Saving...' : 'Continue to documents'}
                </button>
              )}
              {step === 4 && (
                <button
                  onClick={() => setStep(5)}
                  className="bg-green text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-green-2 flex items-center gap-2"
                >
                  Continue <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {step === 5 && (
                <button
                  onClick={() => setStep(6)}
                  className="bg-green text-white rounded-full px-6 py-3 text-sm font-bold hover:bg-green-2 flex items-center gap-2"
                >
                  Review <ArrowRight className="w-4 h-4" />
                </button>
              )}
              {step === 6 && (
                <button
                  onClick={submitApplication}
                  disabled={submitting}
                  className="bg-green text-white rounded-full px-8 py-3 text-sm font-bold hover:bg-green-2 disabled:opacity-40 flex items-center gap-2"
                >
                  {submitting ? <Loader2 className="w-4 h-4 animate-spin" /> : <Check className="w-4 h-4" />}
                  {submitting ? 'Submitting...' : 'Submit application'}
                </button>
              )}
            </div>
          </div>
        </div>
      </article>
      <Footer />
    </>
  );
}

// ─── little helpers ───────────────────────────────────────────────────────
function Field({ label, required: _required, children }: { label: string; required?: boolean; children: React.ReactNode }) {
  return (
    <div>
      <label className="block text-xs text-ink/70 font-semibold mb-1.5 uppercase tracking-wide">{label}</label>
      {children}
    </div>
  );
}

function ReviewRow({ label, value }: { label: string; value: React.ReactNode }) {
  return (
    <div className="flex items-start gap-4 text-sm">
      <div className="w-32 shrink-0 text-xs text-muted font-semibold uppercase tracking-wide pt-0.5">{label}</div>
      <div className="flex-1 text-ink">{value}</div>
    </div>
  );
}

function DocUploadRow({
  docKey, spec, uploaded, uploading, onSelect,
}: {
  docKey: string;
  spec: DocSpec;
  uploaded: DocValue | undefined;
  uploading: boolean;
  onSelect: (file: File) => void;
}) {
  const isUploaded = spec.array
    ? Array.isArray(uploaded) && uploaded.length > 0
    : !!uploaded;
  const count = spec.array ? (Array.isArray(uploaded) ? uploaded.length : 0) : 0;

  return (
    <div className="flex items-start gap-3 border border-border rounded-xl p-4 hover:border-green/40 transition-colors">
      <div className="pt-0.5">
        {isUploaded
          ? <div className="w-6 h-6 rounded-full bg-green text-white flex items-center justify-center"><Check className="w-3.5 h-3.5" strokeWidth={3} /></div>
          : <div className={`w-6 h-6 rounded-full border-2 ${spec.required ? 'border-red-400' : 'border-border'}`} />
        }
      </div>
      <div className="flex-1">
        <div className="text-sm font-semibold text-ink">
          {spec.label}
          {spec.required && <span className="text-red-600 ml-1">*</span>}
          {spec.array && count > 0 && <span className="text-xs text-green ml-2">({count} uploaded)</span>}
        </div>
        {!isUploaded && !spec.required && (
          <div className="text-xs text-muted mt-0.5">Optional — only if it applies to your school.</div>
        )}
      </div>
      <label className="shrink-0 cursor-pointer">
        <input
          type="file"
          className="hidden"
          accept="image/*,application/pdf"
          onChange={(e) => {
            const f = e.target.files?.[0];
            if (f) onSelect(f);
            e.target.value = ''; // allow re-selecting the same file
          }}
          disabled={uploading}
        />
        <div className={`flex items-center gap-1.5 text-xs font-semibold px-3 py-2 rounded-lg border ${uploading ? 'bg-gray-100 text-gray-400' : 'bg-white border-green text-green hover:bg-green/5'}`}>
          {uploading
            ? <><Loader2 className="w-3.5 h-3.5 animate-spin" /> Uploading...</>
            : (isUploaded
              ? (spec.array ? <><Upload className="w-3.5 h-3.5" /> Add another</> : <><Upload className="w-3.5 h-3.5" /> Replace</>)
              : <><Upload className="w-3.5 h-3.5" /> Upload</>)}
        </div>
      </label>
    </div>
  );
}
