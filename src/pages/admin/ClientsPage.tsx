import React, { useEffect, useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';
import { ServiceCategory } from '../../types/clinic';

export const ClientsPage: React.FC = () => {
  const { clients, selectedClientId, addClient, updateClientNotes } = useClinic();

  const [search, setSearch] = useState('');
  const [categoryFilter, setCategoryFilter] = useState<string>('');
  const [activeId, setActiveId] = useState<string>(selectedClientId || clients[0]?.id || '');

  const [editingNotes, setEditingNotes] = useState(false);
  const [notesDraft, setNotesDraft] = useState('');

  const [modalOpen, setModalOpen] = useState(false);
  const [newName, setNewName] = useState('');
  const [newPhone, setNewPhone] = useState('');
  const [newCat, setNewCat] = useState<ServiceCategory>('Esthétique médicale');
  const [newNotes, setNewNotes] = useState('');

  useEffect(() => {
    if (selectedClientId && clients.some((c) => c.id === selectedClientId)) {
      setActiveId(selectedClientId);
    }
  }, [selectedClientId, clients]);

  const filteredClients = clients.filter((c) => {
    const q = search.trim().toLowerCase();
    const matchQ = !q || c.name.toLowerCase().includes(q) || c.phone.toLowerCase().includes(q);
    const matchC = !categoryFilter || c.category === categoryFilter;
    return matchQ && matchC;
  });

  const activeClient = clients.find((c) => c.id === activeId) ?? filteredClients[0] ?? clients[0];

  const handleStartEditNotes = () => {
    if (!activeClient) return;
    setNotesDraft(activeClient.notes);
    setEditingNotes(true);
  };

  const handleSaveNotes = () => {
    if (!activeClient) return;
    updateClientNotes(activeClient.id, notesDraft);
    setEditingNotes(false);
  };

  const handleCreateClient = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newPhone.trim()) return;
    addClient({
      name: newName,
      phone: newPhone,
      category: newCat,
      notes: newNotes,
    });
    setNewName('');
    setNewPhone('');
    setNewNotes('');
    setModalOpen(false);
  };

  const statusPill = (status: string) => {
    if (status === 'Actif') return 'bg-success-container text-on-success-container';
    if (status === 'Nouveau') return 'bg-warning-container text-on-warning-container';
    return 'bg-light-secondary-container text-light-on-secondary-container';
  };

  return (
    <AdminLayout
      title="Gestion des Clients"
      headerRight={
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm">
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              shield_lock
            </span>
            <span>Données protégées (accès autorisé uniquement)</span>
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary hover:bg-light-primary-container font-label text-label-sm whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              person_add
            </span>
            <span>Nouveau client</span>
          </button>
        </div>
      }
    >
      {/* Filters */}
      <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-4 flex flex-wrap items-center gap-4 shadow-sm">
        <div className="relative flex-1 min-w-[220px]">
          <span className="material-symbols-outlined text-[18px] text-light-on-surface-variant absolute left-3 top-2.5 pointer-events-none">
            search
          </span>
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Rechercher par nom ou téléphone..."
            className="w-full pl-9 pr-4 py-2 rounded-md border border-light-outline-variant text-body-md"
          />
        </div>
        <select
          value={categoryFilter}
          onChange={(e) => setCategoryFilter(e.target.value)}
          className="px-4 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
        >
          <option value="">Toutes les catégories</option>
          <option value="Esthétique médicale">Esthétique médicale</option>
          <option value="Nutrition">Nutrition</option>
        </select>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-12 gap-6 items-start">
        {/* Client Directory Table */}
        <section className="xl:col-span-7 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-x-auto shadow-sm">
          <table className="w-full text-left border-collapse">
            <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
              <tr>
                <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Client</th>
                <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Catégorie</th>
                <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Inscription</th>
                <th className="px-5 py-3.5 font-label text-label-sm uppercase text-deep-sage">Statut</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/40">
              {filteredClients.length === 0 ? (
                <tr>
                  <td colSpan={4} className="px-5 py-8 text-center text-body-md text-light-on-surface-variant">
                    Aucun client ne correspond à votre recherche.
                  </td>
                </tr>
              ) : (
                filteredClients.map((client) => {
                  const selected = activeClient?.id === client.id;
                  return (
                    <tr
                      key={client.id}
                      onClick={() => {
                        setActiveId(client.id);
                        setEditingNotes(false);
                      }}
                      className={`cursor-pointer transition-colors ${
                        selected ? 'bg-light-secondary-container/25' : 'hover:bg-light-surface-container-low'
                      }`}
                    >
                      <td className="px-5 py-4">
                        <div className="font-bold text-deep-sage">{client.name}</div>
                        <div className="font-mono text-mono-md text-light-on-surface-variant">{client.phone}</div>
                      </td>
                      <td className="px-5 py-4 text-body-md">{client.category}</td>
                      <td className="px-5 py-4 text-body-md tabular-nums">{client.registeredAt}</td>
                      <td className="px-5 py-4">
                        <span className={`px-2.5 py-1 rounded-full font-label text-label-sm whitespace-nowrap ${statusPill(client.status)}`}>
                          {client.status}
                        </span>
                      </td>
                    </tr>
                  );
                })
              )}
            </tbody>
          </table>
        </section>

        {/* Client Profile View */}
        {activeClient && (
          <aside className="xl:col-span-5 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-5">
            <div className="flex items-start justify-between border-b border-light-outline-variant/50 pb-4 gap-3">
              <div>
                <span className="font-label text-label-sm text-light-tertiary uppercase">Profil client (Démo)</span>
                <h2 className="font-headline text-headline-md text-deep-sage">{activeClient.name}</h2>
                <p className="font-mono text-mono-md text-light-on-surface-variant">{activeClient.phone}</p>
              </div>
              <span className="px-3 py-1 rounded-full bg-light-secondary-container text-light-on-secondary-container font-label text-label-sm shrink-0">
                {activeClient.category}
              </span>
            </div>

            <div className="grid grid-cols-2 gap-3 text-body-md bg-light-surface-container-low p-4 rounded-lg">
              <div>
                <span className="text-label-sm text-light-on-surface-variant block">Inscription</span>
                <strong className="tabular-nums text-deep-sage">{activeClient.registeredAt}</strong>
              </div>
              <div>
                <span className="text-label-sm text-light-on-surface-variant block">Prochain RDV</span>
                <strong className="tabular-nums text-deep-sage">
                  {activeClient.nextAppointment || 'À planifier'}
                </strong>
              </div>
            </div>

            <div className="flex flex-col gap-2">
              <h3 className="font-title text-title-md text-deep-sage">Historique des rendez-vous &amp; séances</h3>
              <ul className="text-body-md text-light-on-surface-variant flex flex-col gap-1.5">
                {activeClient.history.map((item, idx) => (
                  <li key={idx}>• {item}</li>
                ))}
              </ul>
            </div>

            <div className="flex flex-col gap-2">
              <div className="flex items-center justify-between">
                <h3 className="font-title text-title-md text-deep-sage">Notes administratives</h3>
                {!editingNotes && (
                  <button
                    type="button"
                    onClick={handleStartEditNotes}
                    className="font-label text-label-sm text-light-primary hover:underline"
                  >
                    Modifier
                  </button>
                )}
              </div>

              {editingNotes ? (
                <div className="flex flex-col gap-2">
                  <textarea
                    rows={3}
                    value={notesDraft}
                    onChange={(e) => setNotesDraft(e.target.value)}
                    className="p-3 rounded-lg border border-light-outline-variant text-body-md"
                  />
                  <div className="flex justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setEditingNotes(false)}
                      className="px-3 py-1.5 rounded-full border border-light-outline-variant text-label-sm font-label"
                    >
                      Annuler
                    </button>
                    <button
                      type="button"
                      onClick={handleSaveNotes}
                      className="px-4 py-1.5 rounded-full bg-light-primary text-light-on-primary text-label-sm font-label"
                    >
                      Enregistrer
                    </button>
                  </div>
                </div>
              ) : (
                <p className="p-3 rounded-lg bg-light-surface-container-low text-body-md text-light-on-surface">
                  {activeClient.notes}
                </p>
              )}
            </div>
          </aside>
        )}
      </div>

      {/* Add Client Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Nouveau client"
        >
          <form
            onSubmit={handleCreateClient}
            className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-7 max-w-md w-full shadow-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-deep-sage">Nouveau dossier client</h2>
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
              <span className="font-label text-label-sm text-deep-sage">Nom complet</span>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="Ex. Samira Bouzid"
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Téléphone</span>
              <input
                type="tel"
                required
                value={newPhone}
                onChange={(e) => setNewPhone(e.target.value)}
                placeholder="05XX XX XX XX"
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Catégorie</span>
              <select
                value={newCat}
                onChange={(e) => setNewCat(e.target.value as ServiceCategory)}
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
              >
                <option value="Esthétique médicale">Esthétique médicale</option>
                <option value="Nutrition">Nutrition</option>
              </select>
            </label>
            <label className="flex flex-col gap-1">
              <span className="font-label text-label-sm text-deep-sage">Notes administratives</span>
              <textarea
                rows={3}
                value={newNotes}
                onChange={(e) => setNewNotes(e.target.value)}
                placeholder="Préférences horaires, remarques..."
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
              />
            </label>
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
                Créer le dossier
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};
