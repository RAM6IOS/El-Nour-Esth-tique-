import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';

export const PaymentsPage: React.FC = () => {
  const { packages, payments, addPayment, settlePayment, updatePackagePrice } = useClinic();

  const [editingPkgId, setEditingPkgId] = useState<string | null>(null);
  const [priceDraft, setPriceDraft] = useState<number>(0);

  const [modalOpen, setModalOpen] = useState(false);
  const [clientName, setClientName] = useState('');
  const [itemName, setItemName] = useState(packages[0]?.name || 'Consultation Évaluation');
  const [totalDA, setTotalDA] = useState(4000);
  const [paidDA, setPaidDA] = useState(4000);

  const todayTotal = payments
    .filter((p) => p.date === '14/12/2026')
    .reduce((sum, p) => sum + p.paidDA, 0);
  const monthlyTotal = 628000 + payments.reduce((sum, p) => sum + p.paidDA, 0);
  const remainingTotal = 33000 + payments.reduce((sum, p) => sum + p.remainingDA, 0);

  const handleSavePkgPrice = (id: string) => {
    if (priceDraft > 0) {
      updatePackagePrice(id, priceDraft);
    }
    setEditingPkgId(null);
  };

  const handleCreatePayment = (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName.trim() || !itemName.trim()) return;
    addPayment({ clientName, itemName, paidDA, totalDA });
    setClientName('');
    setModalOpen(false);
  };

  return (
    <AdminLayout
      title="Paiements & Forfaits"
      headerRight={
        <div className="flex items-center gap-3">
          <span className="hidden sm:inline font-label text-label-sm text-light-on-surface-variant">
            Tarifs et montants de démonstration éditables
          </span>
          <button
            type="button"
            onClick={() => setModalOpen(true)}
            className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm hover:bg-light-primary-container whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[18px]" aria-hidden="true">
              add
            </span>
            <span>Enregistrer un règlement</span>
          </button>
        </div>
      }
    >
      {/* Daily & Monthly Summaries */}
      <section className="grid grid-cols-1 md:grid-cols-3 gap-5">
        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            Encaissements du jour (Démo)
          </span>
          <p className="font-headline text-headline-lg text-deep-sage tabular-nums mt-1">
            {(20000 + todayTotal).toLocaleString('fr-FR')} DA
          </p>
        </article>
        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            Total mensuel — Décembre (Démo)
          </span>
          <p className="font-headline text-headline-lg text-light-primary tabular-nums mt-1">
            {monthlyTotal.toLocaleString('fr-FR')} DA
          </p>
        </article>
        <article className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm">
          <span className="font-label text-label-sm uppercase text-light-on-surface-variant">
            Soldes restants à percevoir
          </span>
          <p className="font-headline text-headline-lg text-light-tertiary tabular-nums mt-1">
            {remainingTotal.toLocaleString('fr-FR')} DA
          </p>
        </article>
      </section>

      {/* Service & Session Packages */}
      <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4">
        <h2 className="font-headline text-headline-md text-deep-sage">Forfaits de services &amp; séances (Modèles)</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {packages.map((pkg) => {
            const isEditing = editingPkgId === pkg.id;
            return (
              <div
                key={pkg.id}
                className="p-4 rounded-lg bg-light-surface-container-low border border-light-outline-variant/40 flex flex-col gap-1"
              >
                <span className="font-title text-title-md text-deep-sage">{pkg.name}</span>
                <span className="font-body text-body-md text-light-on-surface-variant">{pkg.subtitle}</span>
                {isEditing ? (
                  <div className="flex items-center gap-2 pt-2">
                    <input
                      type="number"
                      min={0}
                      step={500}
                      value={priceDraft}
                      onChange={(e) => setPriceDraft(Number(e.target.value))}
                      className="w-28 px-2.5 py-1 rounded-md border border-light-outline-variant font-mono text-mono-md bg-light-surface-container-lowest"
                    />
                    <button
                      type="button"
                      onClick={() => handleSavePkgPrice(pkg.id)}
                      className="px-3 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                    >
                      OK
                    </button>
                  </div>
                ) : (
                  <div className="flex items-center justify-between pt-2">
                    <span className="font-mono text-mono-md text-light-primary font-bold tabular-nums">
                      {pkg.priceDA.toLocaleString('fr-FR')} DA (éditable)
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setEditingPkgId(pkg.id);
                        setPriceDraft(pkg.priceDA);
                      }}
                      className="font-label text-label-sm text-deep-sage hover:underline"
                    >
                      Modifier
                    </button>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </section>

      {/* Payment History Table */}
      <section className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 overflow-x-auto shadow-sm">
        <div className="p-5 border-b border-light-outline-variant/50">
          <h2 className="font-headline text-headline-md text-deep-sage">Historique des règlements &amp; Soldes</h2>
        </div>
        <table className="w-full text-left border-collapse">
          <thead className="bg-light-surface-container-low border-b border-light-outline-variant/60">
            <tr>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Date</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Client</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Prestation / Forfait</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Réglé</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Solde restant</th>
              <th className="px-5 py-3 font-label text-label-sm uppercase text-deep-sage">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-light-outline-variant/40">
            {payments.map((pay) => (
              <tr key={pay.id}>
                <td className="px-5 py-3.5 tabular-nums">{pay.date}</td>
                <td className="px-5 py-3.5 font-bold text-deep-sage">{pay.clientName}</td>
                <td className="px-5 py-3.5">{pay.itemName}</td>
                <td className="px-5 py-3.5 tabular-nums">{pay.paidDA.toLocaleString('fr-FR')} DA</td>
                <td
                  className={`px-5 py-3.5 tabular-nums ${
                    pay.remainingDA > 0 ? 'text-warning font-bold' : ''
                  }`}
                >
                  {pay.remainingDA.toLocaleString('fr-FR')} DA
                </td>
                <td className="px-5 py-3.5">
                  <div className="flex items-center gap-2">
                    <span
                      className={`px-2.5 py-1 rounded-full font-label text-label-sm ${
                        pay.status === 'Soldé'
                          ? 'bg-success-container text-on-success-container'
                          : 'bg-warning-container text-on-warning-container'
                      }`}
                    >
                      {pay.status}
                    </span>
                    {pay.status === 'Partiel' && (
                      <button
                        type="button"
                        onClick={() => settlePayment(pay.id)}
                        className="px-2.5 py-1 rounded-full bg-light-primary text-light-on-primary font-label text-label-sm"
                      >
                        Solder
                      </button>
                    )}
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </section>

      {/* Add Payment Modal */}
      {modalOpen && (
        <div
          className="fixed inset-0 z-50 bg-light-scrim/40 flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Enregistrer un règlement"
        >
          <form
            onSubmit={handleCreatePayment}
            className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant p-7 max-w-md w-full shadow-lg flex flex-col gap-4"
          >
            <div className="flex items-center justify-between">
              <h2 className="font-headline text-headline-md text-deep-sage">Enregistrer un règlement</h2>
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
              <span className="font-label text-label-sm text-deep-sage">Prestation / Forfait</span>
              <select
                value={itemName}
                onChange={(e) => {
                  const chosen = packages.find((p) => p.name === e.target.value);
                  setItemName(e.target.value);
                  if (chosen) {
                    setTotalDA(chosen.priceDA);
                    setPaidDA(chosen.priceDA);
                  }
                }}
                className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md bg-light-surface-container-lowest"
              >
                {packages.map((p) => (
                  <option key={p.id} value={p.name}>
                    {p.name} ({p.priceDA.toLocaleString('fr-FR')} DA)
                  </option>
                ))}
              </select>
            </label>
            <div className="grid grid-cols-2 gap-3">
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Montant total (DA)</span>
                <input
                  type="number"
                  min={0}
                  value={totalDA}
                  onChange={(e) => setTotalDA(Number(e.target.value))}
                  className="px-3.5 py-2 rounded-md border border-light-outline-variant text-body-md"
                />
              </label>
              <label className="flex flex-col gap-1">
                <span className="font-label text-label-sm text-deep-sage">Montant réglé (DA)</span>
                <input
                  type="number"
                  min={0}
                  value={paidDA}
                  onChange={(e) => setPaidDA(Number(e.target.value))}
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
                Valider
              </button>
            </div>
          </form>
        </div>
      )}
    </AdminLayout>
  );
};
