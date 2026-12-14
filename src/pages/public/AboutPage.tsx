import React, { useState } from 'react';
import { PublicLayout } from '../../components/PublicLayout';
import { SafeImage } from '../../components/SafeImage';
import { useClinic } from '../../context/ClinicContext';
import { CLINIC_IMAGES } from '../../data/initialData';

export const AboutPage: React.FC = () => {
  const { team, updateTeamMember } = useClinic();
  const [editingId, setEditingId] = useState<string | null>(null);
  const [roleDraft, setRoleDraft] = useState('');
  const [subtitleDraft, setSubtitleDraft] = useState('');
  const [bioDraft, setBioDraft] = useState('');

  const startEdit = (id: string) => {
    const member = team.find((m) => m.id === id);
    if (!member) return;
    setEditingId(id);
    setRoleDraft(member.roleTitle);
    setSubtitleDraft(member.subtitle);
    setBioDraft(member.bio);
  };

  const saveEdit = (id: string) => {
    updateTeamMember(id, {
      roleTitle: roleDraft,
      subtitle: subtitleDraft,
      bio: bioDraft,
    });
    setEditingId(null);
  };

  return (
    <PublicLayout variant="compact-footer">
      {/* Clinic Introduction */}
      <section className="bg-light-surface-container-low border-b border-light-outline-variant/40 py-16">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 flex flex-col gap-4">
            <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
              El Nour Health Care – عيادة النور الطبية
            </span>
            <h1 className="font-display text-display-lg-mobile md:text-display-lg text-deep-sage">
              À propos de la clinique
            </h1>
            <p className="font-body text-body-lg text-light-on-surface-variant text-pretty">
              Fondée à Larbaâ (Blida), El Nour Esthétique est un espace dédié à l'esthétique médicale et à la nutrition,
              conçu autour du respect de chaque patiente et de chaque patient.
            </p>
          </div>
          <div className="lg:col-span-6">
            <SafeImage
              src={CLINIC_IMAGES.aboutInterior}
              alt="Intérieur apaisant de la clinique El Nour Esthétique"
              className="w-full h-80 object-cover rounded-xl border border-light-outline-variant/60 shadow-sm"
            />
          </div>
        </div>
      </section>

      {/* Philosophy & Values */}
      <section className="py-16 bg-light-surface">
        <div className="max-w-6xl mx-auto px-6 grid grid-cols-1 md:grid-cols-3 gap-7">
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-7 shadow-sm flex flex-col gap-3">
            <span className="material-symbols-outlined text-light-primary text-[28px]" aria-hidden="true">
              favorite
            </span>
            <h2 className="font-headline text-headline-md text-deep-sage">Philosophie médicale</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Privilégier la mesure, l'écoute et la sécurité médicale plutôt que les promesses standardisées.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-7 shadow-sm flex flex-col gap-3">
            <span className="material-symbols-outlined text-light-primary text-[28px]" aria-hidden="true">
              spa
            </span>
            <h2 className="font-headline text-headline-md text-deep-sage">Environnement serein</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Des espaces calmes, lumineux et confidentiels pensés pour votre confort dès votre arrivée à la clinique.
            </p>
          </article>
          <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-7 shadow-sm flex flex-col gap-3">
            <span className="material-symbols-outlined text-light-primary text-[28px]" aria-hidden="true">
              handshake
            </span>
            <h2 className="font-headline text-headline-md text-deep-sage">Transparence &amp; Éthique</h2>
            <p className="font-body text-body-md text-light-on-surface-variant">
              Information claire sur chaque étape, protection stricte des dossiers et accompagnement respectueux.
            </p>
          </article>
        </div>
      </section>

      {/* Editable Team Profiles */}
      <section className="py-16 bg-light-surface-container-low border-t border-light-outline-variant/40">
        <div className="max-w-6xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4 mb-10">
            <div className="flex flex-col gap-2">
              <span className="font-label text-label-sm uppercase tracking-widest text-light-tertiary">
                Équipe de la clinique
              </span>
              <h2 className="font-headline text-headline-lg-mobile md:text-headline-lg text-deep-sage">
                Profils éditables de l'équipe
              </h2>
            </div>
            <span className="px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm self-start md:self-auto">
              Noms et titres à compléter par la clinique
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {team.map((member) => {
              const isEditing = editingId === member.id;
              return (
                <article
                  key={member.id}
                  className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col justify-between gap-4"
                >
                  {isEditing ? (
                    <div className="flex flex-col gap-3">
                      <input
                        type="text"
                        value={roleDraft}
                        onChange={(e) => setRoleDraft(e.target.value)}
                        className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md font-bold"
                      />
                      <input
                        type="text"
                        value={subtitleDraft}
                        onChange={(e) => setSubtitleDraft(e.target.value)}
                        className="px-3 py-2 rounded-md border border-light-outline-variant text-label-sm"
                      />
                      <textarea
                        rows={3}
                        value={bioDraft}
                        onChange={(e) => setBioDraft(e.target.value)}
                        className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md"
                      />
                      <div className="flex justify-end gap-2">
                        <button
                          type="button"
                          onClick={() => setEditingId(null)}
                          className="px-3 py-1.5 rounded-full border border-light-outline-variant text-label-sm font-label"
                        >
                          Annuler
                        </button>
                        <button
                          type="button"
                          onClick={() => saveEdit(member.id)}
                          className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary text-label-sm font-label"
                        >
                          Enregistrer
                        </button>
                      </div>
                    </div>
                  ) : (
                    <>
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between">
                          <div className="w-12 h-12 rounded-full bg-light-secondary-container text-light-on-secondary-container flex items-center justify-center font-headline text-title-lg">
                            {member.index}
                          </div>
                          <button
                            type="button"
                            onClick={() => startEdit(member.id)}
                            className="text-label-sm font-label text-light-primary hover:underline"
                          >
                            Éditer
                          </button>
                        </div>
                        <h3 className="font-title text-title-lg text-deep-sage">{member.roleTitle}</h3>
                        <p className="font-label text-label-sm text-light-tertiary">{member.subtitle}</p>
                        <p className="font-body text-body-md text-light-on-surface-variant">{member.bio}</p>
                      </div>
                    </>
                  )}
                </article>
              );
            })}
          </div>
        </div>
      </section>
    </PublicLayout>
  );
};
