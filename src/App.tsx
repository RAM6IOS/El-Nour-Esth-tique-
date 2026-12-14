/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';
import { ClinicProvider, useClinic } from './context/ClinicContext';
import { HomePage } from './pages/public/HomePage';
import { ServicesPage } from './pages/public/ServicesPage';
import { ServiceDetailPage } from './pages/public/ServiceDetailPage';
import { AppointmentPage } from './pages/public/AppointmentPage';
import { AboutPage } from './pages/public/AboutPage';
import { ContactPage } from './pages/public/ContactPage';
import { DashboardPage } from './pages/admin/DashboardPage';
import { ClientsPage } from './pages/admin/ClientsPage';
import { AppointmentsPage } from './pages/admin/AppointmentsPage';
import { SessionsPage } from './pages/admin/SessionsPage';
import { NutritionPage } from './pages/admin/NutritionPage';
import { PaymentsPage } from './pages/admin/PaymentsPage';
import { ReportsPage } from './pages/admin/ReportsPage';

const AppRouter: React.FC = () => {
  const { route } = useClinic();

  switch (route) {
    case 'home':
      return <HomePage />;
    case 'services':
      return <ServicesPage />;
    case 'service-detail':
      return <ServiceDetailPage />;
    case 'appointment':
      return <AppointmentPage />;
    case 'about':
      return <AboutPage />;
    case 'contact':
      return <ContactPage />;
    case 'admin-dashboard':
      return <DashboardPage />;
    case 'admin-clients':
      return <ClientsPage />;
    case 'admin-appointments':
      return <AppointmentsPage />;
    case 'admin-sessions':
      return <SessionsPage />;
    case 'admin-nutrition':
      return <NutritionPage />;
    case 'admin-payments':
      return <PaymentsPage />;
    case 'admin-reports':
      return <ReportsPage />;
    default:
      return <HomePage />;
  }
};

export default function App() {
  return (
    <ClinicProvider>
      <AppRouter />
    </ClinicProvider>
  );
}
