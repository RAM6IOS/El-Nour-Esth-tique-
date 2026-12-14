import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';
import { AppointmentRecord, AppointmentStatus, ServiceCategory } from '../../types/clinic';

function statusBadgeStyle(status: AppointmentStatus): string {
  switch (status) {
    case 'Confirmé':
      return 'bg-success-container text-on-success-container';
    case 'En attente':
      return 'bg-warning-container text-on-warning-container';
    case 'Annulé':
      return 'bg-light-error-container text-light-on-error-container';
    case 'Terminé':
      return 'bg-light-surface-container text-deep-sage';
    case 'En cours':
      return 'bg-light-tertiary-container text-light-on-tertiary-container';
    default:
      return 'bg-light-secondary-container text-light-on-secondary-container';
  }
}

function statusCardTextColor(status: AppointmentStatus): string {
  switch (status) {
    case 'Confirmé':
      return 'text-success';
    case 'En attente':
    case 'En cours':
      return 'text-warning';
    case 'Annulé':
      return 'text-light-error';
    case 'Client arrivé':
      return 'text-light-primary';
    default:
      return 'text-deep-sage';
  }
}

export const AppointmentsPage: React.FC = () => {
  const {
    appointments,
    services,
    updateAppointmentStatus,
    rescheduleAppointment,
    submitAppointmentRequest,
    navigate,
  } = useClinic();

  const [calView, setCalView] = useState<'jour' | 'semaine' | 'mois'>('jour');
  const [search, setSearch] = useState('');
  const [serviceFilter, setServiceFilter] = useState('Tous les services');
  const [staffFilter, setStaffFilter] = useState('Tout le personnel');

  const [createOpen, setCreateOpen] = useState(false);
  const [newClientName, setNewClientName] = useState('');
  const [newClientPhone, setNewClientPhone] = useState('');
  const [newCategory, setNewCategory] = useState<ServiceCategory>('Esthétique médicale');
  const [newService, setNewService] = useState("Consultation d'évaluation esthétique");
  const [newDate, setNewDate] = useState('2026-12-14');
  const [newTime, setNewTime] = useState('16:00');
  const [newStatus, setNewStatus] = useState<AppointmentStatus>('Confirmé');

  const [rescheduleTarget, setRescheduleTarget] = useState<AppointmentRecord | null>(null);
  const [rescheduleDate, setRescheduleDate] = useState('2026-12-15');
  const [rescheduleTime, setRescheduleTime] = useState('10:00');

  const filtered = appointments.filter((a) => {
    const q = search.trim().toLowerCase();
    const matchQ = !q || a.clientName.toLowerCase().includes(q) || a.service.toLowerCase().includes(q);
    const matchS = serviceFilter === 'Tous les services' || a.category === serviceFilter;
    const matchStaff = staffFilter === 'Tout le personnel' || a.staff === staffFilter;
    return matchQ && matchS && matchStaff;
  });

  const calTitles: Record<'jour' | 'semaine' | 'mois', string> = {
    jour: 'Planning — Lundi 14 Décembre 2026',
    semaine: 'Planning — Semaine du 14 au 20 Décembre 2026',
    mois: 'Planning — Décembre 2026',
  };

  const gridItems =
    calView === 'jour'
      ? filtered.filter((a) => a.date === '2026-12-14').slice(0, 4)
      : filtered.slice(0, 8);

  const handleCreateSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newClientName.trim() || !newClientPhone.trim()) return;
    submitAppointmentRequest({
      clientName: newClientName,
      clientPhone: newClientPhone,
      category: newCategory,
      service: newService,
      date: newDate,
      time: newTime,
      contactMethod: 'Appel téléphonique',
      status: newStatus,
      staff: newCategory === 'Nutrition' ? 'Responsable Nutrition' : 'Praticien Esthétique',
    });
    setNewClientName('');
    setNewClientPhone('');
    setCreateOpen(false);
  };

  const handleRescheduleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!rescheduleTarget) return;
    rescheduleAppointment(rescheduleTarget.id, rescheduleDate, rescheduleTime);
    setRescheduleTarget(null);
  };

  return (
    <AdminLayout
      title="Gestion des Rendez-vous"
      headerRight={
        <button
          type="button"
          onClick={() => setCreateOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-lg hover:bg-light-primary-container whitespace-nowrap"
        >
          <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
            add
          </span>
          <span>Créer un rendez-vous</span>
        </button>
      }
    >
      {/* Calendar View Switcher + Filters */}
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div
          role="tablist"
          className="inline-flex items-center gap-1 p-1 rounded-full bg-light-surface-container border border-light-outline-variant/50"
        >
          {(['jour', 'semaine', 'mois'] as const).map((view) => (
            <button
              key={view}
              type="button"
              onClick={() => setCalView(view)}
              className={`px-4 py-1.5 rounded-full font-label text-label-sm capitalize transition-colors ${
                calView === view
                  ? 'bg-light-surface-container-lowest text-deep-sage shadow-sm'
                  : 'text-light-on-surface-variant'
              }`}
            >
              {view === 'jour' ? 'Jour' : view === 'semaine' ? 'Semaine' : 'Mois'}
            </button>
          ))}
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher..."
            className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
          />
          <select
            value={serviceFilter}
            onChange={(e) => setServiceFilter(e.target.value)}
            className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
          >
            <option>Tous les services</option>
            <option>Esthétique médicale</option>
            <option>Nutrition</option>
          </select>
          <select
            value={staffFilter}
            onChange={(e) => setStaffFilter(e.target.value)}
            className="px-4 py-2 rounded-md border border-light-outline-variant bg-light-surface-container-lowest text-body-md"
          >
            <option>Tout le personnel</option>
            <option>Praticien Esthétique</option>
            <option>Responsable Nutrition</option>
          </select>
        </div>
      </div>

      {/* Interactive Calendar Grid Preview */}
      <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 shadow-sm">
        <div className="flex flex-wrap items-center justify-between gap-3 mb-4">
          <h2 className="font-title text-title-lg text-deep-sage">{calTitles[calView]}</h2>
          <div className="flex flex-wrap gap-2 text-label-sm">
            <span className="px-2.5 py-0.5 rounded-full bg-light-secondary-container text-light-on-secondary-container">
              Nouvelle demande
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-warning-container text-on-warning-container">
              En attente
            </span>
            <span className="px-2.5 py-0.5 rounded-full bg-success-container text-on-success-container">Confirmé</span>
            <span className="px-2.5 py-0.5 rounded-full bg-light-error-container text-light-on-error-container">
              Annulé
            </span>
          </div>
        </div>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {gridItems.map((rdv) => (
            <div key={rdv.id} className="p-3 rounded-lg bg-light-surface-container-low border border-light-outline-variant/40">
              <span className="font-mono text-mono-md text-deep-sage tabular-nums">{rdv.time}</span>
              <p className="font-bold text-deep-sage text-body-md truncate">{rdv.clientName}</p>
              <span className={`font-label text-label-sm ${statusCardTextColor(rdv.status)}`}>{rdv.status}</span>
            </div>
          ))}
        </div>
      </section>

      {/* Appointment List with All Statuses & Actions */}
      <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-x-auto shadow-sm">
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
            <tr>
              <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Date &amp; Heure</th>
              <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Client</th>
              <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Service</th>
              <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Statut</th>
              <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/40">
            {filtered.map((rdv) => (
              <tr key={rdv.id}>
                <td className="px-5 py-4 font-mono text-mono-md tabular-nums whitespace-nowrap">{rdv.displayDate}</td>
                <td className="px-5 py-4 font-bold text-deep-sage whitespace-nowrap">{rdv.clientName}</td>
                <td className="px-5 py-4 text-body-md">{rdv.service}</td>
                <td className="px-5 py-4">
                  <span
                    className={`px-3 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${statusBadgeStyle(
                      rdv.status
                    )}`}
                  >
                    {rdv.status}
                  </span>
                </td>
                <td className="px-5 py-4">
                  <div className="flex flex-wrap gap-2">
                    {(rdv.status === 'Nouvelle demande' || rdv.status === 'En attente') && (
                      <>
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(rdv.id, 'Confirmé')}
                          className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                        >
                          Confirmer
                        </button>
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(rdv.id, 'Annulé')}
                          className="px-3 py-1 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-sm"
                        >
                          Annuler
                        </button>
                      </>
                    )}
                    {rdv.status === 'Confirmé' && (
                      <>
                        <button
                          type="button"
                          onClick={() => updateAppointmentStatus(rdv.id, 'Client arrivé')}
                          className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm"
                        >
                          Client arrivé
                        </button>
                        <button
                          type="button"
                          onClick={() => {
                            setRescheduleTarget(rdv);
                            setRescheduleDate(rdv.date);
                            setRescheduleTime(rdv.time);
                          }}
                          className="px-3 py-1 rounded-full border border-light-outline-variant text-deep-sage font-label text-label-sm"
                        >
                          Reprogrammer
                        </button>
                      </>
                    )}
                    {(rdv.status === 'Client arrivé' || rdv.status === 'En cours') && (
                      <button
                        type="button"
                        onClick={() => updateAppointmentStatus(rdv.id, 'Terminé')}
                        className="px-3 py-1 rounded-full bg-success-container text-on-success-container font-label text-label-sm"
                      >
                        Terminer
                      </button>
                    )}
                    <button
                      type="button"
                      onClick={() => navigate('admin-clients', { clientId: rdv.clientId })}
                      className="px-3 py-1 rounded-full text-light-primary font-label text-label-sm hover:underline"
                    >
                      Voir client
                    </button>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Create Appointment Modal */}
      {createOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Créer un rendez-vous"
        >
          <form
            onSubmit={handleCreateSubmit}
            className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-7 max-w-md w-full shadow-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-deep-sage">Créer un rendez-vous</h2>
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                aria-label="Fermer"
                className="p-1 rounded-full hover:bg-light-surface-container"
              >
                <span className="material-symbols-outlined">close</span>
              </button>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Nom du patient</span>
              <input
                type="text"
                required
                value={newClientName}
                onChange={(e) => setNewClientName(e.target.value)}
                placeholder="Ex. Nadia Kaci"
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Téléphone</span>
              <input
                type="tel"
                required
                value={newClientPhone}
                onChange={(e) => setNewClientPhone(e.target.value)}
                placeholder="05XX XX XX XX"
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Catégorie</span>
                <select
                  value={newCategory}
                  onChange={(e) => {
                    const cat = e.target.value as ServiceCategory;
                    setNewCategory(cat);
                    const first = services.find((s) => s.category === cat);
                    if (first) setNewService(first.title);
                  }}
                  className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
                >
                  <option value="Esthétique médicale">Esthétique médicale</option>
                  <option value="Nutrition">Nutrition</option>
                </select>
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Statut initial</span>
                <select
                  value={newStatus}
                  onChange={(e) => setNewStatus(e.target.value as AppointmentStatus)}
                  className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
                >
                  <option value="Confirmé">Confirmé</option>
                  <option value="En attente">En attente</option>
                  <option value="Nouvelle demande">Nouvelle demande</option>
                </select>
              </label>
            </div>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Service</span>
              <select
                value={newService}
                onChange={(e) => setNewService(e.target.value)}
                className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
              >
                {services
                  .filter((s) => s.category === newCategory)
                  .map((s) => (
                    <option key={s.id} value={s.title}>
                      {s.title}
                    </option>
                  ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Date</span>
                <input
                  type="date"
                  value={newDate}
                  onChange={(e) => setNewDate(e.target.value)}
                  className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Heure</span>
                <input
                  type="time"
                  value={newTime}
                  onChange={(e) => setNewTime(e.target.value)}
                  className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md"
                />
              </label>
            </div>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setCreateOpen(false)}
                className="px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-sm"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Enregistrer
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Reschedule Modal */}
      {rescheduleTarget && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Reprogrammer le rendez-vous"
        >
          <form
            onSubmit={handleRescheduleSave}
            className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-7 max-w-sm w-full shadow-lg flex flex-col gap-4"
          >
            <h2 className="font-headline text-headline-md text-deep-sage">
              Reprogrammer — {rescheduleTarget.clientName}
            </h2>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Nouvelle date</span>
              <input
                type="date"
                value={rescheduleDate}
                onChange={(e) => setRescheduleDate(e.target.value)}
                className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Nouvel horaire</span>
              <input
                type="time"
                value={rescheduleTime}
                onChange={(e) => setRescheduleTime(e.target.value)}
                className="px-3 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <div className="flex justify-end gap-2 pt-2">
              <button
                type="button"
                onClick={() => setRescheduleTarget(null)}
                className="px-4 py-2 rounded-full border border-light-outline-variant font-label text-label-sm"
              >
                Annuler
              </button>
              <button
                type="submit"
                className="px-5 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
              >
                Confirmer
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};
