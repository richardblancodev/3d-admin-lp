import { ArrowLeft, Globe } from 'lucide-react';
import { LEGAL_CONTENT } from '../data/legal';

export default function LegalPage({ docType, lang, setLang, onNavigate }) {
  const legal = LEGAL_CONTENT[lang];
  const doc = legal[docType] || legal.terms;

  return (
    <div className="min-h-screen bg-[#f8fafc] text-[#0f2137] flex flex-col">
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-md border-b border-[#e2e8f0]">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onNavigate('/')}
            className="inline-flex items-center gap-2 text-sm font-semibold text-[#005691] hover:text-[#004475] cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            {legal.backHome}
          </button>

          <div className="flex items-center gap-3">
            <img src="/logo.svg" alt="3D Admin" className="h-[34px] w-auto hidden sm:block" />
            <button
              type="button"
              onClick={() => setLang((prev) => (prev === 'es' ? 'en' : 'es'))}
              className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#4a5568] hover:text-[#0f2137] border border-[#e2e8f0] cursor-pointer"
            >
              <Globe className="w-3.5 h-3.5 text-[#005691]" />
              {lang.toUpperCase()}
            </button>
          </div>
        </div>
      </header>

      <main className="flex-1 max-w-4xl w-full mx-auto px-4 sm:px-6 py-12 sm:py-16">
        {/* Legal doc switcher */}
        <div className="flex flex-wrap gap-2 mb-8">
          {legal.tabs.map((tab) => {
            const active = tab.id === docType;
            return (
              <button
                key={tab.id}
                type="button"
                onClick={() => onNavigate(tab.path)}
                className={`px-3.5 py-2 rounded-xl text-xs sm:text-sm font-semibold transition-colors cursor-pointer border ${
                  active
                    ? 'bg-[#005691] text-white border-[#005691]'
                    : 'bg-white text-[#4a5568] border-[#e2e8f0] hover:border-[#005691]/40'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>

        <article className="bg-white rounded-2xl border border-[#e2e8f0] p-6 sm:p-10 shadow-xs space-y-6">
          <div className="border-b border-[#e2e8f0] pb-6">
            <p className="text-xs font-semibold text-[#005691] uppercase tracking-wider mb-2">
              {legal.lastUpdated}
            </p>
            <h1 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-3">
              {doc.title}
            </h1>
            <p className="text-sm sm:text-base text-[#4a5568] leading-relaxed">{doc.intro}</p>
          </div>

          <div className="space-y-6">
            {doc.sections.map((section) => (
              <section key={section.heading} className="space-y-2">
                <h2 className="text-lg font-bold text-[#0f2137]">{section.heading}</h2>
                <p className="text-sm sm:text-base text-[#4a5568] leading-relaxed">{section.body}</p>
              </section>
            ))}
          </div>
        </article>
      </main>
    </div>
  );
}
