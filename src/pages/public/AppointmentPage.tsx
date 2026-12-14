import React, { useEffect, useState } from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { useClinic } from '../../context/ClinicContext';
import { ServiceCategory } from '../../types/clinic';

export const AppointmentPage: React.FC = () => {
  const { services, bookingPreselect, submitAppointmentRequest, navigate } = useClinic();

  const [step, setStep] = useState<number>(1);
  const [submitted, setSubmitted] = useState(false);

  const [category, setCategory] = useState<ServiceCategory>(bookingPreselect.category);
  const [selectedService, setSelectedService] = useState<string>(bookingPreselect.serviceTitle);
  const [date, setDate] = useState<string>('2026-12-16');
  const [time, setTime] = useState<string>('09:30');
  const [clientName, setClientName] = useState<string>('Amira Benali');
  const [clientPhone, setClientPhone] = useState<string>('0550 12 34 56');
  const [contactMethod, setContactMethod] = useState<'Appel téléphonique' | 'WhatsApp'>('Appel téléphonique');
  const [message, setMessage] = useState<string>('');
  const [validationError, setValidationError] = useState<string>('');

  const filteredServices = services.filter((s) => s.category === category);

  useEffect(() => {
    setCategory(bookingPreselect.category);
    setSelectedService(bookingPreselect.serviceTitle);
  }, [bookingPreselect]);

  const handleCategoryChange = (cat: ServiceCategory) => {
    setCategory(cat);
    const first = services.find((s) => s.category === cat);
    if (first) setSelectedService(first.title);
  };

  const handleGoToStep5 = () => {
    if (!clientName.trim() || !clientPhone.trim()) {
      setValidationError('Veuillez saisir votre nom complet et votre numéro de téléphone.');
      return;
    }
    setValidationError('');
    setStep(5);
  };

  const handleSubmit = () => {
    submitAppointmentRequest({
      clientName,
      clientPhone,
      category,
      service: selectedService,
      date,
      time,
      contactMethod,
      message,
      status: 'Nouvelle demande',
    });
    setSubmitted(true);
  };

  const formatDisplayDate = (iso: string) => {
    const p = iso.split('-');
    return p.length === 3 ? `${p[2]}/${p[1]}/${p[0]}` : iso;
  };

  const stepLabels = ['Catégorie', 'Service', 'Créneau', 'Coordonnées', 'Vérification'];

  return (
    <PublicLayout variant="compact-footer">
      <div className="py-12">
        <div className="max-w-3xl mx-auto px-6 flex flex-col gap-8">
          <div className="text-center flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
              Prise de rendez-vous en ligne
            </span>
            <h1 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
              Demande de rendez-vous
            </h1>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Une demande de rendez-vous n'est pas automatiquement confirmée. Notre secrétariat vous contactera pour
              valider votre créneau.
            </p>
          </div>

          {/* Step Indicator */}
          <nav aria-label="Étapes de la demande" className="grid grid-cols-5 gap-2">
            {stepLabels.map((label, idx) => {
              const stepNum = idx + 1;
              const active = !submitted && stepNum <= step;
              return (
                <div key={label} className="flex flex-col items-center gap-1.5">
                  <div
                    className={`w-8 h-8 rounded-full flex items-center justify-center font-label text-label-sm tabular-nums ${
                      active || submitted
                        ? 'bg-light-primary text-light-on-primary'
                        : 'bg-light-surface-container text-light-on-surface-variant'
                    }`}
                  >
                    {stepNum}
                  </div>
                  <span
                    className={`font-label text-label-sm hidden sm:inline ${
                      active ? 'text-deep-sage' : 'text-light-on-surface-variant'
                    }`}
                  >
                    {label}
                  </span>
                </div>
              );
            })}
          </nav>

          {/* Wizard Container */}
          <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-8 shadow-sm">
            {submitted ? (
              <section className="flex flex-col items-center text-center gap-4 py-6">
                <div className="w-14 h-14 rounded-full bg-success-container text-on-success-container flex items-center justify-center">
                  <span className="material-symbols-outlined text-[30px]" aria-hidden="true">
                    check_circle
                  </span>
                </div>
                <h2 className="font-headline text-headline-md text-deep-sage">Demande enregistrée avec succès</h2>
                <p className="font-body text-body-md text-light-on-surface-variant max-w-md">
                  Votre demande de rendez-vous a bien été transmise à El Nour Esthétique (statut :{' '}
                  <strong>Nouvelle demande</strong>). Notre équipe vous contactera prochainement pour confirmer le
                  créneau définitif.
                </p>
                <div className="flex flex-wrap items-center justify-center gap-3 mt-2">
                  <button
                    type="button"
                    onClick={() => navigate('home')}
                    className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                  >
                    Retour à l'accueil
                  </button>
                  <button
                    type="button"
                    onClick={() => navigate('admin-appointments')}
                    className="px-6 py-3 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-lg hover:bg-light-surface-container"
                  >
                    Voir dans le planning admin
                  </button>
                </div>
              </section>
            ) : (
              <>
                {step === 1 && (
                  <section className="flex flex-col gap-6">
                    <h2 className="font-headline text-headline-md text-deep-sage">
                      Étape 1 : Choisissez une catégorie de service
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <button
                        type="button"
                        onClick={() => handleCategoryChange('Esthétique médicale')}
                        className={`text-left p-6 rounded-xl flex flex-col gap-2 transition-colors duration-150 ${
                          category === 'Esthétique médicale'
                            ? 'border-2 border-light-primary bg-light-secondary-container/30'
                            : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-light-primary text-[28px]" aria-hidden="true">
                          spa
                        </span>
                        <span className="font-title text-title-lg text-deep-sage">Esthétique médicale</span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          Consultations d'évaluation et soins médicaux de la peau.
                        </span>
                      </button>

                      <button
                        type="button"
                        onClick={() => handleCategoryChange('Nutrition')}
                        className={`text-left p-6 rounded-xl flex flex-col gap-2 transition-colors duration-150 ${
                          category === 'Nutrition'
                            ? 'border-2 border-light-primary bg-light-secondary-container/30'
                            : 'border border-light-outline-variant bg-light-surface-container-lowest hover:border-light-primary'
                        }`}
                      >
                        <span className="material-symbols-outlined text-light-primary text-[28px]" aria-hidden="true">
                          nutrition
                        </span>
                        <span className="font-title text-title-lg text-deep-sage">Nutrition</span>
                        <span className="font-body text-body-md text-light-on-surface-variant">
                          Bilans nutritionnels, consultations et suivi personnalisé.
                        </span>
                      </button>
                    </div>
                    <div className="flex justify-end pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
                      >
                        Continuer vers le service
                      </button>
                    </div>
                  </section>
                )}

                {step === 2 && (
                  <section className="flex flex-col gap-6">
                    <h2 className="font-headline text-headline-md text-deep-sage">
                      Étape 2 : Choisissez un service spécifique
                    </h2>
                    <div className="flex flex-col gap-3">
                      {filteredServices.map((srv) => {
                        const checked = selectedService === srv.title;
                        return (
                          <label
                            key={srv.id}
                            className={`flex items-center gap-3 p-4 rounded-lg cursor-pointer transition-colors ${
                              checked
                                ? 'border border-light-primary bg-light-secondary-container/20'
                                : 'border border-light-outline-variant hover:border-light-primary'
                            }`}
                          >
                            <input
                              type="radio"
                              name="service"
                              value={srv.title}
                              checked={checked}
                              onChange={() => setSelectedService(srv.title)}
                              className="text-light-primary focus:ring-light-primary"
                            />
                            <span className={`font-body text-body-md text-deep-sage ${checked ? 'font-bold' : ''}`}>
                              {srv.title}
                            </span>
                          </label>
                        );
                      })}
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className="px-5 py-2.5 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-lg"
                      >
                        Précédent
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                      >
                        Choisir la date et l'heure
                      </button>
                    </div>
                  </section>
                )}

                {step === 3 && (
                  <section className="flex flex-col gap-6">
                    <h2 className="font-headline text-headline-md text-deep-sage">
                      Étape 3 : Date et horaire souhaités
                    </h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-lg text-deep-sage">Date souhaitée</span>
                        <input
                          type="date"
                          value={date}
                          onChange={(e) => setDate(e.target.value)}
                          className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-lg text-deep-sage">Créneau préféré</span>
                        <select
                          value={time}
                          onChange={(e) => setTime(e.target.value)}
                          className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                        >
                          <option value="09:30">09:30 — Matin</option>
                          <option value="11:00">11:00 — Matin</option>
                          <option value="14:00">14:00 — Après-midi</option>
                          <option value="15:30">15:30 — Après-midi</option>
                        </select>
                      </label>
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className="px-5 py-2.5 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-lg"
                      >
                        Précédent
                      </button>
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                      >
                        Saisir vos coordonnées
                      </button>
                    </div>
                  </section>
                )}

                {step === 4 && (
                  <section className="flex flex-col gap-6">
                    <h2 className="font-headline text-headline-md text-deep-sage">Étape 4 : Vos coordonnées</h2>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-lg text-deep-sage">Nom complet</span>
                        <input
                          type="text"
                          value={clientName}
                          onChange={(e) => setClientName(e.target.value)}
                          placeholder="Ex. Amira Benali"
                          className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                        />
                      </label>
                      <label className="flex flex-col gap-1.5">
                        <span className="font-label text-label-lg text-deep-sage">Numéro de téléphone</span>
                        <input
                          type="tel"
                          value={clientPhone}
                          onChange={(e) => setClientPhone(e.target.value)}
                          placeholder="05XX XX XX XX"
                          className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                        />
                      </label>
                    </div>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-lg text-deep-sage">Méthode de contact préférée</span>
                      <select
                        value={contactMethod}
                        onChange={(e) => setContactMethod(e.target.value as 'Appel téléphonique' | 'WhatsApp')}
                        className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                      >
                        <option value="Appel téléphonique">Appel téléphonique</option>
                        <option value="WhatsApp">WhatsApp</option>
                      </select>
                    </label>
                    <label className="flex flex-col gap-1.5">
                      <span className="font-label text-label-lg text-deep-sage">Message optionnel</span>
                      <textarea
                        rows={3}
                        value={message}
                        onChange={(e) => setMessage(e.target.value)}
                        placeholder="Précisez votre disponibilité ou toute question..."
                        className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                      />
                    </label>
                    {validationError && (
                      <div className="p-3 rounded-lg bg-light-error-container text-light-on-error-container font-label text-label-sm">
                        {validationError}
                      </div>
                    )}
                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(3)}
                        className="px-5 py-2.5 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-lg"
                      >
                        Précédent
                      </button>
                      <button
                        type="button"
                        onClick={handleGoToStep5}
                        className="px-6 py-3 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg"
                      >
                        Vérifier la demande
                      </button>
                    </div>
                  </section>
                )}

                {step === 5 && (
                  <section className="flex flex-col gap-6">
                    <h2 className="font-headline text-headline-md text-deep-sage">
                      Étape 5 : Récapitulatif de votre demande
                    </h2>
                    <div className="bg-light-surface-container-low rounded-lg border border-light-outline-variant/60 p-5 grid grid-cols-1 sm:grid-cols-2 gap-4 text-body-md">
                      <div>
                        <span className="font-label text-label-sm text-light-on-surface-variant block">Catégorie</span>
                        <strong className="text-deep-sage">{category}</strong>
                      </div>
                      <div>
                        <span className="font-label text-label-sm text-light-on-surface-variant block">Service</span>
                        <strong className="text-deep-sage">{selectedService}</strong>
                      </div>
                      <div>
                        <span className="font-label text-label-sm text-light-on-surface-variant block">
                          Date &amp; Heure
                        </span>
                        <strong className="text-deep-sage tabular-nums">
                          {formatDisplayDate(date)} · {time}
                        </strong>
                      </div>
                      <div>
                        <span className="font-label text-label-sm text-light-on-surface-variant block">Patient</span>
                        <strong className="text-deep-sage">
                          {clientName} · {clientPhone}
                        </strong>
                      </div>
                    </div>
                    <div className="p-4 rounded-lg bg-warning-container text-on-warning-container flex items-start gap-2.5">
                      <span className="material-symbols-outlined text-[20px] shrink-0" aria-hidden="true">
                        info
                      </span>
                      <span className="font-body text-body-md">
                        Attention : cet envoi constitue une <strong>demande de rendez-vous</strong> et non une
                        confirmation définitive. Le secrétariat vous contactera pour confirmer l'horaire.
                      </span>
                    </div>
                    <div className="flex justify-between pt-2">
                      <button
                        type="button"
                        onClick={() => setStep(4)}
                        className="px-5 py-2.5 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-lg"
                      >
                        Modifier
                      </button>
                      <button
                        type="button"
                        onClick={handleSubmit}
                        className="px-7 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
                      >
                        Envoyer la demande
                      </button>
                    </div>
                  </section>
                )}
              </>
            )}
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
