import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';

export const SessionsPage: React.FC = () => {
  const { programs, sessionHistory, incrementProgramSession, addProgram, navigate } = useClinic();

  const [modalOpen, setModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [title, setTitle] = useState('Forfait Soins Cutanés (6 séances)');
  const [totalSessions, setTotalSessions] = useState(6);
  const [nextDate, setNextDate] = useState('2026-12-22');

  const handleAddProgram = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !title.trim()) return;
    addProgram({ clientName, title, totalSessions, nextDate });
    setClientName('');
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Gestion des Séances & Programmes"
      headerRight={
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline font-label text-label-sm text-light-on-surface-variant">
            Données de démonstration
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Nouveau programme</span>
          </button>
        </div>
      }
    >
      {/* Active Programs Cards */}
      <section className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {programs.map((prog) => {
          const remaining = Math.max(0, prog.totalSessions - prog.completedSessions);
          const pct = Math.round((prog.completedSessions / Math.max(1, prog.totalSessions)) * 100);
          const isFinished = prog.status === 'Terminé';

          return (
            <article
              key={prog.id}
              className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4"
            >
              <div className="flex items-start justify-between gap-3">
                <div>
                  <span className="font-label text-label-sm text-light-tertiary uppercase">Programme actif</span>
                  <h2 className="font-headline text-headline-md text-deep-sage">{prog.clientName}</h2>
                  <p className="font-body text-body-md text-light-on-surface-variant">{prog.title}</p>
                </div>
                <span
                  className={`px-3 py-1 rounded-full font-label text-label-sm shrink-0 ${
                    isFinished
                      ? 'bg-success-container text-on-success-container'
                      : 'bg-light-secondary-container text-light-on-secondary-container'
                  }`}
                >
                  {prog.status}
                </span>
              </div>

              <div className="grid grid-cols-3 gap-3 bg-light-surface-container-low p-4 rounded-lg text-center">
                <div>
                  <span className="text-label-sm text-light-on-surface-variant block">Total</span>
                  <strong className="font-title text-title-lg text-deep-sage tabular-nums">{prog.totalSessions}</strong>
                </div>
                <div>
                  <span className="text-label-sm text-light-on-surface-variant block">Effectuées</span>
                  <strong className="font-title text-title-lg text-light-primary tabular-nums">
                    {prog.completedSessions}
                  </strong>
                </div>
                <div>
                  <span className="text-label-sm text-light-on-surface-variant block">Restantes</span>
                  <strong className="font-title text-title-lg text-light-tertiary tabular-nums">{remaining}</strong>
                </div>
              </div>

              <div className="flex flex-col gap-1.5">
                <div className="flex justify-between text-label-sm text-light-on-surface-variant">
                  <span>Progression</span>
                  <span className="tabular-nums">{pct}%</span>
                </div>
                <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
                  <div
                    className={`h-full rounded-full transition-all duration-150 ${
                      isFinished ? 'bg-success' : 'bg-light-primary'
                    }`}
                    style={{ width: `${pct}%` }}
                  />
                </div>
              </div>

              <div className="flex items-center justify-between pt-2 border-t border-light-outline-variant/40 gap-3">
                {isFinished ? (
                  <>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Dernière séance : <strong className="text-deep-sage tabular-nums">{prog.lastDate || prog.nextDate}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => navigate('admin-clients')}
                      className="font-label text-label-sm text-light-primary hover:underline"
                    >
                      Voir le dossier
                    </button>
                  </>
                ) : (
                  <>
                    <span className="font-body text-body-md text-light-on-surface-variant">
                      Prochaine séance : <strong className="text-deep-sage tabular-nums">{prog.nextDate}</strong>
                    </span>
                    <button
                      type="button"
                      onClick={() => incrementProgramSession(prog.id)}
                      className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm whitespace-nowrap"
                    >
                      Valider séance suivante
                    </button>
                  </>
                )}
              </div>
            </article>
          );
        })}
      </section>

      {/* Session History Table */}
      <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-x-auto shadow-sm">
        <div className="p-5 border-b border-light-outline-variant/50">
          <h2 className="font-headline text-headline-md text-deep-sage">Historique &amp; Séances à venir</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
            <tr>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Client</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Programme</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Séance</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Date</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/40">
            {sessionHistory.map((row) => (
              <tr key={row.id}>
                <td className="px-5 py-3.5 font-bold text-deep-sage">{row.clientName}</td>
                <td className="px-5 py-3.5 text-body-md">{row.programTitle}</td>
                <td className="px-5 py-3.5 tabular-nums">{row.sessionLabel}</td>
                <td className="px-5 py-3.5 tabular-nums">{row.date}</td>
                <td className="px-5 py-3.5">
                  <span
                    className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                      row.status === 'Terminée'
                        ? 'bg-success-container text-on-success-container'
                        : 'bg-warning-container text-on-warning-container'
                    }`}
                  >
                    {row.status}
                  </span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* New Program Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Nouveau programme de séances"
        >
          <form
            onSubmit={handleAddProgram}
            className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-7 max-w-md w-full shadow-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-deep-sage">Nouveau programme</h2>
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                aria-label="Fermer"
                className="p-1 rounded-full hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Client</span>
              <input
                type="text"
                required
                value={clientName}
                onChange={(e) => setClientName(e.target.value)}
                placeholder="Nom du client"
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Intitulé du programme</span>
              <input
                type="text"
                required
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Nombre de séances</span>
                <input
                  type="number"
                  min={1}
                  max={24}
                  value={totalSessions}
                  onChange={(e) => setTotalSessions(Number(e.target.value))}
                  className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Première date</span>
                <input
                  type="date"
                  value={nextDate}
                  onChange={(e) => setNextDate(e.target.value)}
                  className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setModalOpen(false)}
                className="px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-sm"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Créer
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};
