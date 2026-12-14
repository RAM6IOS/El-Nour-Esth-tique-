import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_IMAGES } from '../data/initialData';
import { AppRoute, Language } from '../types/clinic';
import { SafeImage } from './SafeImage';

interface PublicLayoutProps {
  children: React.ReactNode;
  variant?: 'default' | 'compact-footer';
}

export const PublicLayout: React.FC<PublicLayoutProps> = ({ children, variant = 'default' }) => {
  const { route, navigate, lang, setLang, t } = useClinic();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: { route: AppRoute; label: string }[] = [
    { route: 'home', label: t.nav_home },
    { route: 'services', label: t.nav_services },
    { route: 'about', label: t.nav_about },
    { route: 'contact', label: t.nav_contact },
  ];

  const isNavActive = (itemRoute: AppRoute) => {
    if (itemRoute === 'services' && (route === 'services' || route === 'service-detail')) return true;
    return route === itemRoute;
  };

  const handleNav = (nextRoute: AppRoute) => {
    setMobileMenuOpen(false);
    navigate(nextRoute);
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex flex-col">
      {/* Header */}
      <header className="sticky top-0 z-40 bg-light-surface-container-lowest border-b border-light-outline-variant/60">
        <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => handleNav('home')}
            className="flex items-center gap-3 shrink-0 text-left focus-visible:outline-2 focus-visible:outline-light-primary rounded-lg"
          >
            <SafeImage
              src={CLINIC_IMAGES.logo}
              alt="Logo El Nour Esthétique"
              className="w-12 h-12 rounded-lg object-cover border border-light-outline-variant/50 shrink-0"
            />
            <div className="flex flex-col">
              <span className="font-headline text-title-md text-deep-sage tracking-wide whitespace-nowrap">
                EL NOUR ESTHÉTIQUE
              </span>
              <span className="font-label text-label-sm text-light-tertiary whitespace-nowrap">
                Esthétique médicale et nutrition
              </span>
            </div>
          </button>

          <nav aria-label="Navigation principale" className="hidden md:flex items-center gap-6">
            {navItems.map((item) => {
              const active = isNavActive(item.route);
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => handleNav(item.route)}
                  className={`font-label text-label-lg whitespace-nowrap shrink-0 transition-colors duration-150 ${
                    active
                      ? 'text-light-primary border-b-2 border-light-primary pb-1'
                      : 'text-deep-sage hover:text-light-primary pb-1 border-b-2 border-transparent'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </nav>

          <div className="hidden md:flex items-center gap-3 shrink-0">
            <div
              role="group"
              aria-label="Sélecteur de langue"
              className="inline-flex items-center rounded-full bg-light-surface-container p-1 border border-light-outline-variant/50"
            >
              {(['fr', 'ar', 'en'] as Language[]).map((l) => (
                <button
                  key={l}
                  type="button"
                  onClick={() => setLang(l)}
                  className={`px-2.5 py-1 rounded-full font-label text-label-sm uppercase transition-colors whitespace-nowrap shrink-0 ${
                    lang === l
                      ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                      : 'text-light-on-surface-variant hover:text-deep-sage'
                  }`}
                >
                  {l.toUpperCase()}
                </button>
              ))}
            </div>

            {route === 'appointment' ? (
              <button
                type="button"
                onClick={() => handleNav('services')}
                className="inline-flex items-center gap-1.5 font-label text-label-lg text-deep-sage hover:text-light-primary whitespace-nowrap shrink-0"
              >
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_back
                </span>
                <span>Retour</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={() => handleNav('appointment')}
                className="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 shadow-sm whitespace-nowrap shrink-0"
              >
                <span className="font-label text-label-lg">{t.cta_rdv}</span>
              </button>
            )}
          </div>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((v) => !v)}
            aria-label="Ouvrir le menu"
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-10 h-10 rounded-full border border-light-outline-variant text-deep-sage"
          >
            <span className="material-symbols-outlined">{mobileMenuOpen ? 'close' : 'menu'}</span>
          </button>
        </div>

        {mobileMenuOpen && (
          <div className="md:hidden bg-light-surface-container-lowest border-t border-light-outline-variant/60 px-6 py-4 flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.route}
                type="button"
                onClick={() => handleNav(item.route)}
                className={`text-left font-label text-label-lg py-1.5 ${
                  isNavActive(item.route) ? 'text-light-primary' : 'text-deep-sage'
                }`}
              >
                {item.label}
              </button>
            ))}
            <div className="flex items-center justify-between pt-3 border-t border-light-outline-variant/40">
              <div className="inline-flex gap-1">
                {(['fr', 'ar', 'en'] as Language[]).map((l) => (
                  <button
                    key={l}
                    type="button"
                    onClick={() => setLang(l)}
                    className={`px-3 py-1 rounded-full text-label-sm font-label uppercase ${
                      lang === l
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-deep-sage'
                    }`}
                  >
                    {l.toUpperCase()}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => handleNav('appointment')}
                className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                {t.cta_rdv_short}
              </button>
            </div>
          </div>
        )}
      </header>

      <main className="flex-1">{children}</main>

      {/* Footer */}
      {variant === 'compact-footer' ? (
        <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant/60 py-10 mt-12">
          <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row justify-between items-center gap-4 text-label-sm text-light-on-surface-variant">
            <span>© 2026 El Nour Esthétique — Larbaâ, Blida, Algérie</span>
            <button
              type="button"
              onClick={() => handleNav('admin-dashboard')}
              className="inline-flex items-center gap-1.5 text-deep-sage hover:text-light-primary font-label"
            >
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                lock
              </span>
              <span>{t.footer_admin}</span>
            </button>
          </div>
        </footer>
      ) : (
        <footer className="bg-light-surface-container-lowest border-t border-light-outline-variant/60 py-12">
          <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-12 gap-8 items-start">
            <div className="md:col-span-5 flex items-start gap-4">
              <SafeImage
                src={CLINIC_IMAGES.logo}
                alt="Logo El Nour Esthétique"
                className="w-14 h-14 rounded-lg object-cover border border-light-outline-variant/50 shrink-0"
              />
              <div className="flex flex-col gap-1">
                <span className="font-headline text-title-md text-deep-sage">EL NOUR ESTHÉTIQUE</span>
                <span className="font-body text-body-md text-light-on-surface-variant">
                  El Nour Health Care – عيادة النور الطبية
                </span>
                <span className="font-label text-label-sm text-light-tertiary">Larbaâ, Blida, Algérie</span>
              </div>
            </div>

            <div className="md:col-span-4 flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-wider text-deep-sage">
                {t.footer_nav}
              </span>
              <div className="grid grid-cols-2 gap-2 text-body-md text-light-on-surface-variant">
                <button type="button" onClick={() => handleNav('home')} className="text-left hover:text-light-primary">
                  {t.nav_home}
                </button>
                <button type="button" onClick={() => handleNav('services')} className="text-left hover:text-light-primary">
                  {t.nav_services}
                </button>
                <button type="button" onClick={() => handleNav('about')} className="text-left hover:text-light-primary">
                  {t.nav_about}
                </button>
                <button type="button" onClick={() => handleNav('contact')} className="text-left hover:text-light-primary">
                  {t.nav_contact}
                </button>
                <button
                  type="button"
                  onClick={() => handleNav('appointment')}
                  className="text-left hover:text-light-primary"
                >
                  {t.cta_rdv_short}
                </button>
              </div>
            </div>

            <div className="md:col-span-3 flex flex-col gap-2 md:items-end">
              <span className="font-label text-label-sm uppercase tracking-wider text-deep-sage">
                {t.footer_portal}
              </span>
              <button
                type="button"
                onClick={() => handleNav('admin-dashboard')}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border border-light-outline-variant text-deep-sage hover:bg-light-surface-container font-label text-label-sm transition-colors duration-150"
              >
                <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                  lock
                </span>
                <span>{t.footer_admin}</span>
              </button>
            </div>
          </div>
          <div className="max-w-6xl mx-auto px-6 mt-8 pt-6 border-t border-light-outline-variant/40 flex flex-col sm:flex-row justify-between items-center gap-2 text-label-sm text-light-on-surface-variant">
            <span>{t.footer_rights}</span>
            <span>{t.footer_note}</span>
          </div>
        </footer>
      )}
    </div>
  );
};
