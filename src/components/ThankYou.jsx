import { ArrowRight, CheckCircle2, MailCheck } from 'lucide-react';
import { APP_URL } from '../data/content';

export default function ThankYou({ copy, onBackHome }) {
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
        <p className="text-sm sm:text-base text-[#4a5568] leading-relaxed mb-8">
          {copy.thankYou.subtitle}
        </p>

        <div className="bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] p-5 text-left space-y-3 mb-8">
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
        </div>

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
