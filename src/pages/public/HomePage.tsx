import React from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { SafeImage } from '../../components/SafeImage';
import { useClinic } from '../../context/ClinicContext';
import { CLINIC_IMAGES } from '../../data/initialData';

export const HomePage: React.FC = () => {
  const { navigate, t } = useClinic();

  return (
    <PublicLayout>
      {/* Hero Section */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6 py-16 md:py-24 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
          <div className="lg:col-span-6 flex flex-col gap-6">
            <div className="inline-flex items-center gap-2 self-start px-3.5 py-1.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
                spa
              </span>
              <span className="font-label text-label-sm">{t.hero_badge}</span>
            </div>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-sage text-balance">
              {t.hero_title}
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
              {t.hero_sub}
            </p>
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <button
                type="button"
                onClick={() => navigate('appointment')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container transition-colors duration-150 shadow-sm"
              >
                <span className="font-label text-label-lg">{t.cta_rdv}</span>
                <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                  arrow_forward
                </span>
              </button>
              <button
                type="button"
                onClick={() => navigate('services')}
                className="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-light-surface-container-lowest text-deep-sage border border-light-outline-variant hover:bg-light-secondary-container transition-colors duration-150"
              >
                <span className="font-label text-label-lg">{t.cta_services}</span>
              </button>
            </div>
          </div>

          <div className="lg:col-span-6">
            <div className="relative rounded-xl overflow-hidden shadow-md border border-light-outline-variant/50 bg-light-surface-container-lowest p-2">
              <SafeImage
                src={CLINIC_IMAGES.heroClinic}
                alt="Espace d'accueil et de soin El Nour Esthétique à Larbaâ, Blida"
                className="w-full h-[380px] md:h-[440px] object-cover rounded-lg"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Introduction to El Nour Esthétique */}
      <section className="py-16 md:py-20 bg-light-surface">
        <div className="max-w-4xl mx-auto px-6 text-center flex flex-col items-center gap-5">
          <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
            {t.approach_kicker}
          </span>
          <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage text-balance">
            {t.approach_title}
          </h2>
          <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose text-pretty">
            {t.approach_body}
          </p>
        </div>
      </section>

      {/* Services Overview: Esthétique Médicale & Nutrition */}
      <section className="py-16 bg-light-surface-container-low border-y border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
                {t.poles_kicker}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
                {t.poles_title}
              </h2>
            </div>
            <button
              type="button"
              onClick={() => navigate('services')}
              className="inline-flex items-center gap-1.5 font-label text-label-lg text-light-primary hover:underline self-start md:self-auto"
            >
              <span>{t.explore_all}</span>
              <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
                arrow_forward
              </span>
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8 items-stretch">
            {/* Medical Aesthetics Card */}
            <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <SafeImage
                  src={CLINIC_IMAGES.aestheticsFacial}
                  alt="Pôle Esthétique médicale"
                  className="w-full h-60 object-cover"
                />
                <div className="p-7 flex flex-col gap-3">
                  <span className="font-label text-label-sm text-light-tertiary uppercase tracking-wider">
                    {t.cat_a_label}
                  </span>
                  <h3 className="font-headline text-headline-md text-deep-sage">{t.cat_a_title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {t.cat_a_desc}
                  </p>
                </div>
              </div>
              <footer className="px-7 pb-7 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('services', { hashAnchor: 'esthetique' })}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
                >
                  {t.cat_a_btn}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('service-detail', { serviceId: 'eval-esthetique' })}
                  className="px-4 py-2.5 rounded-full text-deep-sage hover:bg-light-surface-container font-label text-label-lg transition-colors duration-150"
                >
                  {t.learn_more}
                </button>
              </footer>
            </article>

            {/* Nutrition Card */}
            <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-hidden shadow-sm flex flex-col justify-between">
              <div>
                <SafeImage
                  src={CLINIC_IMAGES.nutritionConsultation}
                  alt="Pôle Nutrition"
                  className="w-full h-60 object-cover"
                />
                <div className="p-7 flex flex-col gap-3">
                  <span className="font-label text-label-sm text-light-tertiary uppercase tracking-wider">
                    {t.cat_b_label}
                  </span>
                  <h3 className="font-headline text-headline-md text-deep-sage">{t.cat_b_title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant text-pretty">
                    {t.cat_b_desc}
                  </p>
                </div>
              </div>
              <footer className="px-7 pb-7 pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="button"
                  onClick={() => navigate('services', { hashAnchor: 'nutrition' })}
                  className="px-5 py-2.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container transition-colors duration-150"
                >
                  {t.cat_b_btn}
                </button>
                <button
                  type="button"
                  onClick={() => navigate('service-detail', { serviceId: 'consultation-nutrition' })}
                  className="px-4 py-2.5 rounded-full text-deep-sage hover:bg-light-surface-container font-label text-label-lg transition-colors duration-150"
                >
                  {t.learn_more}
                </button>
              </footer>
            </article>
          </div>
        </div>
      </section>

      {/* Why Choose Our Clinic + Patient Information */}
      <section className="py-16 md:py-20 bg-light-surface">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
          <div className="lg:col-span-7 flex flex-col gap-6">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
                {t.why_kicker}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
                {t.why_title}
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
              <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 flex flex-col gap-2 shadow-sm">
                <span className="material-symbols-outlined text-light-primary text-[26px]" aria-hidden="true">
                  verified_user
                </span>
                <h3 className="font-title text-title-md text-deep-sage">{t.why_1_title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{t.why_1_desc}</p>
              </div>
              <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 flex flex-col gap-2 shadow-sm">
                <span className="material-symbols-outlined text-light-primary text-[26px]" aria-hidden="true">
                  psychology
                </span>
                <h3 className="font-title text-title-md text-deep-sage">{t.why_2_title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{t.why_2_desc}</p>
              </div>
              <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 flex flex-col gap-2 shadow-sm">
                <span className="material-symbols-outlined text-light-primary text-[26px]" aria-hidden="true">
                  eco
                </span>
                <h3 className="font-title text-title-md text-deep-sage">{t.why_3_title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{t.why_3_desc}</p>
              </div>
              <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 flex flex-col gap-2 shadow-sm">
                <span className="material-symbols-outlined text-light-primary text-[26px]" aria-hidden="true">
                  event_available
                </span>
                <h3 className="font-title text-title-md text-deep-sage">{t.why_4_title}</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">{t.why_4_desc}</p>
              </div>
            </div>
          </div>

          {/* Patient Information Box */}
          <aside className="lg:col-span-5 bg-light-surface-container-low rounded-xl border border-light-outline-variant/60 p-8 flex flex-col gap-5">
            <div className="flex items-center gap-3">
              <span className="material-symbols-outlined text-light-tertiary text-[26px]" aria-hidden="true">
                info
              </span>
              <h2 className="font-headline text-headline-md text-deep-sage">{t.patient_info_title}</h2>
            </div>
            <p className="font-body text-body-md text-light-on-surface-variant">{t.patient_info_intro}</p>
            <ul className="flex flex-col gap-3 text-body-md text-light-on-surface">
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>{t.patient_info_1}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>{t.patient_info_2}</span>
              </li>
              <li className="flex items-start gap-2.5">
                <span className="material-symbols-outlined text-light-primary text-[18px] mt-0.5 shrink-0" aria-hidden="true">
                  check_circle
                </span>
                <span>{t.patient_info_3}</span>
              </li>
            </ul>
            <button
              type="button"
              onClick={() => navigate('appointment')}
              className="mt-2 inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg transition-colors duration-150"
            >
              <span>{t.patient_info_cta}</span>
            </button>
          </aside>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-16 bg-light-surface-container-low border-t border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
                {t.testimonials_kicker}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
                {t.testimonials_title}
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm self-start md:self-auto">
              {t.testimonials_badge}
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col justify-between gap-4">
              <p className="font-body text-body-md text-light-on-surface italic text-pretty">
                « Un accueil très serein dès l'arrivée. Les explications ont été claires, sans précipitation, et le suivi
                s'est fait avec beaucoup de bienveillance. »
              </p>
              <div className="pt-3 border-t border-light-outline-variant/40 flex items-center justify-between">
                <span className="font-label text-label-lg text-deep-sage">Patiente A. (Modèle)</span>
                <span className="font-label text-label-sm text-light-tertiary">Esthétique médicale</span>
              </div>
            </article>
            <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col justify-between gap-4">
              <p className="font-body text-body-md text-light-on-surface italic text-pretty">
                « Le bilan nutritionnel m'a permis d'avancer à mon rythme avec des conseils adaptés à mon quotidien,
                sans contrainte excessive. »
              </p>
              <div className="pt-3 border-t border-light-outline-variant/40 flex items-center justify-between">
                <span className="font-label text-label-lg text-deep-sage">Patient B. (Modèle)</span>
                <span className="font-label text-label-sm text-light-tertiary">Nutrition</span>
              </div>
            </article>
            <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col justify-between gap-4">
              <p className="font-body text-body-md text-light-on-surface italic text-pretty">
                « Lieu apaisant et équipe à l'écoute à Larbaâ. On se sent en confiance du premier contact jusqu'au suivi
                après séance. »
              </p>
              <div className="pt-3 border-t border-light-outline-variant/40 flex items-center justify-between">
                <span className="font-label text-label-lg text-deep-sage">Patiente C. (Modèle)</span>
                <span className="font-label text-label-sm text-light-tertiary">Suivi global</span>
              </div>
            </article>
          </div>
        </div>
      </section>

      {/* Location & Contact Strip */}
      <section className="py-16 bg-light-surface">
        <div className="max-w-6xl mx-auto px-6">
          <div className="bg-deep-sage text-light-on-primary rounded-xl p-8 md:p-12 grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-7 flex flex-col gap-3">
              <span className="font-label text-label-sm uppercase tracking-widest text-champagne-soft">
                {t.location_kicker}
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-light-on-primary">
                {t.location_title}
              </h2>
              <p className="font-body text-body-md text-mint-soft">{t.location_desc}</p>
            </div>
            <div className="md:col-span-5 flex flex-wrap md:justify-end gap-3">
              <button
                type="button"
                onClick={() => navigate('contact')}
                className="px-6 py-3 rounded-full bg-light-surface-container-lowest text-deep-sage font-label text-label-lg hover:bg-mint-soft transition-colors duration-150"
              >
                {t.location_btn}
              </button>
              <button
                type="button"
                onClick={() => navigate('appointment')}
                className="px-6 py-3 rounded-full bg-light-tertiary text-light-on-tertiary font-label text-label-lg hover:opacity-90 transition-opacity duration-150"
              >
                {t.cta_rdv_short}
              </button>
            </div>
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
