import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';
import { AppointmentStatus } from '../../types/clinic';

function statusBadgeClass(status: AppointmentStatus): string {
  switch (status) {
    case 'Confirmé':
      return 'bg-success-container text-on-success-container';
    case 'En attente':
      return 'bg-warning-container text-on-warning-container';
    case 'Annulé':
      return 'bg-light-error-container text-light-on-error-container';
    case 'Terminé':
      return 'bg-light-surface-container text-deep-sage';
    default:
      return 'bg-light-secondary-container text-light-on-secondary-container';
  }
}

export const DashboardPage: React.FC = () => {
  const {
    clients,
    appointments,
    programs,
    nutritionFollowUps,
    activities,
    tasks,
    toggleTask,
    addTask,
    navigate,
  } = useClinic();

  const [newTaskText, setNewTaskText] = useState('');

  const todayAppointments = appointments.filter((a) => a.date === '2026-12-14');
  const confirmedCount = todayAppointments.filter((a) => a.status === 'Confirmé').length;
  const pendingCount = todayAppointments.filter(
    (a) => a.status === 'En attente' || a.status === 'Nouvelle demande'
  ).length;
  const remainingSessions = programs.reduce(
    (acc, p) => acc + Math.max(0, p.totalSessions - p.completedSessions),
    0
  );

  const estCount = appointments.filter((a) => a.category === 'Esthétique médicale').length;
  const nutCount = appointments.filter((a) => a.category === 'Nutrition').length;
  const totalDist = Math.max(1, estCount + nutCount);
  const estPct = Math.round((estCount / totalDist) * 100);
  const nutPct = 100 - estPct;

  const handleAddTask = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newTaskText.trim()) return;
    addTask(newTaskText);
    setNewTaskText('');
  };

  return (
    <AdminLayout title="Tableau de bord" showSearchAndAuth>
      {/* KPI Summary Cards */}
      <section aria-label="Indicateurs clés" className="grid grid-cols-1 sm:grid-cols-2 xl:grid-cols-4 gap-5">
        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-light-on-surface-variant">
            <span className="font-label text-label-sm uppercase tracking-wider">Total des clients</span>
            <span className="material-symbols-outlined text-light-primary text-[22px]" aria-hidden="true">
              group
            </span>
          </div>
          <span className="font-headline text-headline-lg text-deep-sage tabular-nums">{243 + clients.length}</span>
          <span className="font-label text-label-sm text-success">+{9 + clients.length} actifs ce mois (démo)</span>
        </article>

        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-light-on-surface-variant">
            <span className="font-label text-label-sm uppercase tracking-wider">Rendez-vous aujourd'hui</span>
            <span className="material-symbols-outlined text-light-primary text-[22px]" aria-hidden="true">
              today
            </span>
          </div>
          <span className="font-headline text-headline-lg text-deep-sage tabular-nums">
            {todayAppointments.length}
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant tabular-nums">
            {confirmedCount} confirmés · {pendingCount} en attente
          </span>
        </article>

        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-light-on-surface-variant">
            <span className="font-label text-label-sm uppercase tracking-wider">Séances programmées</span>
            <span className="material-symbols-outlined text-light-tertiary text-[22px]" aria-hidden="true">
              clinical_notes
            </span>
          </div>
          <span className="font-headline text-headline-lg text-deep-sage tabular-nums">
            {31 + remainingSessions}
          </span>
          <span className="font-label text-label-sm text-light-on-surface-variant">Programmes actifs cette semaine</span>
        </article>

        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-2">
          <div className="flex items-center justify-between text-light-on-surface-variant">
            <span className="font-label text-label-sm uppercase tracking-wider">Suivis à effectuer</span>
            <span className="material-symbols-outlined text-light-primary text-[22px]" aria-hidden="true">
              nutrition
            </span>
          </div>
          <span className="font-headline text-headline-lg text-deep-sage tabular-nums">
            {6 + nutritionFollowUps.length}
          </span>
          <span className="font-label text-label-sm text-warning">Suivis nutritionnels planifiés</span>
        </article>
      </section>

      {/* Schedule + Monthly Activity Chart */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        {/* Today's Schedule */}
        <section className="lg:col-span-7 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4">
          <div className="flex items-center justify-between">
            <h2 className="font-headline text-headline-md text-deep-sage">Planning du jour — 14/12/2026</h2>
            <button
              type="button"
              onClick={() => navigate('admin-appointments')}
              className="font-label text-label-sm text-light-primary hover:underline"
            >
              Voir tout le calendrier
            </button>
          </div>
          <div className="divide-y divide-light-outline-variant/40">
            {todayAppointments.slice(0, 5).map((rdv) => (
              <div key={rdv.id} className="py-3.5 flex items-center justify-between gap-4">
                <div className="flex items-center gap-4 min-w-0">
                  <span className="font-mono text-mono-md text-deep-sage tabular-nums shrink-0">{rdv.time}</span>
                  <div className="min-w-0">
                    <p className="font-title text-title-md text-deep-sage truncate">{rdv.clientName}</p>
                    <p className="font-body text-body-md text-light-on-surface-variant truncate">{rdv.service}</p>
                  </div>
                </div>
                <span
                  className={`px-3 py-1 rounded-full font-label text-label-sm shrink-0 whitespace-nowrap ${statusBadgeClass(
                    rdv.status
                  )}`}
                >
                  {rdv.status}
                </span>
              </div>
            ))}
          </div>
        </section>

        {/* Monthly Activity & Service Distribution */}
        <section className="lg:col-span-5 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-5">
          <h2 className="font-headline text-headline-md text-deep-sage">Activité mensuelle &amp; Répartition</h2>
          <div className="flex items-end justify-between gap-3 h-40 pt-4 px-2 border-b border-light-outline-variant/50">
            {[
              { label: 'Jul', heightClass: 'h-16', color: 'bg-light-secondary-container' },
              { label: 'Aoû', heightClass: 'h-20', color: 'bg-light-secondary-container' },
              { label: 'Sep', heightClass: 'h-24', color: 'bg-light-primary-container' },
              { label: 'Oct', heightClass: 'h-28', color: 'bg-light-primary-container' },
              { label: 'Nov', heightClass: 'h-32', color: 'bg-light-primary' },
              { label: 'Déc', heightClass: 'h-28', color: 'bg-champagne-gold', bold: true },
            ].map((bar) => (
              <div key={bar.label} className="flex flex-col items-center gap-1.5 flex-1">
                <div className={`w-full rounded-t-md ${bar.heightClass} ${bar.color}`} />
                <span
                  className={`font-label text-label-sm ${
                    bar.bold ? 'text-deep-sage font-bold' : 'text-light-on-surface-variant'
                  }`}
                >
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
          <div className="flex flex-col gap-3">
            <div className="flex items-center justify-between text-body-md">
              <span className="text-deep-sage font-bold">Esthétique médicale</span>
              <span className="tabular-nums text-light-on-surface-variant">{estPct}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
              <div className="h-full bg-light-primary rounded-full transition-all" style={{ width: `${estPct}%` }} />
            </div>
            <div className="flex items-center justify-between text-body-md">
              <span className="text-deep-sage font-bold">Nutrition &amp; Suivi</span>
              <span className="tabular-nums text-light-on-surface-variant">{nutPct}%</span>
            </div>
            <div className="w-full h-2.5 rounded-full bg-light-surface-container overflow-hidden">
              <div className="h-full bg-champagne-gold rounded-full transition-all" style={{ width: `${nutPct}%` }} />
            </div>
          </div>
        </section>
      </div>

      {/* Recent Client Activity & Pending Tasks */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-deep-sage">Activité récente des clients</h2>
          <ul className="flex flex-col gap-3 text-body-md">
            {activities.slice(0, 4).map((act) => (
              <li
                key={act.id}
                className="flex items-center justify-between gap-3 p-3 rounded-lg bg-light-surface-container-low"
              >
                <span className="text-light-on-surface">{act.text}</span>
                <span className="font-label text-label-sm text-light-on-surface-variant shrink-0">{act.timeAgo}</span>
              </li>
            ))}
          </ul>
        </section>

        <section className="lg:col-span-5 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-deep-sage">Tâches administratives en attente</h2>
          <div className="flex flex-col gap-2.5">
            {tasks.map((task) => (
              <label
                key={task.id}
                className="flex items-center gap-3 p-3 rounded-lg border border-light-outline-variant/50 cursor-pointer hover:bg-light-surface-container-low"
              >
                <input
                  type="checkbox"
                  checked={task.done}
                  onChange={() => toggleTask(task.id)}
                  className="rounded-sm text-light-primary focus:ring-light-primary"
                />
                <span
                  className={`font-body text-body-md ${
                    task.done ? 'text-light-on-surface-variant line-through' : 'text-deep-sage'
                  }`}
                >
                  {task.label}
                </span>
              </label>
            ))}
          </div>
          <form onSubmit={handleAddTask} className="flex gap-2 pt-1">
            <input
              type="text"
              value={newTaskText}
              onChange={(e) => setNewTaskText(e.target.value)}
              placeholder="Ajouter une tâche..."
              className="flex-1 px-3 py-2 rounded-md border border-light-outline-variant text-body-md"
            />
            <button
              type="submit"
              className="px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm shrink-0"
            >
              Ajouter
            </button>
          </form>
        </section>
      </div>
    </AdminLayout>
  );
};
