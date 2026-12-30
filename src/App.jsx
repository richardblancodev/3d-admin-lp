import { useEffect, useState } from 'react';
import {
  ArrowRight,
  ArrowUpRight,
  Bell,
  Calculator,
  CheckCircle2,
  FileCode2,
  FileSpreadsheet,
  Instagram,
  Layers,
  QrCode,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  TrendingUp,
  Users,
  Wrench,
  XCircle,
} from 'lucide-react';
import Navbar from './components/Navbar';
import ProductShowcase from './components/ProductShowcase';
import GlobalPresets from './components/GlobalPresets';
import Pricing from './components/Pricing';
import ThankYou from './components/ThankYou';
import LegalPage from './components/LegalPage';
import SupportForms from './components/SupportForms';
import FaqSection from './components/FaqSection';
import { APP_URL, CONTENT, COUNTRY_PRESETS, INSTAGRAM_HANDLE, INSTAGRAM_URL, SUPPORT_EMAIL } from './data/content';
import { LEGAL_CONTENT } from './data/legal';

function getLegalDocFromPath(pathname) {
  if (pathname === '/terminos' || pathname === '/terms') return 'terms';
  if (pathname === '/privacidad' || pathname === '/privacy') return 'privacy';
  if (pathname === '/reembolsos' || pathname === '/refunds') return 'refunds';
  return null;
}

