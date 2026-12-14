import React, { useState } from 'react';
import { AdminLayout } from '../../components/AdminLayout';
import { useClinic } from '../../context/ClinicContext';

export const ReportsPage: React.FC = () => {
  const { appointments, clients, programs, nutritionFollowUps, payments } = useClinic();
  const [period, setPeriod] = useState<'T4 2026' | 'Décembre 2026' | 'Annuel 2026'>('T4 2026');

  const estCount = appointments.filter((a) => a.category === 'Esthétique médicale').length;
  const nutCount = appointments.filter((a) => a.category === 'Nutrition').length;
  const totalCount = Math.max(1, estCount + nutCount);
  const estPct = Math.round((estCount / totalCount) * 100);
  const nutPct = 100 - estPct;

  const totalRevenue = 1864000 + payments.reduce((sum, p) => sum + p.paidDA, 0);
  const completedSessions = 121 + programs.reduce((sum, p) => sum + p.completedSessions, 0);

  const periodMultiplier = period === 'Décembre 2026' ? 0.35 : period === 'Annuel 2026' ? 2.4 : 1;

  const monthlyBars = [
    { label: 'Août', value: 42, heightClass: 'h-20', color: 'bg-light-secondary-container', bold: false },
    { label: 'Sept', value: 58, heightClass: 'h-28', color: 'bg-light-primary-container', bold: false },
    { label: 'Oct', value: 66, heightClass: 'h-32', color: 'bg-light-primary-container', bold: false },
    { label: 'Nov', value: 84, heightClass: 'h-40', color: 'bg-light-primary', bold: false },
    { label: 'Déc', value: 76, heightClass: 'h-36', color: 'bg-champagne-gold', bold: true },
  ];

  const handleExportCsv = () => {
    const csvRows = [
      ['Indicateur', 'Valeur', 'Période'],
      ['Total rendez-vous', String(Math.round((178 + appointments.length) * periodMultiplier)), period],
      ['Nouveaux clients', String(Math.round((37 + clients.length) * periodMultiplier)), period],
      ['Séances terminées', String(Math.round(completedSessions * periodMultiplier)), period],
      ['Suivis à venir', String(16 + nutritionFollowUps.length), period],
      ['Revenus (DA)', String(Math.round(totalRevenue * periodMultiplier)), period],
    ];
    const csvContent = csvRows.map((r) => r.join(',')).join('\n');
    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `rapport_el_nour_${period.replace(/\s+/g, '_').toLowerCase()}.csv`;
    link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <AdminLayout
      title="Rapports & Analytique"
      headerRight={
        <div className="flex items-center gap-3">
          <select
            value={period}
            onChange={(e) => setPeriod(e.target.value as 'T4 2026' | 'Décembre 2026' | 'Annuel 2026')}
            className="px-3 py-1.5 rounded-full border border-light-outline-variant bg-light-surface-container-lowest font-label text-label-sm text-deep-sage"
          >
            <option value="T4 2026">Période : T4 2026 (Démo)</option>
            <option value="Décembre 2026">Période : Décembre 2026</option>
            <option value="Annuel 2026">Période : Annuel 2026</option>
          </select>
          <button
            type="button"
            onClick={handleExportCsv}
            className="inline-flex items-center gap-1.5 px-4 py-1.5 rounded-full border border-light-outline-variant text-deep-sage hover:bg-light-surface-container font-label text-label-sm whitespace-nowrap"
          >
            <span className="material-symbols-outlined text-[16px]" aria-hidden="true">
              download
            </span>
            <span>Exporter CSV</span>
          </button>
        </div>
      }
    >
      {/* Summary Metrics */}
      <section className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">Total rendez-vous</span>
          <p className="font-headline text-headline-md text-deep-sage tabular-nums mt-1">
            {Math.round((178 + appointments.length) * periodMultiplier)}
          </p>
        </div>
        <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">Nouveaux clients</span>
          <p className="font-headline text-headline-md text-deep-sage tabular-nums mt-1">
            {Math.round((37 + clients.length) * periodMultiplier)}
          </p>
        </div>
        <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">Séances terminées</span>
          <p className="font-headline text-headline-md text-light-primary tabular-nums mt-1">
            {Math.round(completedSessions * periodMultiplier)}
          </p>
        </div>
        <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 shadow-sm">
          <span className="font-label text-label-sm text-light-on-surface-variant">Suivis à venir</span>
          <p className="font-headline text-headline-md text-light-tertiary tabular-nums mt-1">
            {16 + nutritionFollowUps.length}
          </p>
        </div>
        <div className="bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-5 shadow-sm col-span-2 lg:col-span-1">
          <span className="font-label text-label-sm text-light-on-surface-variant">Revenus (Démo)</span>
          <p className="font-headline text-headline-md text-deep-sage tabular-nums mt-1">
            {Math.round(totalRevenue * periodMultiplier).toLocaleString('fr-FR')} DA
          </p>
        </div>
      </section>

      {/* Monthly Trends + Distribution */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6">
        <section className="lg:col-span-7 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-deep-sage">Tendances d'activité mensuelle</h2>
          <div className="flex items-end justify-between gap-4 h-48 pt-6 px-4 border-b border-light-outline-variant/50">
            {monthlyBars.map((bar) => (
              <div key={bar.label} className="flex-1 flex flex-col items-center gap-2 group">
                <span className="font-mono text-label-sm text-light-on-surface-variant opacity-0 group-hover:opacity-100 transition-opacity tabular-nums">
                  {bar.value} RDV
                </span>
                <div className={`w-full rounded-t-md transition-opacity group-hover:opacity-90 ${bar.heightClass} ${bar.color}`} />
                <span className={`font-label text-label-sm ${bar.bold ? 'font-bold text-deep-sage' : ''}`}>
                  {bar.label}
                </span>
              </div>
            ))}
          </div>
        </section>

        <section className="lg:col-span-5 bg-light-surface-container-lowest rounded-xl border border-light-outline-variant/60 p-6 shadow-sm flex flex-col gap-4">
          <h2 className="font-headline text-headline-md text-deep-sage">Répartition par pôle</h2>
          <table className="w-full text-left border-collapse">
            <thead className="border-b border-light-outline-variant/50">
              <tr>
                <th className="py-2 font-label text-label-sm uppercase text-deep-sage">Catégorie</th>
                <th className="py-2 font-label text-label-sm uppercase text-deep-sage">Volume</th>
                <th className="py-2 font-label text-label-sm uppercase text-deep-sage">Part</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-light-outline-variant/40 text-body-md">
              <tr>
                <td className="py-3 font-bold text-deep-sage">Esthétique médicale</td>
                <td className="py-3 tabular-nums">{110 + estCount} RDV</td>
                <td className="py-3 tabular-nums text-light-primary font-bold">{estPct}%</td>
              </tr>
              <tr>
                <td className="py-3 font-bold text-deep-sage">Nutrition &amp; Suivi</td>
                <td className="py-3 tabular-nums">{68 + nutCount} RDV</td>
                <td className="py-3 tabular-nums text-light-tertiary font-bold">{nutPct}%</td>
              </tr>
            </tbody>
          </table>
        </section>
      </div>
    </AdminLayout>
  );
};
