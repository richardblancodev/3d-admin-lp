import { useState } from 'react';
import { ChevronDown, HelpCircle } from 'lucide-react';

export default function FaqSection({ copy }) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <section id="faq" className="py-20 md:py-24 bg-[#f8fafc]">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center max-w-2xl mx-auto mb-12">
          <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ebf3fa] text-[#005691] mb-4">
            <HelpCircle className="w-3.5 h-3.5" />
            {copy.faq.eyebrow}
          </span>
          <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-3">
            {copy.faq.title}
          </h2>
          <p className="text-base text-[#4a5568]">{copy.faq.subtitle}</p>
        </div>

        <div className="space-y-3">
          {copy.faq.items.map((item, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={item.q}
                className="bg-white rounded-2xl border border-[#e2e8f0] overflow-hidden transition-colors"
              >
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                  className="w-full px-6 py-4 text-left flex items-center justify-between gap-4 cursor-pointer"
                  aria-expanded={isOpen}
                >
                  <span className="text-sm sm:text-base font-bold text-[#0f2137]">{item.q}</span>
                  <ChevronDown
                    className={`w-5 h-5 text-[#005691] shrink-0 transition-transform ${
                      isOpen ? 'rotate-180' : ''
                    }`}
                  />
                </button>
                {isOpen && (
                  <div className="px-6 pb-5 text-sm sm:text-base text-[#4a5568] leading-relaxed border-t border-[#e2e8f0]/70 pt-3">
                    {item.a}
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
