import React, { createContext, useContext, useEffect, useState } from 'react';
import {
  ActivityLog,
  AdminTask,
  AppRoute,
  AppointmentRecord,
  AppointmentStatus,
  ClientRecord,
  ClinicInfo,
  ClinicService,
  ContactMessage,
  Language,
  NutritionClientFollowUp,
  PaymentRecord,
  ServiceCategory,
  ServicePackage,
  SessionHistoryItem,
  SessionProgram,
  StaffRole,
  TeamMember,
} from '../types/clinic';
import {
  INITIAL_ACTIVITIES,
  INITIAL_APPOINTMENTS,
  INITIAL_CLIENTS,
  INITIAL_CLINIC_INFO,
  INITIAL_NUTRITION_FOLLOWUPS,
  INITIAL_PACKAGES,
  INITIAL_PAYMENTS,
  INITIAL_PROGRAMS,
  INITIAL_SERVICES,
  INITIAL_SESSION_HISTORY,
  INITIAL_TASKS,
  INITIAL_TEAM,
} from '../data/initialData';
import { TRANSLATIONS, TranslationBundle } from '../i18n/translations';

interface ClinicState {
  clinicInfo: ClinicInfo;
  services: ClinicService[];
  team: TeamMember[];
  clients: ClientRecord[];
  appointments: AppointmentRecord[];
  programs: SessionProgram[];
  sessionHistory: SessionHistoryItem[];
  nutritionFollowUps: NutritionClientFollowUp[];
  packages: ServicePackage[];
  payments: PaymentRecord[];
  tasks: AdminTask[];
  activities: ActivityLog[];
  messages: ContactMessage[];
  activeRole: StaffRole;
  staffEmail: string;
}

const STORAGE_KEY = 'el_nour_clinic_state_v1';

const defaultState: ClinicState = {
  clinicInfo: INITIAL_CLINIC_INFO,
  services: INITIAL_SERVICES,
  team: INITIAL_TEAM,
  clients: INITIAL_CLIENTS,
  appointments: INITIAL_APPOINTMENTS,
  programs: INITIAL_PROGRAMS,
  sessionHistory: INITIAL_SESSION_HISTORY,
  nutritionFollowUps: INITIAL_NUTRITION_FOLLOWUPS,
  packages: INITIAL_PACKAGES,
  payments: INITIAL_PAYMENTS,
  tasks: INITIAL_TASKS,
  activities: INITIAL_ACTIVITIES,
  messages: [],
  activeRole: 'Direction',
  staffEmail: 'direction@elnour-clinique.dz',
};

function loadInitialState(): ClinicState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaultState;
    const parsed = JSON.parse(raw) as Partial<ClinicState>;
    const normalizedServices = Array.isArray(parsed.services)
      ? parsed.services.map((service) => {
          const initialMatch = INITIAL_SERVICES.find((s) => s.id === service.id);
          if (initialMatch && (!service.imageUrl || service.imageUrl.startsWith('https://lh3.googleusercontent.com/'))) {
            return { ...service, imageUrl: initialMatch.imageUrl };
          }
          return service;
        })
      : defaultState.services;
    return {
      ...defaultState,
      ...parsed,
      services: normalizedServices,
    };
  } catch {
    return defaultState;
  }
}

interface ClinicContextValue extends ClinicState {
  route: AppRoute;
  selectedServiceId: string;
  selectedClientId: string;
  bookingPreselect: { category: ServiceCategory; serviceTitle: string };
  lang: Language;
  t: TranslationBundle;
  navigate: (route: AppRoute, options?: { serviceId?: string; clientId?: string; bookingCategory?: ServiceCategory; bookingService?: string; hashAnchor?: string }) => void;
  setLang: (lang: Language) => void;
  toggleRtlQuick: () => void;
  setStaffAuth: (email: string, role: StaffRole) => void;
  updateClinicInfo: (info: Partial<ClinicInfo>) => void;
  updateTeamMember: (id: string, patch: Partial<TeamMember>) => void;
  submitAppointmentRequest: (payload: {
    clientName: string;
    clientPhone: string;
    category: ServiceCategory;
    service: string;
    date: string;
    time: string;
    contactMethod: 'Appel téléphonique' | 'WhatsApp';
    message?: string;
    status?: AppointmentStatus;
    staff?: string;
  }) => void;
  updateAppointmentStatus: (id: string, status: AppointmentStatus) => void;
  rescheduleAppointment: (id: string, date: string, time: string) => void;
  addClient: (payload: { name: string; phone: string; category: ServiceCategory; notes: string }) => void;
  updateClientNotes: (id: string, notes: string) => void;
  incrementProgramSession: (programId: string) => void;
  addProgram: (payload: { clientName: string; title: string; totalSessions: number; nextDate: string }) => void;
  addNutritionNote: (followUpId: string, payload: { title: string; note: string; nextFollowUp?: string }) => void;
  addPayment: (payload: { clientName: string; itemName: string; paidDA: number; totalDA: number }) => void;
  settlePayment: (paymentId: string) => void;
  updatePackagePrice: (packageId: string, priceDA: number) => void;
  toggleTask: (taskId: string) => void;
  addTask: (label: string) => void;
  submitContactMessage: (payload: { name: string; phone: string; subject: string; message: string }) => void;
  resetDemoData: () => void;
}