export default function App() {
  const [pathname, setPathname] = useState(() =>
    typeof window !== 'undefined' ? window.location.pathname : '/'
  );
  const [lang, setLang] = useState(() =>
    pathname === '/thank-you' || pathname === '/thankyou' ? 'en' : 'es'
  );
  const [activeFormTab, setActiveFormTab] = useState('contact');
  const copy = CONTENT[lang];

  useEffect(() => {
    const onPopState = () => setPathname(window.location.pathname);
    window.addEventListener('popstate', onPopState);
    return () => window.removeEventListener('popstate', onPopState);
  }, []);

  useEffect(() => {
    document.documentElement.lang = lang;
    document.title =
      lang === 'es'
        ? '3D Admin — Software de gestión, cotizador e inventario para talleres de impresión 3D'
        : '3D Admin — 3D Printing Workshop Costing, Inventory & Management Software';
  }, [lang]);

  const navigateTo = (path) => {
    if (typeof window !== 'undefined' && window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
    setPathname(path);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  if (pathname === '/gracias' || pathname === '/thank-you' || pathname === '/thankyou') {
    return <ThankYou copy={copy} onBackHome={() => navigateTo('/')} />;
  }

  const legalDoc = getLegalDocFromPath(pathname);
  if (legalDoc) {
    return <LegalPage docType={legalDoc} lang={lang} setLang={setLang} onNavigate={navigateTo} />;
  }

  const benefitIcons = {
    multifilament: Layers,
    batch: Calculator,
    margin: TrendingUp,
    finance: FileSpreadsheet,
  };

  const roadmapIcons = [FileCode2, Users, ShoppingBag, Wrench, Bell, QrCode];

  return (
    <div className="min-h-screen flex flex-col bg-[#f8fafc] text-[#0f2137]">
      <Navbar lang={lang} setLang={setLang} copy={copy} />

      <main className="flex-1">
        {/* Hero Section */}
        <section className="relative overflow-hidden bg-grid-pattern pt-16 pb-20 md:pt-24 md:pb-28">
          {/* Soft ambient glow */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-24 left-1/2 -translate-x-1/2 w-[780px] h-[360px] rounded-full bg-[#ebf3fa] blur-3xl opacity-80"
          />

          <div className="relative max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-white border border-[#e2e8f0] shadow-xs text-xs font-semibold text-[#005691] mb-6">
              <span className="w-2 h-2 rounded-full bg-[#f37a1f]" />
              {copy.hero.badge}
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-[3.5rem] font-extrabold tracking-tight text-[#0f2137] leading-[1.1] mb-6">
              {copy.hero.h1}
            </h1>

            <p className="max-w-3xl mx-auto text-base sm:text-lg lg:text-xl text-[#4a5568] leading-relaxed mb-9">
              {copy.hero.subtitle}
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5 mb-8">
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-[#005691] hover:bg-[#004475] text-white text-base font-semibold shadow-lg shadow-[#005691]/20 transition-all"
              >
                {copy.hero.primaryCta}
                <ArrowRight className="w-4 h-4" />
              </a>
              <a
                href={APP_URL}
                target="_blank"
                rel="noreferrer"
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-white hover:bg-[#ebf3fa]/60 text-[#0f2137] border border-[#e2e8f0] text-base font-semibold transition-all"
              >
                {copy.hero.secondaryCta}
                <ArrowUpRight className="w-4 h-4 text-[#4a5568]" />
              </a>
            </div>

            <p className="text-xs sm:text-sm font-medium text-[#4a5568] mb-12">{copy.hero.trustNote}</p>

            {/* Real App Dashboard Preview */}
            <div className="max-w-5xl mx-auto rounded-2xl border border-[#e2e8f0] bg-white shadow-2xl shadow-[#0f2137]/10 overflow-hidden">
              <div className="flex items-center justify-between px-4 py-2.5 bg-[#f8fafc] border-b border-[#e2e8f0]">
                <div className="flex items-center gap-1.5">
                  <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]" />
                  <span className="w-2.5 h-2.5 rounded-full bg-[#cbd5e1]" />
                </div>
                <span className="text-[11px] font-medium text-[#4a5568]">3d-admin-theta.vercel.app</span>
                <span className="w-10" />
              </div>
              <img
                src={
                  lang === 'es'
                    ? '/capturas/desktop-es/01-dashboard.png'
                    : '/capturas/desktop-en/01-dashboard.png'
                }
                alt={lang === 'es' ? 'Panel principal de 3D Admin' : '3D Admin main dashboard'}
                className="w-full h-auto block"
              />
            </div>
          </div>
        </section>

        {/* Markets / Social Proof Strip */}
        <section className="py-7 bg-white border-y border-[#e2e8f0]">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="text-center text-[11px] font-bold tracking-widest uppercase text-[#4a5568] mb-4">
              {copy.marketsStrip.label}
            </div>
            <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-2.5">
              {COUNTRY_PRESETS.map((c) => (
                <div
                  key={c.id}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a5568]"
                >
                  <span>{c.flag}</span>
                  <span>{c.name[lang]}</span>
                  <span className="text-[#cbd5e1]">·</span>
                  <span className="text-[#0f2137]">{c.currency}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Problem -> Solution */}
        <section className="py-20 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-block text-xs font-bold uppercase tracking-wider text-[#f37a1f] mb-3">
                {copy.problemSolution.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-4">
                {copy.problemSolution.title}
              </h2>
              <p className="text-base sm:text-lg text-[#4a5568] leading-relaxed">
                {copy.problemSolution.body}
              </p>
            </div>

            <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
              {/* Before */}
              <div className="bg-white rounded-2xl border border-[#e2e8f0] p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#4a5568]">
                  <XCircle className="w-5 h-5 text-[#f37a1f]" />
                  {copy.problemSolution.beforeTitle}
                </div>
                <ul className="space-y-3">
                  {copy.problemSolution.beforePoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm text-[#4a5568]">
                      <span className="mt-1.5 w-1.5 h-1.5 rounded-full bg-[#cbd5e1] shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>

              {/* After */}
              <div className="bg-[#ebf3fa]/70 rounded-2xl border border-[#005691]/20 p-7 space-y-4">
                <div className="inline-flex items-center gap-2 text-sm font-bold text-[#005691]">
                  <CheckCircle2 className="w-5 h-5 text-[#005691]" />
                  {copy.problemSolution.afterTitle}
                </div>
                <ul className="space-y-3">
                  {copy.problemSolution.afterPoints.map((pt) => (
                    <li key={pt} className="flex items-start gap-2.5 text-sm font-medium text-[#0f2137]">
                      <CheckCircle2 className="w-4 h-4 text-[#005691] mt-0.5 shrink-0" />
                      <span>{pt}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>
        </section>

        {/* Interactive Workflow Showcase */}
        <ProductShowcase lang={lang} copy={copy} />

        {/* 4 Core Feature Cards */}
        <section id="features" className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mb-14">
              <span className="inline-flex items-center gap-2 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#ebf3fa] text-[#005691] mb-4">
                {copy.benefits.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137]">
                {copy.benefits.title}
              </h2>
            </div>

            <div className="grid md:grid-cols-2 gap-6 mb-16">
              {copy.benefits.cards.map((card) => {
                const Icon = benefitIcons[card.id];
                return (
                  <div
                    key={card.id}
                    className="group bg-white rounded-2xl border border-[#e2e8f0] hover:border-[#005691]/40 p-7 transition-all shadow-xs hover:shadow-md"
                  >
                    <div className="flex items-center justify-between mb-5">
                      <div className="w-11 h-11 rounded-xl bg-[#ebf3fa] text-[#005691] flex items-center justify-center group-hover:bg-[#005691] group-hover:text-white transition-colors">
                        <Icon className="w-5 h-5" />
                      </div>
                      <span className="text-[11px] font-bold uppercase tracking-wider px-2.5 py-1 rounded-md bg-[#f8fafc] border border-[#e2e8f0] text-[#4a5568]">
                        {card.tag}
                      </span>
                    </div>
                    <h3 className="text-xl font-bold text-[#0f2137] mb-2.5">{card.title}</h3>
                    <p className="text-sm sm:text-base text-[#4a5568] leading-relaxed">
                      {card.description}
                    </p>
                  </div>
                );
              })}
            </div>

            {/* Infrastructure Strip */}
            <div className="bg-white rounded-2xl border border-[#e2e8f0] p-7 sm:p-9">
              <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-8 pb-6 border-b border-[#e2e8f0]">
                <div>
                  <div className="text-xs font-bold uppercase tracking-wider text-[#005691] mb-1.5">
                    {copy.capabilities.eyebrow}
                  </div>
                  <h3 className="text-2xl font-extrabold text-[#0f2137]">{copy.capabilities.title}</h3>
                </div>
                <div className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#4a5568]">
                  <ShieldCheck className="w-4 h-4 text-[#005691]" />
                  <span>Supabase RLS · Multi-tenant</span>
                </div>
              </div>

              <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {copy.capabilities.items.map((item) => (
                  <div key={item.title} className="space-y-1.5">
                    <h4 className="text-sm font-bold text-[#0f2137]">{item.title}</h4>
                    <p className="text-xs sm:text-sm text-[#4a5568] leading-relaxed">{item.desc}</p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* International & Taxes */}
        <GlobalPresets lang={lang} copy={copy} />

        {/* Pricing */}
        <Pricing copy={copy} />

        {/* Roadmap / Coming Soon */}
        <section id="roadmap" className="py-20 md:py-28">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="max-w-3xl mx-auto text-center mb-14">
              <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold tracking-wide uppercase bg-[#fff7ed] text-[#f37a1f] border border-[#f37a1f]/20 mb-4">
                <Sparkles className="w-3.5 h-3.5" />
                {copy.roadmap.eyebrow}
              </span>
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0f2137] mb-3">
                {copy.roadmap.title}
              </h2>
              <p className="text-base sm:text-lg text-[#4a5568]">{copy.roadmap.subtitle}</p>
            </div>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
              {copy.roadmap.items.map((item, idx) => {
                const Icon = roadmapIcons[idx % roadmapIcons.length];
                return (
                  <div
                    key={item.title}
                    className="bg-white rounded-2xl border border-[#e2e8f0] p-6 flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between mb-4">
                        <div className="w-10 h-10 rounded-xl bg-[#f8fafc] border border-[#e2e8f0] text-[#005691] flex items-center justify-center">
                          <Icon className="w-5 h-5" />
                        </div>
                        <span className="text-[11px] font-bold px-2.5 py-0.5 rounded-full bg-[#fff7ed] text-[#f37a1f]">
                          {copy.roadmap.badge}
                        </span>
                      </div>
                      <h3 className="text-base font-bold text-[#0f2137] mb-2">{item.title}</h3>
                      <p className="text-sm text-[#4a5568] leading-relaxed">{item.desc}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </section>

        {/* Support: Contact & PQRS */}
        <SupportForms
          copy={copy}
          activeFormTab={activeFormTab}
          setActiveFormTab={setActiveFormTab}
        />

        {/* FAQ */}
        <FaqSection copy={copy} />

        {/* Final CTA */}
        <section className="px-4 sm:px-6 lg:px-8 pb-20">
          <div className="max-w-6xl mx-auto rounded-3xl bg-[#0f2137] text-white px-6 py-14 sm:px-12 sm:py-16 text-center relative overflow-hidden">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-[#005691] opacity-35 blur-3xl"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -bottom-24 -left-20 w-72 h-72 rounded-full bg-[#f37a1f] opacity-20 blur-3xl"
            />

            <div className="relative max-w-2xl mx-auto space-y-6">
              <h2 className="text-3xl sm:text-4xl font-extrabold tracking-tight leading-tight">
                {copy.finalCta.title}
              </h2>
              <p className="text-base sm:text-lg text-slate-300">{copy.finalCta.subtitle}</p>
              <div className="pt-2">
                <a
                  href={APP_URL}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl bg-[#f37a1f] hover:bg-[#e06910] text-white text-base font-bold shadow-lg shadow-[#f37a1f]/25 transition-all"
                >
                  {copy.finalCta.button}
                  <ArrowRight className="w-4 h-4" />
                </a>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-[#e2e8f0] py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 pb-10 border-b border-[#e2e8f0]">
            <div className="sm:col-span-2 lg:col-span-2 space-y-3">
              <img src="/logo.svg" alt="3D Admin" className="h-[34px] w-auto" />
              <p className="text-sm text-[#4a5568] max-w-sm leading-relaxed">{copy.footer.tagline}</p>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0f2137] mb-3">
                {copy.footer.product}
              </div>
              <ul className="space-y-2 text-sm text-[#4a5568]">
                <li>
                  <a href="#features" className="hover:text-[#005691]">
                    {copy.nav.features}
                  </a>
                </li>
                <li>
                  <a href="#workflow" className="hover:text-[#005691]">
                    {copy.nav.workflow}
                  </a>
                </li>
                <li>
                  <a href="#global" className="hover:text-[#005691]">
                    {copy.nav.global}
                  </a>
                </li>
                <li>
                  <a href="#roadmap" className="hover:text-[#005691]">
                    {copy.nav.roadmap}
                  </a>
                </li>
              </ul>
            </div>

            <div>
              <div className="text-xs font-bold uppercase tracking-wider text-[#0f2137] mb-3">
                {copy.footer.access}
              </div>
              <ul className="space-y-2 text-sm text-[#4a5568]">
                <li>
                  <a href={APP_URL} target="_blank" rel="noreferrer" className="hover:text-[#005691]">
                    {copy.footer.openApp}
                  </a>
                </li>
                <li>
                  <a href={APP_URL} target="_blank" rel="noreferrer" className="hover:text-[#005691]">
                    {copy.nav.signIn}
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    onClick={() => setActiveFormTab('contact')}
                    className="hover:text-[#005691]"
                  >
                    {copy.support.tabs.contact}
                  </a>
                </li>
                <li>
                  <a
                    href="#contacto"
                    onClick={() => setActiveFormTab('pqrs')}
                    className="hover:text-[#005691]"
                  >
                    {copy.support.tabs.pqrs}
                  </a>
                </li>
                <li>
                  <a href={`mailto:${SUPPORT_EMAIL}`} className="hover:text-[#005691]">
                    {SUPPORT_EMAIL}
                  </a>
                </li>
                <li>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-1.5 hover:text-[#005691]"
                  >
                    <Instagram className="w-3.5 h-3.5 text-[#005691]" />
                    <span>{INSTAGRAM_HANDLE}</span>
                  </a>
                </li>
              </ul>
            </div>
          </div>

          <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-[#4a5568]">
            <span>© {new Date().getFullYear()} 3D Admin. {copy.footer.rights}</span>
            <div className="flex flex-wrap items-center justify-center gap-4">
              {LEGAL_CONTENT[lang].tabs.map((tab) => (
                <a
                  key={tab.id}
                  href={tab.path}
                  onClick={(e) => {
                    e.preventDefault();
                    navigateTo(tab.path);
                  }}
                  className="hover:text-[#005691] transition-colors font-medium"
                >
                  {tab.label}
                </a>
              ))}
            </div>
            <span>ES · EN | COP · MXN · PEN · ARS · CLP · VES · EUR · USD · CAD · GBP</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
