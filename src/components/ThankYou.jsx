import { useState } from 'react';
import { AlertCircle, ArrowRight, CheckCircle2, Loader2, MailCheck } from 'lucide-react';
import { APP_URL, SUPPORT_EMAIL } from '../data/content';

const ACTIVATE_ENDPOINT = 'https://vurfrwlhimcvnyzoizwh.supabase.co/functions/v1/activate-checkout';

export default function ThankYou({ copy, onBackHome }) {
  const params = typeof window !== 'undefined' ? new URLSearchParams(window.location.search) : null;
  const transactionId = params?.get('id') || params?.get('tx') || '';

  const [email, setEmail] = useState('');
  const [companyName, setCompanyName] = useState('');
  const [loading, setLoading] = useState(false);
  const [errorMsg, setErrorMsg] = useState('');
  const [result, setResult] = useState(null);

  const isEs = copy.thankYou.badge === 'Pago recibido';

  const handleActivate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setErrorMsg('');

    try {
      const res = await fetch(ACTIVATE_ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          transaction_id: transactionId.trim(),
          email: email.trim().toLowerCase(),
          company_name: companyName.trim(),
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        throw new Error(
          data.error ||
            data.message ||
            (isEs ? 'No se pudo activar el taller.' : 'Could not activate workshop.')
        );
      }
      if (data.status === 'pending') {
        setErrorMsg(data.message);
      } else {
        setResult(data);
      }
    } catch (err) {
      setErrorMsg(
        err instanceof Error
          ? err.message
          : isEs
            ? 'Error al validar el pago.'
            : 'Error validating payment.'
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#f8fafc] flex flex-col justify-center py-16 px-4 sm:px-6">
      <div className="max-w-xl mx-auto w-full bg-white rounded-3xl border border-[#e2e8f0] shadow-xl shadow-[#0f2137]/5 p-8 sm:p-10 text-center">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200 text-xs font-bold uppercase tracking-wider mb-6">
          <CheckCircle2 className="w-4 h-4" />
          {copy.thankYou.badge}
        </div>

        <div className="w-14 h-14 rounded-2xl bg-[#ebf3fa] text-[#005691] flex items-center justify-center mx-auto mb-5">
          <MailCheck className="w-7 h-7" />
        </div>

        <h1 className="text-3xl font-extrabold tracking-tight text-[#0f2137] mb-3">
          {copy.thankYou.title}
        </h1>
        <p className="text-sm sm:text-base text-[#4a5568] leading-relaxed mb-6">
          {result
            ? isEs
              ? `¡Activación completada! Enviamos el enlace para crear tu contraseña a ${result.email}.`
              : `Activation complete! We sent your password setup link to ${result.email}.`
            : copy.thankYou.subtitle}
        </p>

        {result ? (
          <div className="bg-emerald-50 rounded-2xl border border-emerald-200 p-5 text-left space-y-2 mb-6 text-sm text-emerald-900">
            <div className="font-bold">
              {isEs ? 'Plan activado:' : 'Activated plan:'}{' '}
              <span className="uppercase">{result.plan_type}</span>
            </div>
            <div>
              {isEs
                ? 'Revisa tu bandeja de entrada (y spam) para crear tu contraseña e ingresar a 3D Admin.'
                : 'Check your inbox (and spam folder) to set your password and sign in to 3D Admin.'}
            </div>
          </div>
        ) : transactionId ? (
          <form
            onSubmit={handleActivate}
            className="bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] p-5 text-left space-y-4 mb-6"
          >
            <div className="text-xs font-bold uppercase tracking-wider text-[#005691]">
              {isEs ? 'Activa tu cuenta automáticamente' : 'Activate your account automatically'}
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0f2137] mb-1">
                {isEs ? 'Correo electrónico para tu cuenta *' : 'Account email address *'}
              </label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder={isEs ? 'tu@correo.com' : 'you@email.com'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-[#0f2137] mb-1">
                {isEs ? 'Nombre de tu taller (opcional)' : 'Workshop name (optional)'}
              </label>
              <input
                type="text"
                value={companyName}
                onChange={(e) => setCompanyName(e.target.value)}
                placeholder={isEs ? 'Ej. Taller 3D Norte' : 'e.g. North 3D Lab'}
                className="w-full px-3.5 py-2.5 rounded-xl bg-white border border-[#e2e8f0] text-sm text-[#0f2137] focus:outline-none focus:border-[#005691]"
              />
            </div>

            {errorMsg && (
              <div className="flex items-start gap-2 p-3 rounded-xl bg-[#fff7ed] border border-[#f37a1f]/40 text-xs text-[#9a3412]">
                <AlertCircle className="w-4 h-4 text-[#f37a1f] shrink-0 mt-0.5" />
                <span>{errorMsg}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#005691] hover:bg-[#004475] disabled:opacity-60 text-white text-sm font-semibold transition-colors cursor-pointer"
            >
              {loading && <Loader2 className="w-4 h-4 animate-spin" />}
              {isEs ? 'Activar taller y enviar correo' : 'Activate workshop & send email'}
            </button>
          </form>
        ) : (
          <div className="bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] p-5 text-left space-y-3 mb-6">
            <div className="text-xs font-bold uppercase tracking-wider text-[#005691]">
              {copy.thankYou.stepsTitle}
            </div>
            {copy.thankYou.steps.map((step, idx) => (
              <div key={step} className="flex items-start gap-3 text-sm text-[#0f2137]">
                <span className="w-5 h-5 rounded-full bg-[#005691] text-white text-xs font-bold flex items-center justify-center shrink-0 mt-0.5">
                  {idx + 1}
                </span>
                <span>{step}</span>
              </div>
            ))}
            <p className="text-[11px] text-[#4a5568] pt-2 border-t border-[#e2e8f0]">
              {isEs
                ? `¿No ves el correo en 5 minutos? Escríbenos a ${SUPPORT_EMAIL}.`
                : `Don't see the email within 5 minutes? Contact us at ${SUPPORT_EMAIL}.`}
            </p>
          </div>
        )}

        <div className="flex flex-col sm:flex-row gap-3">
          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className="flex-1 inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-[#005691] hover:bg-[#004475] text-white text-sm font-semibold transition-colors"
          >
            {copy.thankYou.openApp}
            <ArrowRight className="w-4 h-4" />
          </a>
          <button
            type="button"
            onClick={onBackHome}
            className="flex-1 px-5 py-3 rounded-xl bg-white hover:bg-[#f8fafc] border border-[#e2e8f0] text-sm font-semibold text-[#0f2137] transition-colors cursor-pointer"
          >
            {copy.thankYou.backHome}
          </button>
        </div>
      </div>
    </div>
  );
}
