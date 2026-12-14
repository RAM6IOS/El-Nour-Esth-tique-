import React from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { SafeImage } from '../../components/SafeImage';
import { useClinic } from '../../context/ClinicContext';

export const ServicesPage: React.FC = () => {
  const { services, navigate } = useClinic();

  const aestheticsServices = services.filter((s) => s.category === 'Esthétique médicale');
  const nutritionServices = services.filter((s) => s.category === 'Nutrition');

  return (
    <PublicLayout variant="compact-footer">
      {/* Page Intro */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant/40 py-14">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-4">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
            Répertoire des soins
          </span>
          <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-sage">Nos Services</h1>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
            Découvrez les structures de services proposées par El Nour Esthétique, réparties en deux pôles distincts.
            La disponibilité effective de chaque prestation est confirmée par la clinique lors de votre demande.
          </p>
          <div className="inline-flex items-center gap-2 self-start px-4 py-2 rounded-lg bg-light-tertiary-container text-light-on-tertiary-container mt-2">
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              info
            </span>
            <span className="font-label text-label-sm">
              Structures de contenu éditables — aucune disponibilité ou résultat médical n'est garanti sans avis du
              praticien.
            </span>
          </div>
        </div>
      </section>

      {/* Category A: Esthétique Médicale */}
      <section id="esthetique" className="py-16 bg-light-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-2 mb-10">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">Catégorie A</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
              Esthétique médicale
            </h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Fiches de services éditables par l'équipe de la clinique pour présenter les soins du visage, de la peau et
              l'accompagnement esthétique médical.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {aestheticsServices.map((srv) => (
              <article
                key={srv.id}
                className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <SafeImage src={srv.imageUrl} alt={srv.title} className="w-full h-48 object-cover" />
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-deep-sage">{srv.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{srv.shortDescription}</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-3 border-t border-light-outline-variant/40 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('service-detail', { serviceId: srv.id })}
                    className="px-4 py-2 rounded-full bg-light-surface-container text-deep-sage hover:bg-light-secondary-container font-label text-label-sm transition-colors duration-150"
                  >
                    Plus d'informations
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('appointment', {
                        bookingCategory: srv.category,
                        bookingService: srv.title,
                      })
                    }
                    className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm transition-colors duration-150"
                  >
                    Demander un RDV
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* Category B: Nutrition */}
      <section id="nutrition" className="py-16 bg-light-surface-container-low border-t border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col gap-2 mb-10">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">Catégorie B</span>
            <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">Nutrition</h2>
            <p className="font-body text-body-md text-light-on-surface-variant max-w-prose">
              Section dédiée à l'accompagnement nutritionnel. Les intitulés et modalités sont personnalisables par la
              clinique.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-7 items-stretch">
            {nutritionServices.map((srv) => (
              <article
                key={srv.id}
                className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-hidden shadow-sm flex flex-col justify-between"
              >
                <div>
                  <SafeImage src={srv.imageUrl} alt={srv.title} className="w-full h-48 object-cover" />
                  <div className="p-6 flex flex-col gap-2">
                    <h3 className="font-title text-title-lg text-deep-sage">{srv.title}</h3>
                    <p className="font-body text-body-md text-light-on-surface-variant">{srv.shortDescription}</p>
                  </div>
                </div>
                <footer className="px-6 pb-6 pt-3 border-t border-light-outline-variant/40 flex flex-wrap items-center gap-2">
                  <button
                    type="button"
                    onClick={() => navigate('service-detail', { serviceId: srv.id })}
                    className="px-4 py-2 rounded-full bg-light-surface-container text-deep-sage hover:bg-light-secondary-container font-label text-label-sm transition-colors duration-150"
                  >
                    Plus d'informations
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      navigate('appointment', {
                        bookingCategory: srv.category,
                        bookingService: srv.title,
                      })
                    }
                    className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm transition-colors duration-150"
                  >
                    Demander un RDV
                  </button>
                </footer>
              </article>
            ))}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
