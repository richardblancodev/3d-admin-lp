import { useState } from 'react';
import { ArrowRight, CheckCircle2, CreditCard, ShieldCheck } from 'lucide-react';
import { APP_URL } from '../data/content';

const CHECKOUT_URLS = {
  latam: {
    monthly: import.meta.env.VITE_CHECKOUT_LATAM_MONTHLY_URL || APP_URL,
    annual: import.meta.env.VITE_CHECKOUT_LATAM_ANNUAL_URL || APP_URL,
    lifetime: import.meta.env.VITE_CHECKOUT_LATAM_LIFETIME_URL || APP_URL,
  },
  global: {
    monthly: import.meta.env.VITE_CHECKOUT_GLOBAL_MONTHLY_URL || APP_URL,
    annual: import.meta.env.VITE_CHECKOUT_GLOBAL_ANNUAL_URL || APP_URL,
    lifetime: import.meta.env.VITE_CHECKOUT_GLOBAL_LIFETIME_URL || APP_URL,
  },
};

export default function Pricing({ copy }) {
  const [region, setRegion] = useState('latam');

  return (
    <section id="pricing" className="py-20 md:py-28 bg-[#f8fafc]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl mx-auto text-center mb-10">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ebf3fa] text-[#005691] mb-4">
            <CreditCard className="w-3.5 h-3.5" />
            {copy.pricing.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-4">
            {copy.pricing.title}
          </h2>
          <p className="text-base sm:text-lg text-[#4a5568] leading-relaxed mb-8">
            {copy.pricing.subtitle}
          </p>

          {/* Region Toggle */}
          <div className="inline-flex p-1.5 rounded-xl bg-white border border-[#e2e8f0] shadow-xs">
            <button
              type="button"
              onClick={() => setRegion('latam')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                region === 'latam'
                  ? 'bg-[#005691] text-white shadow-xs'
                  : 'text-[#4a5568] hover:text-[#0f2137]'
              }`}
            >
              🌎 {copy.pricing.regions.latam}
            </button>
            <button
              type="button"
              onClick={() => setRegion('global')}
              className={`px-4 py-2 rounded-lg text-sm font-semibold transition-all cursor-pointer ${
                region === 'global'
                  ? 'bg-[#005691] text-white shadow-xs'
                  : 'text-[#4a5568] hover:text-[#0f2137]'
              }`}
            >
              🌍 {copy.pricing.regions.global}
            </button>
          </div>

          <p className="mt-4 text-xs sm:text-sm font-medium text-[#4a5568]">
            {copy.pricing.regionNote[region]}
          </p>
        </div>

        {/* Plans Grid */}
        <div className="grid lg:grid-cols-3 gap-6 max-w-6xl mx-auto items-stretch">
          {copy.pricing.plans.map((plan) => {
            const isPopular = plan.id === 'annual';
            const checkoutUrl = CHECKOUT_URLS[region][plan.id];

            return (
              <div
                key={plan.id}
                className={`rounded-2xl p-7 flex flex-col justify-between transition-all ${
                  isPopular
                    ? 'bg-white border-2 border-[#005691] shadow-xl shadow-[#005691]/10 relative'
                    : 'bg-white border border-[#e2e8f0] shadow-xs'
                }`}
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-4">
                    <h3 className="text-lg font-bold text-[#0f2137]">{plan.name}</h3>
                    {plan.badge && (
                      <span
                        className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full shrink-0 ${
                          isPopular
                            ? 'bg-[#005691] text-white'
                            : 'bg-[#fff7ed] text-[#f37a1f] border border-[#f37a1f]/20'
                        }`}
                      >
                        {plan.badge}
                      </span>
                    )}
                  </div>

                  <div className="flex items-baseline gap-2 mb-3">
                    <span className="text-4xl font-extrabold tracking-tight text-[#0f2137]">
                      {plan.price[region]}
                    </span>
                    <span className="text-sm font-semibold text-[#4a5568]">{plan.period[region]}</span>
                  </div>

                  <p className="text-sm text-[#4a5568] leading-relaxed mb-6 pb-6 border-b border-[#e2e8f0]">
                    {plan.description}
                  </p>

                  <ul className="space-y-3 mb-8">
                    {plan.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2.5 text-sm text-[#0f2137]">
                        <CheckCircle2 className="w-4 h-4 text-[#005691] mt-0.5 shrink-0" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <a
                  href={checkoutUrl}
                  target="_blank"
                  rel="noreferrer"
                  className={`w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold transition-all ${
                    isPopular
                      ? 'bg-[#005691] hover:bg-[#004475] text-white shadow-md shadow-[#005691]/20'
                      : 'bg-[#ebf3fa] hover:bg-[#005691] text-[#005691] hover:text-white'
                  }`}
                >
                  {plan.cta}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            );
          })}
        </div>

        <div className="mt-8 flex items-center justify-center gap-2 text-xs text-[#4a5568]">
          <ShieldCheck className="w-4 h-4 text-[#005691]" />
          <span>{copy.pricing.previewNotice}</span>
        </div>
      </div>
    </section>
  );
}
