import React, { useState } from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { useClinic } from '../../context/ClinicContext';

export const ContactPage: React.FC = () => {
  const { clinicInfo, submitContactMessage } = useClinic();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [sent, setSent] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim() || !message.trim()) return;
    submitContactMessage({ name, phone, subject, message });
    setSent(true);
    setName('');
    setPhone('');
    setSubject('');
    setMessage('');
  };

  return (
    <PublicLayout variant="compact-footer">
      <div className="py-14">
        <div className="max-w-6xl mx-auto px-6 flex flex-col gap-10">
          <div className="flex flex-col gap-2">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
              Nous contacter
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-sage">
              Contact &amp; Accès
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant max-w-prose">
              Les coordonnées directes, horaires d'ouverture et lien de géolocalisation ci-dessous sont des champs
              éditables à renseigner par la clinique.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
            {/* Clinic Editable Info */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-7 shadow-sm flex flex-col gap-5">
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-[22px] mt-0.5" aria-hidden="true">
                    location_on
                  </span>
                  <div>
                    <h2 className="font-title text-title-md text-deep-sage">Adresse</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">{clinicInfo.address}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-[22px] mt-0.5" aria-hidden="true">
                    call
                  </span>
                  <div>
                    <h2 className="font-title text-title-md text-deep-sage">Téléphone</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">{clinicInfo.phone}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-[22px] mt-0.5" aria-hidden="true">
                    chat
                  </span>
                  <div>
                    <h2 className="font-title text-title-md text-deep-sage">WhatsApp</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">{clinicInfo.whatsapp}</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <span className="material-symbols-outlined text-light-primary text-[22px] mt-0.5" aria-hidden="true">
                    schedule
                  </span>
                  <div>
                    <h2 className="font-title text-title-md text-deep-sage">Horaires d'ouverture</h2>
                    <p className="font-body text-body-md text-light-on-surface-variant">{clinicInfo.hours}</p>
                  </div>
                </div>
              </div>

              {/* Map Card */}
              <div className="bg-light-surface-container-low rounded-xl border border-light-outline-variant/60 p-6 flex flex-col items-center justify-center text-center gap-3 min-h-[200px]">
                <span className="material-symbols-outlined text-light-primary text-[36px]" aria-hidden="true">
                  map
                </span>
                <h3 className="font-title text-title-md text-deep-sage">Localisation — Larbaâ, Blida</h3>
                <p className="font-body text-body-md text-light-on-surface-variant">
                  Emplacement réservé pour la carte interactive de la clinique El Nour Esthétique à Larbaâ, Wilaya de
                  Blida (36.5647° N, 3.1544° E).
                </p>
              </div>
            </div>

            {/* Contact Form */}
            <section className="lg:col-span-7 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-8 shadow-sm flex flex-col gap-6">
              <h2 className="font-headline text-headline-md text-deep-sage">Envoyer un message</h2>
              <form onSubmit={handleSubmit} className="flex flex-col gap-5">
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-sage">Nom complet</span>
                    <input
                      type="text"
                      required
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Votre nom"
                      className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                    />
                  </label>
                  <label className="flex flex-col gap-1.5">
                    <span className="font-label text-label-lg text-deep-sage">Téléphone</span>
                    <input
                      type="tel"
                      required
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="Votre numéro"
                      className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                    />
                  </label>
                </div>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-sage">Objet</span>
                  <input
                    type="text"
                    value={subject}
                    onChange={(e) => setSubject(e.target.value)}
                    placeholder="Question générale, information sur un service..."
                    className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                  />
                </label>
                <label className="flex flex-col gap-1.5">
                  <span className="font-label text-label-lg text-deep-sage">Message</span>
                  <textarea
                    rows={4}
                    required
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Votre message à l'attention de la clinique..."
                    className="px-4 py-2.5 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                  />
                </label>
                {sent && (
                  <div className="p-4 rounded-lg bg-success-container text-on-success-container flex items-center gap-2 font-body text-body-md">
                    <span className="material-symbols-outlined text-[20px]" aria-hidden="true">
                      check_circle
                    </span>
                    <span>Votre message a bien été transmis au secrétariat de la clinique.</span>
                  </div>
                )}
                <div className="flex justify-end">
                  <button
                    type="submit"
                    className="px-7 py-3 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-lg"
                  >
                    Envoyer le message
                  </button>
                </div>
              </form>
            </section>
          </div>
        </div>
      </div>
    </PublicLayout>
  );
};
