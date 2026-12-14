export type Language = 'fr' | 'ar' | 'en';

export type AppRoute =
  | 'home'
  | 'services'
  | 'service-detail'
  | 'appointment'
  | 'about'
  | 'contact'
  | 'admin-dashboard'
  | 'admin-clients'
  | 'admin-appointments'
  | 'admin-sessions'
  | 'admin-nutrition'
  | 'admin-payments'
  | 'admin-reports';

export type ServiceCategory = 'Esthétique médicale' | 'Nutrition';

export type AppointmentStatus =
  | 'Nouvelle demande'
  | 'En attente'
  | 'Confirmé'
  | 'Client arrivé'
  | 'En cours'
  | 'Terminé'
  | 'Annulé';

export type StaffRole = 'Direction' | 'Médecin' | 'Secrétariat';

export interface ClinicService {
  id: string;
  category: ServiceCategory;
  title: string;
  shortDescription: string;
  heroIntro: string;
  fullDescription: string;
  durationHint: string;
  preparation: string[];
  imageUrl: string;
}

export interface ClientRecord {
  id: string;
  name: string;
  phone: string;
  category: ServiceCategory;
  registeredAt: string;
  status: string;
  nextAppointment?: string;
  notes: string;
  history: string[];
}

export interface AppointmentRecord {
  id: string;
  clientId?: string;
  clientName: string;
  clientPhone: string;
  category: ServiceCategory;
  service: string;
  date: string; // YYYY-MM-DD
  displayDate: string; // DD/MM/YYYY or DD/MM
  time: string;
  contactMethod: 'Appel téléphonique' | 'WhatsApp';
  message?: string;
  staff: string;
  status: AppointmentStatus;
}

export interface SessionProgram {
  id: string;
  clientName: string;
  title: string;
  totalSessions: number;
  completedSessions: number;
  nextDate: string;
  lastDate?: string;
  status: 'En cours' | 'Terminé';
}

export interface SessionHistoryItem {
  id: string;
  clientName: string;
  programTitle: string;
  sessionLabel: string;
  date: string;
  status: 'Programmée' | 'Terminée';
}

export interface NutritionNote {
  id: string;
  stepLabel: string;
  title: string;
  note: string;
  dotColor: 'primary' | 'gold' | 'muted';
}

export interface NutritionClientFollowUp {
  id: string;
  clientName: string;
  lastVisit: string;
  nextFollowUp: string;
  status: 'Actif' | 'À planifier' | 'Bilan initial';
  badgeLabel: string;
  timeline: NutritionNote[];
}

export interface ServicePackage {
  id: string;
  name: string;
  subtitle: string;
  priceDA: number;
}

export interface PaymentRecord {
  id: string;
  date: string;
  clientName: string;
  itemName: string;
  paidDA: number;
  remainingDA: number;
  status: 'Soldé' | 'Partiel';
}

export interface AdminTask {
  id: string;
  label: string;
  done: boolean;
}

export interface ActivityLog {
  id: string;
  text: string;
  timeAgo: string;
}

export interface ContactMessage {
  id: string;
  name: string;
  phone: string;
  subject: string;
  message: string;
  createdAt: string;
}

export interface TeamMember {
  id: string;
  index: string;
  roleTitle: string;
  subtitle: string;
  bio: string;
}

export interface ClinicInfo {
  name: string;
  arabicName: string;
  tagline: string;
  address: string;
  phone: string;
  whatsapp: string;
  hours: string;
  email: string;
}
