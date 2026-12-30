import { useState } from 'react';
import { Menu, X, Globe, ArrowUpRight, Instagram } from 'lucide-react';
import { APP_URL, INSTAGRAM_HANDLE, INSTAGRAM_URL } from '../data/content';

export default function Navbar({ lang, setLang, copy }) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const toggleLang = () => setLang((prev) => (prev === 'es' ? 'en' : 'es'));

  const navLinks = [
    { href: '#features', label: copy.nav.features },
    { href: '#workflow', label: copy.nav.workflow },
    { href: '#global', label: copy.nav.global },
    { href: '#pricing', label: copy.nav.pricing },
    { href: '#roadmap', label: copy.nav.roadmap },
    { href: '#contacto', label: copy.nav.contact },
  ];

  return (
    <header className="sticky top-0 z-50 bg-white/85 backdrop-blur-md border-b border-[#e2e8f0]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between gap-4">
        {/* Brand */}
        <a href="#" className="flex items-center gap-2.5 shrink-0" aria-label="3D Admin Home">
          <img src="/logo.svg" alt="3D Admin" className="h-[38px] w-auto" />
        </a>

        {/* Desktop Nav */}
        <nav className="hidden md:flex items-center gap-7">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm font-medium text-[#4a5568] hover:text-[#0f2137] transition-colors"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Actions */}
        <div className="hidden md:flex items-center gap-3">
          <a
            href={INSTAGRAM_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#4a5568] hover:text-[#005691] hover:bg-[#f8fafc] border border-[#e2e8f0] transition-colors"
            aria-label={`Instagram ${INSTAGRAM_HANDLE}`}
            title={`Instagram ${INSTAGRAM_HANDLE}`}
          >
            <Instagram className="w-3.5 h-3.5 text-[#005691]" />
            <span className="hidden lg:inline">{INSTAGRAM_HANDLE}</span>
          </a>

          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#4a5568] hover:text-[#0f2137] hover:bg-[#f8fafc] border border-[#e2e8f0] transition-colors cursor-pointer"
            aria-label="Switch language"
          >
            <Globe className="w-3.5 h-3.5 text-[#005691]" />
            <span>{lang === 'es' ? 'ES' : 'EN'}</span>
          </button>

          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className="text-sm font-semibold text-[#0f2137] hover:text-[#005691] px-3 py-2 transition-colors"
          >
            {copy.nav.signIn}
          </a>

          <a
            href={APP_URL}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#005691] hover:bg-[#004475] text-white text-sm font-semibold shadow-xs transition-all"
          >
            {copy.nav.cta}
            <ArrowUpRight className="w-4 h-4" />
          </a>
        </div>

        {/* Mobile menu button */}
        <div className="flex md:hidden items-center gap-2">
          <button
            type="button"
            onClick={toggleLang}
            className="inline-flex items-center gap-1 px-2.5 py-1.5 rounded-lg text-xs font-semibold text-[#4a5568] border border-[#e2e8f0]"
          >
            <Globe className="w-3.5 h-3.5 text-[#005691]" />
            {lang.toUpperCase()}
          </button>
          <button
            type="button"
            onClick={() => setMobileOpen(!mobileOpen)}
            className="p-2 rounded-lg text-[#0f2137] hover:bg-[#f8fafc] border border-[#e2e8f0]"
            aria-label="Toggle menu"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Drawer */}
      {mobileOpen && (
        <div className="md:hidden bg-white border-b border-[#e2e8f0] px-4 py-4 space-y-3">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              onClick={() => setMobileOpen(false)}
              className="block py-2 text-sm font-medium text-[#4a5568] hover:text-[#0f2137]"
            >
              {link.label}
            </a>
          ))}
          <div className="pt-3 border-t border-[#e2e8f0] flex flex-col gap-2">
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full inline-flex items-center justify-center gap-2 py-2.5 rounded-xl border border-[#e2e8f0] text-sm font-semibold text-[#0f2137]"
            >
              <Instagram className="w-4 h-4 text-[#005691]" />
              {INSTAGRAM_HANDLE}
            </a>
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center py-2.5 rounded-xl border border-[#e2e8f0] text-sm font-semibold text-[#0f2137]"
            >
              {copy.nav.signIn}
            </a>
            <a
              href={APP_URL}
              target="_blank"
              rel="noreferrer"
              className="w-full text-center py-2.5 rounded-xl bg-[#005691] text-white text-sm font-semibold"
            >
              {copy.nav.cta}
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
