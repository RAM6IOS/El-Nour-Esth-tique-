import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';

export const NutritionPage: React.FC = () => {
  const { nutritionFollowUps, addNutritionNote } = useClinic();
  const [selectedId, setSelectedId] = useState<string>(nutritionFollowUps[0]?.id ?? '');
  const [noteTitle, setNoteTitle] = useState('');
  const [noteText, setNoteText] = useState('');
  const [nextDate, setNextDate] = useState('2026-12-28');
  const [showNoteForm, setShowNoteForm] = useState(false);

  const selectedClient =
    nutritionFollowUps.find((c) => c.id === selectedId) ?? nutritionFollowUps[0];

  const statusPill = (status: string) => {
    if (status === 'Actif') return 'bg-success-container text-on-success-container';
    if (status === 'À planifier') return 'bg-warning-container text-on-warning-container';
    return 'bg-light-secondary-container text-light-on-secondary-container';
  };

  const dotClass = (dotColor: 'primary' | 'gold' | 'muted') => {
    if (dotColor === 'primary') return 'bg-light-primary';
    if (dotColor === 'gold') return 'bg-champagne-gold';
    return 'bg-light-outline-variant';
  };

  const handleAddNote = (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedClient || !noteTitle.trim() || !noteText.trim()) return;
    addNutritionNote(selectedClient.id, {
      title: noteTitle,
      note: noteText,
      nextFollowUp: nextDate,
    });
    setNoteTitle('');
    setNoteText('');
    setShowNoteForm(false);
  };

  return (
    <AdminLayout
      title="Suivi Nutritionnel"
      headerRight={
        <span className="px-3 py-1 rounded-full bg-light-tertiary-container text-light-on-tertiary-container font-label text-label-sm">
          Interface administrative de suivi (non diagnostique)
        </span>
      }
    >
      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Follow-up List */}
        <section className="xl:col-span-6 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-x-auto shadow-sm">
          <div className="p-5 border-b border-light-outline-variant/50">
            <h2 className="font-headline text-headline-md text-deep-sage">Clients en suivi nutritionnel</h2>
          </div>
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
              <tr>
                <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Client</th>
                <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Dernière visite</th>
                <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Prochain suivi</th>
                <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/40">
              {nutritionFollowUps.map((row) => {
                const isSelected = selectedClient?.id === row.id;
                return (
                  <tr
                    key={row.id}
                    onClick={() => setSelectedId(row.id)}
                    className={`cursor-pointer transition-colors ${
                      isSelected ? 'bg-light-secondary-container/25' : 'hover:bg-light-surface-container-low'
                    }`}
                  >
                    <td className="px-5 py-4 font-bold text-deep-sage">{row.clientName}</td>
                    <td className="px-5 py-4 tabular-nums">{row.lastVisit}</td>
                    <td className="px-5 py-4 tabular-nums">{row.nextFollowUp}</td>
                    <td className="px-5 py-4">
                      <span className={`px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${statusPill(row.status)}`}>
                        {row.status}
                      </span>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </section>

        {/* Timeline View + Progress Notes */}
        {selectedClient && (
          <section className="xl:col-span-6 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-center justify-between border-b border-light-outline-variant/50 pb-3 gap-3">
              <div>
                <span className="font-label text-label-sm text-light-tertiary uppercase">Chronologie du suivi</span>
                <h2 className="font-headline text-headline-md text-deep-sage">{selectedClient.clientName}</h2>
              </div>
              <div className="flex items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm">
                  {selectedClient.badgeLabel}
                </span>
                <button
                  type="button"
                  onClick={() => setShowNoteForm((v) => !v)}
                  className="px-3.5 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                >
                  {showNoteForm ? 'Fermer' : '+ Note'}
                </button>
              </div>
            </div>

            {showNoteForm && (
              <form
                onSubmit={handleAddNote}
                className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant/60 flex flex-col gap-3"
              >
                <input
                  type="text"
                  required
                  value={noteTitle}
                  onChange={(e) => setNoteTitle(e.target.value)}
                  placeholder="Titre de l'étape (ex. Point d'étape bimensuel)"
                  className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                />
                <textarea
                  rows={2}
                  required
                  value={noteText}
                  onChange={(e) => setNoteText(e.target.value)}
                  placeholder="Note administrative de suivi..."
                  className="px-3 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                />
                <div className="flex items-center justify-between gap-3">
                  <label className="flex items-center gap-2 text-label-sm text-deep-sage">
                    <span>Prochain suivi :</span>
                    <input
                      type="date"
                      value={nextDate}
                      onChange={(e) => setNextDate(e.target.value)}
                      className="px-2.5 py-1 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
                    />
                  </label>
                  <button
                    type="submit"
                    className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                  >
                    Ajouter
                  </button>
                </div>
              </form>
            )}

            <ol className="relative border-l-2 border-light-secondary-container ml-3 flex flex-col gap-5 pl-6">
              {selectedClient.timeline.map((entry) => (
                <li key={entry.id} className="relative">
                  <span className={`w-3 h-3 rounded-full absolute -left-[31px] top-1.5 ${dotClass(entry.dotColor)}`} />
                  <span className="font-mono text-mono-md text-light-on-surface-variant tabular-nums">
                    {entry.stepLabel}
                  </span>
                  <h3 className="font-title text-title-md text-deep-sage">{entry.title}</h3>
                  <p className="font-body text-body-md text-light-on-surface-variant">{entry.note}</p>
                </li>
              ))}
            </ol>
          </section>
        )}
      </div>
    </AdminLayout>
  );
};
