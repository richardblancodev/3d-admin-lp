import { useEffect, useState } from 'react';
import { CheckCircle2, FileText, Instagram, Mail, MessageSquare, Send } from 'lucide-react';
import { INSTAGRAM_HANDLE, INSTAGRAM_URL, SUPPORT_EMAIL } from '../data/content';

export default function SupportForms({ copy, activeFormTab, setActiveFormTab }) {
  const s = copy.support;
  const [pqrsType, setPqrsType] = useState(s.fields.pqrsTypes[0]);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [workshop, setWorkshop] = useState('');
  const [phone, setPhone] = useState('');
  const [reference, setReference] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);

  useEffect(() => {
    setPqrsType(s.fields.pqrsTypes[0]);
  }, [s.fields.pqrsTypes]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);

    const isPqrs = activeFormTab === 'pqrs';
    const fullSubject = isPqrs
      ? `[3D Admin PQRS - ${pqrsType}] ${subject || name}`
      : `[3D Admin Contacto] ${subject || name}`;

    const payload = {
      _subject: fullSubject,
      _template: 'table',
      _captcha: 'false',
      tipo_formulario: isPqrs ? `PQRS (${pqrsType})` : 'Contacto',
      nombre: name,
      correo: email,
      taller_empresa: workshop || 'N/A',
      ...(isPqrs && {
        telefono: phone || 'N/A',
        referencia_pago: reference || 'N/A',
      }),
      asunto: subject,
      mensaje: message,
    };

    try {
      const res = await fetch(`https://formsubmit.co/ajax/${SUPPORT_EMAIL}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          Accept: 'application/json',
        },
        body: JSON.stringify(payload),
      });

      if (!res.ok) throw new Error('FormSubmit failed');
      setSubmitted(true);
    } catch {
      // Fallback to mailto if network or FormSubmit is blocked
      const bodyLines = [
        `${s.fields.name}: ${name}`,
        `${s.fields.email}: ${email}`,
        workshop ? `${s.fields.workshop}: ${workshop}` : '',
        isPqrs && phone ? `${s.fields.phone}: ${phone}` : '',
        isPqrs && reference ? `${s.fields.reference}: ${reference}` : '',
        '',
        message,
      ]
        .filter(Boolean)
        .join('\n');

      window.location.href = `mailto:${SUPPORT_EMAIL}?subject=${encodeURIComponent(
        fullSubject
      )}&body=${encodeURIComponent(bodyLines)}`;
      setSubmitted(true);
    } finally {
      setSubmitting(false);
    }
  };

  const resetForm = () => {
    setSubmitted(false);
    setSubject('');
    setMessage('');
    setReference('');
  };

  return (
    <section id="contacto" className="py-20 md:py-28 bg-white border-t border-[#e2e8f0]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ebf3fa] text-[#005691] mb-4">
            <Mail className="w-3.5 h-3.5" />
            {s.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-3">
            {s.title}
          </h2>
          <p className="text-base text-[#4a5568] leading-relaxed mb-5">{s.subtitle}</p>

          <div className="flex flex-wrap items-center justify-center gap-2.5">
            <a
              href={`mailto:${SUPPORT_EMAIL}`}
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#005691] bg-[#ebf3fa] px-3.5 py-1.5 rounded-lg hover:bg-[#005691] hover:text-white transition-colors"
            >
              <Mail className="w-3.5 h-3.5" />
              <span>
                {s.directEmailLabel} {SUPPORT_EMAIL}
              </span>
            </a>

            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 text-xs sm:text-sm font-semibold text-[#0f2137] bg-[#f8fafc] border border-[#e2e8f0] px-3.5 py-1.5 rounded-lg hover:border-[#005691] hover:text-[#005691] transition-colors"
            >
              <Instagram className="w-3.5 h-3.5 text-[#005691]" />
              <span>Instagram {INSTAGRAM_HANDLE}</span>
            </a>
          </div>
        </div>

        {/* Form Switcher */}
        <div className="flex justify-center gap-2 mb-6">
          <button
            type="button"
            onClick={() => {
              setActiveFormTab('contact');
              setSubmitted(false);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
              activeFormTab === 'contact'
                ? 'bg-[#005691] text-white border-[#005691] shadow-xs'
                : 'bg-[#f8fafc] text-[#4a5568] border-[#e2e8f0] hover:border-[#005691]/40'
            }`}
          >
            <MessageSquare className="w-4 h-4" />
            {s.tabs.contact}
          </button>

          <button
            type="button"
            onClick={() => {
              setActiveFormTab('pqrs');
              setSubmitted(false);
            }}
            className={`inline-flex items-center gap-2 px-4 py-2.5 rounded-xl text-sm font-semibold transition-all cursor-pointer border ${
              activeFormTab === 'pqrs'
                ? 'bg-[#005691] text-white border-[#005691] shadow-xs'
                : 'bg-[#f8fafc] text-[#4a5568] border-[#e2e8f0] hover:border-[#005691]/40'
            }`}
          >
            <FileText className="w-4 h-4" />
            {s.tabs.pqrs}
          </button>
        </div>

        <div className="bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] p-6 sm:p-8 shadow-xs">
          {submitted ? (
            <div className="text-center py-8 space-y-4">
              <div className="w-12 h-12 rounded-2xl bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto border border-emerald-200">
                <CheckCircle2 className="w-6 h-6" />
              </div>
              <h3 className="text-xl font-bold text-[#0f2137]">{s.successTitle}</h3>
              <p className="text-sm text-[#4a5568] max-w-md mx-auto">{s.successBody}</p>
              <button
                type="button"
                onClick={resetForm}
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-[#005691] text-white text-sm font-semibold hover:bg-[#004475] transition-colors cursor-pointer"
              >
                {s.sendAnother}
              </button>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="space-y-4">
              {activeFormTab === 'pqrs' && (
                <div>
                  <label className="block text-xs font-bold uppercase tracking-wider text-[#0f2137] mb-2">
                    {s.fields.pqrsType}
                  </label>
                  <div className="grid grid-cols-2 sm:grid-cols-4 gap-2">
                    {s.fields.pqrsTypes.map((type) => (
                      <button
                        key={type}
                        type="button"
                        onClick={() => setPqrsType(type)}
                        className={`py-2 px-3 rounded-lg text-xs font-semibold border transition-all cursor-pointer ${
                          pqrsType === type
                            ? 'bg-[#005691] text-white border-[#005691]'
                            : 'bg-white text-[#4a5568] border-[#e2e8f0] hover:border-[#005691]/40'
                        }`}
                      >
                        {type}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                    {s.fields.name} *
                  </label>
                  <input
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder={s.fields.namePlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                    {s.fields.email} *
                  </label>
                  <input
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder={s.fields.emailPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                  />
                </div>
              </div>

              <div className="grid sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                    {s.fields.workshop}
                  </label>
                  <input
                    type="text"
                    value={workshop}
                    onChange={(e) => setWorkshop(e.target.value)}
                    placeholder={s.fields.workshopPlaceholder}
                    className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                  />
                </div>
                {activeFormTab === 'pqrs' ? (
                  <div>
                    <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                      {s.fields.phone}
                    </label>
                    <input
                      type="text"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder={s.fields.phonePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                    />
                  </div>
                ) : (
                  <div>
                    <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                      {s.fields.subject} *
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={s.fields.subjectPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                    />
                  </div>
                )}
              </div>

              {activeFormTab === 'pqrs' && (
                <div className="grid sm:grid-cols-2 gap-4">
                  <div>
                    <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                      {s.fields.reference}
                    </label>
                    <input
                      type="text"
                      value={reference}
                      onChange={(e) => setReference(e.target.value)}
                      placeholder={s.fields.referencePlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                      {s.fields.subject} *
                    </label>
                    <input
                      type="text"
                      required
                      value={subject}
                      onChange={(e) => setSubject(e.target.value)}
                      placeholder={s.fields.subjectPlaceholder}
                      className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
                    />
                  </div>
                </div>
              )}

              <div>
                <label className="block text-xs font-semibold text-[#0f2137] mb-1.5">
                  {s.fields.message} *
                </label>
                <textarea
                  rows={4}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder={s.fields.messagePlaceholder}
                  className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691] resize-y"
                />
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl bg-[#005691] hover:bg-[#004475] disabled:opacity-60 text-white text-sm font-semibold transition-all cursor-pointer"
              >
                <Send className="w-4 h-4" />
                {submitting
                  ? s.sending
                  : activeFormTab === 'pqrs'
                    ? s.submitPqrs
                    : s.submitContact}
              </button>
            </form>
          )}
        </div>
      </div>
    </section>
  );
}
