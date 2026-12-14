import React, { useState } from 'react';
import { useClinic } from '../context/ClinicContext';
import { CLINIC_IMAGES } from '../data/initialData';
import { AppRoute, StaffRole } from '../types/clinic';
import { SafeImage } from './SafeImage';

interface AdminLayoutProps {
  title: string;
  headerRight?: React.ReactNode;
  showSearchAndAuth?: boolean;
  children: React.ReactNode;
}

export const AdminLayout: React.FC<AdminLayoutProps> = ({
  title,
  headerRight,
  showSearchAndAuth = false,
  children,
}) => {
  const {
    route,
    navigate,
    activeRole,
    staffEmail,
    setStaffAuth,
    toggleRtlQuick,
    clinicInfo,
    updateClinicInfo,
    messages,
    resetDemoData,
  } = useClinic();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [authModalOpen, setAuthModalOpen] = useState(false);
  const [settingsTab, setSettingsTab] = useState<'role' | 'clinic' | 'messages'>('role');
  const [quickSearch, setQuickSearch] = useState('');

  // Local form state for modal
  const [emailInput, setEmailInput] = useState(staffEmail);
  const [roleInput, setRoleInput] = useState<StaffRole>(activeRole);
  const [addressInput, setAddressInput] = useState(clinicInfo.address);
  const [phoneInput, setPhoneInput] = useState(clinicInfo.phone);
  const [whatsappInput, setWhatsappInput] = useState(clinicInfo.whatsapp);
  const [hoursInput, setHoursInput] = useState(clinicInfo.hours);
  const [savedNotice, setSavedNotice] = useState(false);

  const navItems: { route: AppRoute; icon: string; label: string }[] = [
    { route: 'admin-dashboard', icon: 'dashboard', label: 'Tableau de bord' },
    { route: 'admin-clients', icon: 'group', label: 'Clients' },
    { route: 'admin-appointments', icon: 'calendar_month', label: 'Rendez-vous' },
    { route: 'services', icon: 'spa', label: 'Services' },
    { route: 'admin-sessions', icon: 'clinical_notes', label: 'Séances' },
    { route: 'admin-nutrition', icon: 'nutrition', label: 'Suivi nutritionnel' },
    { route: 'admin-payments', icon: 'payments', label: 'Paiements' },
    { route: 'admin-reports', icon: 'analytics', label: 'Rapports' },
  ];

  const handleQuickSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!quickSearch.trim()) return;
    navigate('admin-clients');
  };

  const handleSaveRole = () => {
    setStaffAuth(emailInput, roleInput);
    setAuthModalOpen(false);
  };

  const handleSaveClinicSettings = (e: React.FormEvent) => {
    e.preventDefault();
    updateClinicInfo({
      address: addressInput,
      phone: phoneInput,
      whatsapp: whatsappInput,
      hours: hoursInput,
    });
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2500);
  };

  return (
    <div className="bg-light-surface text-light-on-surface font-body min-h-screen flex">
      {/* Mobile Sidebar Backdrop */}
      {sidebarOpen && (
        <div
          className="fixed inset-0 z-40 bg-light-scrim/40 lg:hidden"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Sidebar Navigation */}
      <aside
        className={`${
          sidebarOpen ? 'flex fixed inset-y-0 left-0 z-50' : 'hidden'
        } lg:flex w-64 shrink-0 flex-col bg-light-surface-container-lowest border-r border-light-outline-variant/60 min-h-screen justify-between`}
      >
        <div className="p-5 flex flex-col gap-6">
          <div className="flex items-center justify-between pb-4 border-b border-light-outline-variant/50">
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                navigate('admin-dashboard');
              }}
              className="flex items-center gap-3 text-left"
            >
              <SafeImage
                src={CLINIC_IMAGES.logo}
                alt="Logo El Nour Esthétique"
                className="w-10 h-10 rounded-lg object-cover border border-light-outline-variant/50 shrink-0"
              />
              <div className="flex flex-col">
                <span className="font-headline text-title-md text-deep-sage leading-tight">EL NOUR</span>
                <span className="font-label text-label-sm text-light-tertiary">Gestion Clinique</span>
              </div>
            </button>
            <button
              type="button"
              onClick={() => setSidebarOpen(false)}
              className="lg:hidden p-1.5 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container"
              aria-label="Fermer le menu"
            >
              <span className="material-symbols-outlined text-[20px]">close</span>
            </button>
          </div>

          <nav aria-label="Menu administration" className="flex flex-col gap-1">
            {navItems.map((item) => {
              const active = route === item.route;
              return (
                <button
                  key={item.route}
                  type="button"
                  onClick={() => {
                    setSidebarOpen(false);
                    navigate(item.route);
                  }}
                  className={`flex items-center gap-3 px-3.5 py-2.5 rounded-lg font-label text-label-lg text-left transition-colors duration-150 ${
                    active
                      ? 'bg-light-secondary-container text-light-on-secondary-container'
                      : 'text-light-on-surface-variant hover:bg-light-surface-container'
                  }`}
                >
                  <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                    {item.icon}
                  </span>
                  <span className="whitespace-nowrap truncate">{item.label}</span>
                </button>
              );
            })}
            <button
              type="button"
              onClick={() => {
                setSidebarOpen(false);
                setSettingsTab('clinic');
                setAuthModalOpen(true);
              }}
              className="flex items-center gap-3 px-3.5 py-2.5 rounded-lg text-light-on-surface-variant hover:bg-light-surface-container font-label text-label-lg text-left"
            >
              <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                settings
              </span>
              <span>Paramètres</span>
            </button>
          </nav>
        </div>

        <div className="p-5 border-t border-light-outline-variant/50 flex flex-col gap-2">
          <div className="px-3 py-2 rounded-lg bg-light-surface-container-low flex items-center gap-2">
            <span className="material-symbols-outlined text-light-primary text-[18px]" aria-hidden="true">
              verified_user
            </span>
            <div className="flex flex-col">
              <span className="font-label text-label-sm text-deep-sage">Rôle : {activeRole}</span>
              <span className="font-body text-label-sm text-light-on-surface-variant">Accès protégé</span>
            </div>
          </div>
          <button
            type="button"
            onClick={() => navigate('home')}
            className="flex items-center gap-2 px-3 py-2 rounded-lg text-light-primary hover:bg-light-surface-container font-label text-label-sm text-left"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              open_in_new
            </span>
            <span>Voir le site public</span>
          </button>
        </div>
      </aside>

      {/* Main Workspace */}
      <div className="flex-1 flex flex-col min-w-0">
        <header className="sticky top-0 z-30 bg-light-surface-container-lowest border-b border-light-outline-variant/60 h-16 px-6 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 min-w-0">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              aria-label="Menu"
              className="lg:hidden p-2 rounded-lg border border-light-outline-variant text-deep-sage"
            >
              <span className="material-symbols-outlined">menu</span>
            </button>
            <h1 className="font-headline text-headline-md text-deep-sage truncate">{title}</h1>
          </div>

          <div className="flex items-center gap-3 shrink-0">
            {showSearchAndAuth ? (
              <>
                <form onSubmit={handleQuickSearchSubmit} className="hidden sm:flex items-center relative">
                  <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 pointer-events-none">
                    search
                  </span>
                  <input
                    type="search"
                    value={quickSearch}
                    onChange={(e) => setQuickSearch(e.target.value)}
                    placeholder="Rechercher un dossier..."
                    className="pl-9 pr-4 py-1.5 rounded-full bg-light-surface-container border border-light-outline-variant/60 text-body-md w-56 focus:outline-none focus:border-light-primary"
                  />
                </form>
                <button
                  type="button"
                  onClick={toggleRtlQuick}
                  className="px-3 py-1.5 rounded-full border border-light-outline-variant font-label text-label-sm text-deep-sage hover:bg-light-surface-container whitespace-nowrap"
                >
                  FR / AR
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setSettingsTab('role');
                    setAuthModalOpen(true);
                  }}
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm whitespace-nowrap"
                >
                  <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                    lock
                  </span>
                  <span>Connexion / Rôle</span>
                </button>
              </>
            ) : (
              headerRight
            )}
          </div>
        </header>

        <main className="p-6 md:p-8 flex flex-col gap-6 max-w-7xl w-full mx-auto">{children}</main>
      </div>

      {/* Secure Login, Role-Based Access & Clinic Settings Modal */}
      {authModalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Accès sécurisé & Paramètres"
        >
          <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-7 max-w-lg w-full shadow-lg flex flex-col gap-5 max-h-[90vh] overflow-y-auto">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-light-primary" aria-hidden="true">
                  lock
                </span>
                <h2 className="font-headline text-headline-md text-deep-sage">Accès sécurisé &amp; Paramètres</h2>
              </div>
              <button
                type="button"
                onClick={() => setAuthModalOpen(false)}
                aria-label="Fermer"
                className="p-1.5 rounded-full hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined text-[20px]">close</span>
              </button>
            </div>

            <div
              role="tablist"
              className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container border border-light-outline-variant/50 self-start"
            >
              <button
                type="button"
                onClick={() => setSettingsTab('role')}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-sm ${
                  settingsTab === 'role'
                    ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Rôle actif
              </button>
              <button
                type="button"
                onClick={() => setSettingsTab('clinic')}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-sm ${
                  settingsTab === 'clinic'
                    ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Coordonnées clinique
              </button>
              <button
                type="button"
                onClick={() => setSettingsTab('messages')}
                className={`px-3.5 py-1.5 rounded-full font-label text-label-sm ${
                  settingsTab === 'messages'
                    ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                    : 'text-light-on-surface-variant'
                }`}
              >
                Messages ({messages.length})
              </button>
            </div>

            {settingsTab === 'role' && (
              <div className="flex flex-col gap-4">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Les dossiers patients et informations de santé sont protégés et accessibles uniquement aux utilisateurs
                  autorisés selon leur rôle.
                </p>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-sage">Identifiant professionnel</span>
                  <input
                    type="text"
                    value={emailInput}
                    onChange={(e) => setEmailInput(e.target.value)}
                    className="px-4 py-2 rounded-md border border-light-outline-variant text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-sage">Rôle actif (démonstration)</span>
                  <select
                    value={roleInput}
                    onChange={(e) => setRoleInput(e.target.value as StaffRole)}
                    className="px-4 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
                  >
                    <option value="Direction">Direction (Accès complet)</option>
                    <option value="Médecin">Médecin (Dossiers &amp; Séances)</option>
                    <option value="Secrétariat">Secrétariat (Rendez-vous &amp; Accueil)</option>
                  </select>
                </label>
                <div className="flex items-center justify-between pt-2">
                  <button
                    type="button"
                    onClick={() => {
                      resetDemoData();
                      setAuthModalOpen(false);
                    }}
                    className="font-label text-label-sm text-light-error hover:underline"
                  >
                    Réinitialiser les données démo
                  </button>
                  <button
                    type="button"
                    onClick={handleSaveRole}
                    className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                  >
                    Valider l'accès
                  </button>
                </div>
              </div>
            )}

            {settingsTab === 'clinic' && (
              <form onSubmit={handleSaveClinicSettings} className="flex flex-col gap-4">
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Ces informations sont synchronisées directement avec la page Contact et le pied de page du site public.
                </p>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-deep-sage">Adresse exacte</span>
                  <input
                    type="text"
                    value={addressInput}
                    onChange={(e) => setAddressInput(e.target.value)}
                    className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-deep-sage">Téléphone</span>
                  <input
                    type="text"
                    value={phoneInput}
                    onChange={(e) => setPhoneInput(e.target.value)}
                    className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-deep-sage">WhatsApp</span>
                  <input
                    type="text"
                    value={whatsappInput}
                    onChange={(e) => setWhatsappInput(e.target.value)}
                    className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1">
                  <span className="font-label text-label-sm text-deep-sage">Horaires d'ouverture</span>
                  <input
                    type="text"
                    value={hoursInput}
                    onChange={(e) => setHoursInput(e.target.value)}
                    className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                  />
                </label>
                {savedNotice && (
                  <div className="p-3 rounded-lg bg-success-container text-on-success-container font-label text-label-sm">
                    Coordonnées mises à jour sur le site public.
                  </div>
                )}
                <div className="flex justify-end gap-2 pt-1">
                  <button
                    type="submit"
                    className="px-6 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                  >
                    Enregistrer
                  </button>
                </div>
              </form>
            )}

            {settingsTab === 'messages' && (
              <div className="flex flex-col gap-3">
                {messages.length === 0 ? (
                  <p className="font-body text-body-md text-light-on-surface-variant py-4 text-center">
                    Aucun message reçu depuis le formulaire de contact public pour le moment.
                  </p>
                ) : (
                  messages.map((m) => (
                    <div
                      key={m.id}
                      className="p-3.5 rounded-lg bg-light-surface-container-low border border-light-outline-variant/50 flex flex-col gap-1"
                    >
                      <div className="flex justify-between items-center">
                        <strong className="text-deep-sage text-body-md">{m.name}</strong>
                        <span className="font-mono text-label-sm text-light-on-surface-variant">{m.phone}</span>
                      </div>
                      <span className="font-label text-label-sm text-light-tertiary">
                        {m.subject || 'Message général'}
                      </span>
                      <p className="font-body text-body-md text-light-on-surface">{m.message}</p>
                    </div>
                  ))
                )}
              </div>
            )}
          </div>
        </div>
      )}
    </div>
  );
};