const ClinicContext = createContext<ClinicContextValue | null>(null);

function formatDisplayDateTime(isoDate: string, time: string): string {
  const parts = isoDate.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]} · ${time}`;
  }
  return `${isoDate} · ${time}`;
}

function formatDateFR(isoDate: string): string {
  const parts = isoDate.split('-');
  if (parts.length === 3) {
    return `${parts[2]}/${parts[1]}/${parts[0]}`;
  }
  return isoDate;
}

export const ClinicProvider: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [state, setState] = useState<ClinicState>(loadInitialState);
  const [route, setRoute] = useState<AppRoute>('home');
  const [selectedServiceId, setSelectedServiceId] = useState<string>('eval-esthetique');
  const [selectedClientId, setSelectedClientId] = useState<string>('cli-1');
  const [bookingPreselect, setBookingPreselect] = useState<{ category: ServiceCategory; serviceTitle: string }>({
    category: 'Esthétique médicale',
    serviceTitle: "Consultation d'évaluation esthétique",
  });
  const [lang, setLangState] = useState<Language>('fr');

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch {
      // ignore storage quota errors
    }
  }, [state]);

  const t = TRANSLATIONS[lang];

  useEffect(() => {
    document.documentElement.lang = lang;
    document.documentElement.dir = t.dir;
  }, [lang, t.dir]);

  const setLang = (newLang: Language) => {
    setLangState(newLang);
  };

  const toggleRtlQuick = () => {
    setLangState((prev) => (prev === 'ar' ? 'fr' : 'ar'));
  };

  const navigate: ClinicContextValue['navigate'] = (nextRoute, options) => {
    if (options?.serviceId) setSelectedServiceId(options.serviceId);
    if (options?.clientId) setSelectedClientId(options.clientId);
    if (options?.bookingCategory || options?.bookingService) {
      setBookingPreselect((prev) => ({
        category: options.bookingCategory ?? prev.category,
        serviceTitle: options.bookingService ?? prev.serviceTitle,
      }));
    }
    setRoute(nextRoute);
    if (options?.hashAnchor) {
      setTimeout(() => {
        const el = document.getElementById(options.hashAnchor!);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const setStaffAuth = (email: string, role: StaffRole) => {
    setState((prev) => ({ ...prev, staffEmail: email, activeRole: role }));
  };

  const updateClinicInfo = (info: Partial<ClinicInfo>) => {
    setState((prev) => ({ ...prev, clinicInfo: { ...prev.clinicInfo, ...info } }));
  };

  const updateTeamMember = (id: string, patch: Partial<TeamMember>) => {
    setState((prev) => ({
      ...prev,
      team: prev.team.map((m) => (m.id === id ? { ...m, ...patch } : m)),
    }));
  };

  const submitAppointmentRequest: ClinicContextValue['submitAppointmentRequest'] = (payload) => {
    const id = `rdv-${Date.now()}`;
    const displayDate = formatDisplayDateTime(payload.date, payload.time);
    const frDate = formatDateFR(payload.date);
    const status: AppointmentStatus = payload.status ?? 'Nouvelle demande';
    const staff =
      payload.staff ?? (payload.category === 'Nutrition' ? 'Responsable Nutrition' : 'Praticien Esthétique');

    setState((prev) => {
      const existingClient = prev.clients.find(
        (c) => c.name.toLowerCase() === payload.clientName.trim().toLowerCase()
      );
      let nextClients = prev.clients;
      let clientId = existingClient?.id;

      if (existingClient) {
        nextClients = prev.clients.map((c) =>
          c.id === existingClient.id
            ? {
                ...c,
                nextAppointment: `${frDate} · ${payload.time}`,
                history: [`${frDate} — ${payload.service} (${status})`, ...c.history],
              }
            : c
        );
      } else {
        clientId = `cli-${Date.now()}`;
        const newClient: ClientRecord = {
          id: clientId,
          name: payload.clientName.trim(),
          phone: payload.clientPhone.trim(),
          category: payload.category,
          registeredAt: '14/12/2026',
          status: 'Nouveau',
          nextAppointment: `${frDate} · ${payload.time}`,
          notes: payload.message ? `Message en ligne : ${payload.message}` : 'Demande soumise en ligne.',
          history: [`${frDate} — ${payload.service} (${status})`],
        };
        nextClients = [newClient, ...prev.clients];
      }

      const newAppointment: AppointmentRecord = {
        id,
        clientId,
        clientName: payload.clientName.trim(),
        clientPhone: payload.clientPhone.trim(),
        category: payload.category,
        service: payload.service,
        date: payload.date,
        displayDate,
        time: payload.time,
        contactMethod: payload.contactMethod,
        message: payload.message,
        staff,
        status,
      };

      const newActivity: ActivityLog = {
        id: `act-${Date.now()}`,
        text: `${payload.clientName.trim()} a soumis une demande de rendez-vous (${payload.service}).`,
        timeAgo: "À l'instant",
      };

      return {
        ...prev,
        clients: nextClients,
        appointments: [newAppointment, ...prev.appointments],
        activities: [newActivity, ...prev.activities].slice(0, 8),
      };
    });
  };

  const updateAppointmentStatus = (id: string, status: AppointmentStatus) => {
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) => (a.id === id ? { ...a, status } : a)),
    }));
  };

  const rescheduleAppointment = (id: string, date: string, time: string) => {
    const displayDate = formatDisplayDateTime(date, time);
    setState((prev) => ({
      ...prev,
      appointments: prev.appointments.map((a) =>
        a.id === id ? { ...a, date, time, displayDate, status: 'Confirmé' } : a
      ),
    }));
  };

  const addClient: ClinicContextValue['addClient'] = (payload) => {
    const id = `cli-${Date.now()}`;
    const newClient: ClientRecord = {
      id,
      name: payload.name.trim(),
      phone: payload.phone.trim(),
      category: payload.category,
      registeredAt: '14/12/2026',
      status: 'Nouveau',
      notes: payload.notes.trim() || 'Dossier créé depuis le portail clinique.',
      history: ['14/12/2026 — Ouverture du dossier client'],
    };
    setState((prev) => ({
      ...prev,
      clients: [newClient, ...prev.clients],
    }));
    setSelectedClientId(id);
  };

  const updateClientNotes = (id: string, notes: string) => {
    setState((prev) => ({
      ...prev,
      clients: prev.clients.map((c) => (c.id === id ? { ...c, notes } : c)),
    }));
  };

  const incrementProgramSession = (programId: string) => {
    setState((prev) => {
      const target = prev.programs.find((p) => p.id === programId);
      if (!target || target.completedSessions >= target.totalSessions) return prev;
      const nextCompleted = target.completedSessions + 1;
      const isDone = nextCompleted >= target.totalSessions;
      const newHistory: SessionHistoryItem = {
        id: `sh-${Date.now()}`,
        clientName: target.clientName.replace(' (Client A)', ''),
        programTitle: target.title,
        sessionLabel: `Séance ${nextCompleted} / ${target.totalSessions}`,
        date: '14/12/2026',
        status: 'Terminée',
      };
      const newActivity: ActivityLog = {
        id: `act-${Date.now()}`,
        text: `${target.clientName.replace(' (Client A)', '')} — Séance ${nextCompleted}/${target.totalSessions} validée et enregistrée.`,
        timeAgo: "À l'instant",
      };
      return {
        ...prev,
        programs: prev.programs.map((p) =>
          p.id === programId
            ? {
                ...p,
                completedSessions: nextCompleted,
                status: isDone ? 'Terminé' : 'En cours',
                lastDate: '14/12/2026',
              }
            : p
        ),
        sessionHistory: [newHistory, ...prev.sessionHistory],
        activities: [newActivity, ...prev.activities].slice(0, 8),
      };
    });
  };

  const addProgram: ClinicContextValue['addProgram'] = (payload) => {
    const newProg: SessionProgram = {
      id: `prog-${Date.now()}`,
      clientName: payload.clientName.trim(),
      title: payload.title.trim(),
      totalSessions: payload.totalSessions,
      completedSessions: 0,
      nextDate: formatDateFR(payload.nextDate),
      status: 'En cours',
    };
    setState((prev) => ({
      ...prev,
      programs: [newProg, ...prev.programs],
    }));
  };

  const addNutritionNote: ClinicContextValue['addNutritionNote'] = (followUpId, payload) => {
    setState((prev) => ({
      ...prev,
      nutritionFollowUps: prev.nutritionFollowUps.map((f) => {
        if (f.id !== followUpId) return f;
        const nextNum = f.timeline.length + 1;
        const newEntry = {
          id: `note-${Date.now()}`,
          stepLabel: `14/12/2026 — Suivi #${nextNum}`,
          title: payload.title.trim(),
          note: payload.note.trim(),
          dotColor: 'primary' as const,
        };
        return {
          ...f,
          lastVisit: '14/12/2026',
          nextFollowUp: payload.nextFollowUp ? formatDateFR(payload.nextFollowUp) : f.nextFollowUp,
          status: 'Actif',
          timeline: [newEntry, ...f.timeline],
        };
      }),
    }));
  };

  const addPayment: ClinicContextValue['addPayment'] = (payload) => {
    const remaining = Math.max(0, payload.totalDA - payload.paidDA);
    const newPayment: PaymentRecord = {
      id: `pay-${Date.now()}`,
      date: '14/12/2026',
      clientName: payload.clientName.trim(),
      itemName: payload.itemName.trim(),
      paidDA: payload.paidDA,
      remainingDA: remaining,
      status: remaining === 0 ? 'Soldé' : 'Partiel',
    };
    const newAct: ActivityLog = {
      id: `act-${Date.now()}`,
      text: `${payload.clientName.trim()} — Règlement de ${payload.paidDA.toLocaleString('fr-FR')} DA enregistré.`,
      timeAgo: "À l'instant",
    };
    setState((prev) => ({
      ...prev,
      payments: [newPayment, ...prev.payments],
      activities: [newAct, ...prev.activities].slice(0, 8),
    }));
  };

  const settlePayment = (paymentId: string) => {
    setState((prev) => ({
      ...prev,
      payments: prev.payments.map((p) =>
        p.id === paymentId
          ? {
              ...p,
              paidDA: p.paidDA + p.remainingDA,
              remainingDA: 0,
              status: 'Soldé',
            }
          : p
      ),
    }));
  };

  const updatePackagePrice = (packageId: string, priceDA: number) => {
    setState((prev) => ({
      ...prev,
      packages: prev.packages.map((pkg) => (pkg.id === packageId ? { ...pkg, priceDA } : pkg)),
    }));
  };

  const toggleTask = (taskId: string) => {
    setState((prev) => ({
      ...prev,
      tasks: prev.tasks.map((task) => (task.id === taskId ? { ...task, done: !task.done } : task)),
    }));
  };

  const addTask = (label: string) => {
    if (!label.trim()) return;
    setState((prev) => ({
      ...prev,
      tasks: [...prev.tasks, { id: `t-${Date.now()}`, label: label.trim(), done: false }],
    }));
  };

  const submitContactMessage: ClinicContextValue['submitContactMessage'] = (payload) => {
    const msg: ContactMessage = {
      id: `msg-${Date.now()}`,
      ...payload,
      createdAt: '14/12/2026',
    };
    setState((prev) => ({
      ...prev,
      messages: [msg, ...prev.messages],
      activities: [
        {
          id: `act-${Date.now()}`,
          text: `${payload.name} a envoyé un message via le formulaire Contact.`,
          timeAgo: "À l'instant",
        },
        ...prev.activities,
      ].slice(0, 8),
    }));
  };

  const resetDemoData = () => {
    localStorage.removeItem(STORAGE_KEY);
    setState(defaultState);
  };

  return (
    <ClinicContext.Provider
      value={{
        ...state,
        route,
        selectedServiceId,
        selectedClientId,
        bookingPreselect,
        lang,
        t,
        navigate,
        setLang,
        toggleRtlQuick,
        setStaffAuth,
        updateClinicInfo,
        updateTeamMember,
        submitAppointmentRequest,
        updateAppointmentStatus,
        rescheduleAppointment,
        addClient,
        updateClientNotes,
        incrementProgramSession,
        addProgram,
        addNutritionNote,
        addPayment,
        settlePayment,
        updatePackagePrice,
        toggleTask,
        addTask,
        submitContactMessage,
        resetDemoData,
      }}
    >
      {children}
    </ClinicContext.Provider>
  );
};

export function useClinic(): ClinicContextValue {
  const ctx = useContext(ClinicContext);
  if (!ctx) throw new Error('useClinic must be used within ClinicProvider');
  return ctx;
}
