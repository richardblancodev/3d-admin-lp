import { useState } from 'react';
import { Globe2 } from 'lucide-react';
import { COUNTRY_PRESETS } from '../data/content';

export default function GlobalPresets({ lang, copy }) {
  const [selectedId, setSelectedId] = useState(lang === 'es' ? 'co' : 'us');
  const activePreset = COUNTRY_PRESETS.find((c) => c.id === selectedId) || COUNTRY_PRESETS[0];

  return (
    <section id="global" className="py-20 md:py-28 bg-white border-y border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Copy */}
          <div className="lg:col-span-6 space-y-5">
            <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ebf3fa] text-[#005691]">
              <Globe2 className="w-3.5 h-3.5" />
              {copy.global.eyebrow}
            </span>
            <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137]">
              {copy.global.title}
            </h2>
            <p className="text-base sm:text-lg text-[#4a5568] leading-relaxed">{copy.global.body}</p>
          </div>

          {/* Right Interactive Preset Explorer */}
          <div className="lg:col-span-6 bg-[#f8fafc] rounded-2xl border border-[#e2e8f0] p-6 space-y-5">
            <div className="text-xs font-semibold uppercase tracking-wider text-[#4a5568]">
              {copy.global.presetLabel}
            </div>

            <div className="flex flex-wrap gap-2">
              {COUNTRY_PRESETS.map((preset) => {
                const isSelected = preset.id === activePreset.id;
                return (
                  <button
                    key={preset.id}
                    type="button"
                    onClick={() => setSelectedId(preset.id)}
                    className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-semibold transition-all cursor-pointer border ${
                      isSelected
                        ? 'bg-[#005691] text-white border-[#005691] shadow-xs'
                        : 'bg-white text-[#0f2137] border-[#e2e8f0] hover:border-[#005691]/40'
                    }`}
                  >
                    <span>{preset.flag}</span>
                    <span>{preset.name[lang]}</span>
                  </button>
                );
              })}
            </div>

            <div className="grid sm:grid-cols-3 gap-3 pt-2">
              <div className="bg-white rounded-xl border border-[#e2e8f0] p-4">
                <div className="text-[11px] font-medium text-[#4a5568] mb-1">{copy.global.currencyLabel}</div>
                <div className="text-lg font-extrabold text-[#0f2137]">
                  {activePreset.currency}{' '}
                  <span className="text-xs font-semibold text-[#4a5568]">({activePreset.symbol})</span>
                </div>
              </div>
              <div className="bg-white rounded-xl border border-[#e2e8f0] p-4">
                <div className="text-[11px] font-medium text-[#4a5568] mb-1">{copy.global.taxRateLabel}</div>
                <div className="text-lg font-extrabold text-[#005691]">
                  {activePreset.taxLabel} {activePreset.taxRate}%
                </div>
              </div>
              <div className="bg-[#ebf3fa] rounded-xl border border-[#005691]/20 p-4">
                <div className="text-[11px] font-semibold text-[#005691] mb-1">
                  {copy.global.sampleQuoteLabel}
                </div>
                <div className="text-lg font-extrabold text-[#0f2137]">{activePreset.samplePrice}</div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
