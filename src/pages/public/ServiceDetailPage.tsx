import React from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { SafeImage } from '../../components/SafeImage';
import { useClinic } from '../../context/ClinicContext';

export const ServiceDetailPage: React.FC = () => {
  const { services, selectedServiceId, navigate } = useClinic();

  const currentService = services.find((s) => s.id === selectedServiceId) ?? services[0];
  const isNutrition = currentService.category === 'Nutrition';

  const switchToCategoryModel = (cat: 'Esthétique médicale' | 'Nutrition') => {
    const match = services.find((s) => s.category === cat);
    if (match) {
      navigate('service-detail', { serviceId: match.id });
    }
  };

  return (
    <PublicLayout variant="compact-footer">
      <div className="py-12">
        <div className="max-w-5xl mx-auto px-6 flex flex-col gap-10">
          {/* Breadcrumb + Template Switcher */}
          <div className="flex flex-wrap items-center justify-between gap-4">
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-deep-sage hover:text-light-primary"
            >
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_back
              </span>
              <span>Retour aux services</span>
            </button>

            <div className="flex flex-wrap items-center gap-3">
              <div
                role="tablist"
                aria-label="Aperçu du modèle de fiche"
                className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container border border-light-outline-variant/50"
              >
                <button
                  type="button"
                  onClick={() => switchToCategoryModel('Esthétique médicale')}
                  className={`px-4 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                    !isNutrition
                      ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  Modèle Esthétique
                </button>
                <button
                  type="button"
                  onClick={() => switchToCategoryModel('Nutrition')}
                  className={`px-4 py-1.5 rounded-full font-label text-label-sm transition-colors ${
                    isNutrition
                      ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                      : 'text-light-on-surface-variant'
                  }`}
                >
                  Modèle Nutrition
                </button>
              </div>
            </div>
          </div>

          {/* Service Hero */}
          <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-hidden shadow-sm grid grid-cols-1 md:grid-cols-12">
            <div className="md:col-span-5">
              <SafeImage
                src={currentService.imageUrl}
                alt={currentService.title}
                className="w-full h-full min-h-[260px] object-cover"
              />
            </div>
            <div className="md:col-span-7 p-8 flex flex-col justify-between gap-6">
              <div className="flex flex-col gap-3">
                <span className="self-start px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
                  {currentService.category}
                </span>
                <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
                  {currentService.title}
                </h1>
                <p className="font-body text-body-lg text-light-on-surface-variant">{currentService.heroIntro}</p>
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                <button
                  type="button"
                  onClick={() =>
                    navigate('appointment', {
                      bookingCategory: currentService.category,
                      bookingService: currentService.title,
                    })
                  }
                  className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors duration-150"
                >
                  <span>Demander un rendez-vous</span>
                  <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                    arrow_forward
                  </span>
                </button>
              </div>
            </div>
          </section>

          {/* Description + General Info + Preparation */}
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
            <section className="md:col-span-7 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-8 flex flex-col gap-5 shadow-sm">
              <h2 className="font-headline text-headline-md text-deep-sage">Description du service</h2>
              <p className="font-body text-body-md text-light-on-surface leading-relaxed">
                {currentService.fullDescription}
              </p>
              <h3 className="font-title text-title-md text-deep-sage pt-2">Informations générales</h3>
              <ul className="flex flex-col gap-2.5 text-body-md text-light-on-surface-variant">
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                    schedule
                  </span>
                  <span>{currentService.durationHint}</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                    shield
                  </span>
                  <span>Échange confidentiel et dossier protégé au sein de l'établissement.</span>
                </li>
              </ul>
            </section>

            <aside className="md:col-span-5 bg-light-surface-container-low rounded-xl border border-light-outline-variant/60 p-8 flex flex-col gap-4">
              <div className="flex items-center gap-2">
                <span className="material-symbols-outlined text-light-tertiary text-[22px]" aria-hidden="true">
                  fact_check
                </span>
                <h2 className="font-headline text-headline-md text-deep-sage">Préparation du patient</h2>
              </div>
              <p className="font-body text-body-md text-light-on-surface-variant">
                Lorsque la clinique fournit des consignes spécifiques pour ce soin, elles apparaissent ici :
              </p>
              <ul className="flex flex-col gap-2.5 text-body-md text-light-on-surface">
                {currentService.preparation.map((item, idx) => (
                  <li key={idx} className="flex items-start gap-2">
                    <span className="material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                      check
                    </span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </aside>
          </div>

          {/* FAQ Accordion */}
          <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-8 shadow-sm flex flex-col gap-4">
            <h2 className="font-headline text-headline-md text-deep-sage">Questions fréquentes</h2>
            <div className="divide-y divide-light-outline-variant/40">
              <details className="py-4 group" open>
                <summary className="flex items-center justify-between cursor-pointer font-title text-title-md text-deep-sage list-none">
                  <span>Ma demande en ligne confirme-t-elle immédiatement mon rendez-vous ?</span>
                  <span className="material-symbols-outlined text-light-primary">expand_more</span>
                </summary>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                  Non. Une demande envoyée en ligne est enregistrée par notre secrétariat qui vous contacte pour
                  confirmer l'horaire définitif selon les disponibilités de la clinique.
                </p>
              </details>
              <details className="py-4 group">
                <summary className="flex items-center justify-between cursor-pointer font-title text-title-md text-deep-sage list-none">
                  <span>Où se situe la clinique El Nour Esthétique ?</span>
                  <span className="material-symbols-outlined text-light-primary">expand_more</span>
                </summary>
                <p className="mt-2 font-body text-body-md text-light-on-surface-variant">
                  La clinique est située à Larbaâ, dans la wilaya de Blida, en Algérie. Les détails d'accès figurent
                  sur la page Contact.
                </p>
              </details>
            </div>
          </section>
        </div>
      </div>
    </PublicLayout>
  );
};
