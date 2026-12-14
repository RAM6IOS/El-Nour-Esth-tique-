import { Language } from '../types/clinic';

export interface TranslationBundle {
  dir: 'ltr' | 'rtl';
  nav_home: string;
  nav_services: string;
  nav_about: string;
  nav_contact: string;
  cta_rdv: string;
  cta_rdv_short: string;
  cta_services: string;
  hero_badge: string;
  hero_title: string;
  hero_sub: string;
  approach_kicker: string;
  approach_title: string;
  approach_body: string;
  poles_kicker: string;
  poles_title: string;
  explore_all: string;
  cat_a_label: string;
  cat_a_title: string;
  cat_a_desc: string;
  cat_a_btn: string;
  cat_b_label: string;
  cat_b_title: string;
  cat_b_desc: string;
  cat_b_btn: string;
  learn_more: string;
  why_kicker: string;
  why_title: string;
  why_1_title: string;
  why_1_desc: string;
  why_2_title: string;
  why_2_desc: string;
  why_3_title: string;
  why_3_desc: string;
  why_4_title: string;
  why_4_desc: string;
  patient_info_title: string;
  patient_info_intro: string;
  patient_info_1: string;
  patient_info_2: string;
  patient_info_3: string;
  patient_info_cta: string;
  testimonials_kicker: string;
  testimonials_title: string;
  testimonials_badge: string;
  location_kicker: string;
  location_title: string;
  location_desc: string;
  location_btn: string;
  footer_nav: string;
  footer_portal: string;
  footer_admin: string;
  footer_rights: string;
  footer_note: string;
}

export const TRANSLATIONS: Record<Language, TranslationBundle> = {
  fr: {
    dir: 'ltr',
    nav_home: 'Accueil',
    nav_services: 'Nos Services',
    nav_about: 'À Propos',
    nav_contact: 'Contact',
    cta_rdv: 'Demander un rendez-vous',
    cta_rdv_short: 'Demander un RDV',
    cta_services: 'Découvrir nos services',
    hero_badge: 'El Nour Health Care · عيادة النور الطبية · Larbaâ, Blida',
    hero_title: 'Prenez soin de vous, naturellement.',
    hero_sub:
      "Un accompagnement personnalisé autour de l'esthétique médicale et de la nutrition, dans un cadre médical calme, confidentiel et attentif à votre équilibre.",
    approach_kicker: 'Notre Approche',
    approach_title: 'Une vision mesurée du bien-être et du soin médical',
    approach_body:
      "Située à Larbaâ (wilaya de Blida), la clinique El Nour Esthétique réunit deux pôles complémentaires : l'esthétique médicale et l'accompagnement nutritionnel. Chaque parcours débute par une écoute attentive et une évaluation individuelle, afin de proposer des soins adaptés sans promesse excessive.",
    poles_kicker: 'Nos Deux Pôles',
    poles_title: 'Aperçu de nos accompagnements',
    explore_all: 'Explorer tout le répertoire',
    cat_a_label: 'Catégorie A',
    cat_a_title: 'Esthétique médicale',
    cat_a_desc:
      "Consultations d'évaluation cutanée et protocoles esthétiques non invasifs ou médicaux définis avec le praticien selon vos besoins et votre peau.",
    cat_a_btn: 'Voir les soins',
    cat_b_label: 'Catégorie B',
    cat_b_title: 'Nutrition & Suivi',
    cat_b_desc:
      'Consultations de nutrition, bilans alimentaires et suivi personnalisé dans le temps pour accompagner vos habitudes et votre bien-être durable.',
    cat_b_btn: 'Voir les consultations',
    learn_more: 'En savoir plus',
    why_kicker: 'Nos Engagements',
    why_title: 'Pourquoi choisir El Nour Esthétique',
    why_1_title: 'Cadre médical attentif',
    why_1_desc: 'Accueil confidentiel, hygiène rigoureuse et information claire avant chaque rendez-vous.',
    why_2_title: 'Écoute personnalisée',
    why_2_desc: 'Chaque demande est évaluée individuellement selon votre profil et vos objectifs réalistes.',
    why_3_title: 'Approche globale',
    why_3_desc: 'Synergie entre soins esthétiques médicaux et équilibre nutritionnel suivi dans le temps.',
    why_4_title: 'Organisation fluide',
    why_4_desc: 'Demande de rendez-vous en ligne et confirmation directe par le secrétariat de la clinique.',
    patient_info_title: 'Informations patients',
    patient_info_intro: 'Afin de vous accueillir dans les meilleures conditions à Larbaâ :',
    patient_info_1: 'Toute demande en ligne est examinée par notre équipe avant confirmation définitive.',
    patient_info_2: 'Les protocoles et disponibilités des soins sont précisés lors de la consultation préalable.',
    patient_info_3: 'Vos données personnelles restent strictement confidentielles au sein de la clinique.',
    patient_info_cta: 'Faire une demande de rendez-vous',
    testimonials_kicker: "Retours d'expérience",
    testimonials_title: 'Témoignages de nos patients',
    testimonials_badge: 'Exemples éditables par la clinique',
    location_kicker: 'Nous trouver',
    location_title: 'Larbaâ, Wilaya de Blida, Algérie',
    location_desc:
      "Adresse exacte, numéro de téléphone et horaires d'ouverture sont configurables depuis les paramètres de la clinique.",
    location_btn: 'Coordonnées & Accès',
    footer_nav: 'Navigation',
    footer_portal: 'Portail Interne',
    footer_admin: 'Espace Administration',
    footer_rights: '© 2026 El Nour Esthétique. Tous droits réservés.',
    footer_note: 'Prototype de démonstration — Informations cliniques modifiables',
  },
  ar: {
    dir: 'rtl',
    nav_home: 'الرئيسية',
    nav_services: 'خدماتنا',
    nav_about: 'عن العيادة',
    nav_contact: 'اتصل بنا',
    cta_rdv: 'طلب موعد',
    cta_rdv_short: 'طلب موعد',
    cta_services: 'اكتشف خدماتنا',
    hero_badge: 'عيادة النور الطبية · El Nour Health Care · الأربعاء، البليدة',
    hero_title: 'اعتنِ بنفسك، بشكل طبيعي.',
    hero_sub:
      'مرافقة شخصية في الطب التجميلي والتغذية داخل عيادة النور الطبية بالأربعاء، البليدة، في إطار طبي هادئ وسري يراعي توازنكم.',
    approach_kicker: 'منهجيتنا',
    approach_title: 'رؤية متزنة للعناية الطبية والتجميلية',
    approach_body:
      'تقع عيادة النور للتجميل في الأربعاء (ولاية البليدة) وتجمع بين قطبين متكاملين: الطب التجميلي والمرافقة الغذائية. يبدأ كل مسار بالاستماع الدقيق والتقييم الفردي لتقديم عناية مناسبة وواقعية.',
    poles_kicker: 'قطبانا الطبيان',
    poles_title: 'نظرة على برامج المرافقة',
    explore_all: 'تصفح جميع الخدمات',
    cat_a_label: 'الفئة أ',
    cat_a_title: 'الطب التجميلي',
    cat_a_desc:
      'استشارات تقييم البشرة وبروتوكولات العناية التجميلية الطبية المحددة مع الطبيب وفق احتياجاتكم وطبيعة بشرتكم.',
    cat_a_btn: 'عرض العلاجات',
    cat_b_label: 'الفئة ب',
    cat_b_title: 'التغذية والمتابعة',
    cat_b_desc:
      'استشارات التغذية، التقييم الغذائي والمتابعة الشخصية المستمرة لمرافقة عاداتكم وتحقيق توازن مستدام.',
    cat_b_btn: 'عرض الاستشارات',
    learn_more: 'المزيد من التفاصيل',
    why_kicker: 'التزاماتنا',
    why_title: 'لماذا تختارون عيادة النور',
    why_1_title: 'إطار طبي موثوق',
    why_1_desc: 'استقبال سري، نظافة صارمة ومعلومات واضحة قبل كل موعد.',
    why_2_title: 'استماع شخصي',
    why_2_desc: 'يتم تقييم كل طلب بشكل فردي وفق وضعكم وأهدافكم الواقعية.',
    why_3_title: 'مقاربة شاملة',
    why_3_desc: 'تكامل بين العناية التجميلية الطبية والتوازن الغذائي المتابع عبر الزمن.',
    why_4_title: 'تنظيم سلس',
    why_4_desc: 'طلب الموعد عبر الإنترنت مع تأكيد مباشر من طرف سكرتارية العيادة.',
    patient_info_title: 'معلومات المرضى',
    patient_info_intro: 'لاستقبالكم في أفضل الظروف بعيادتنا في الأربعاء:',
    patient_info_1: 'يتم مراجعة كل طلب إلكتروني من طرف فريقنا قبل التأكيد النهائي.',
    patient_info_2: 'تُحدَّد البروتوكولات وتوفر المواعيد خلال الاستشارة الأولية.',
    patient_info_3: 'تبقى بياناتكم الشخصية سرية تماماً داخل العيادة.',
    patient_info_cta: 'تقديم طلب موعد',
    testimonials_kicker: 'آراء المراجعين',
    testimonials_title: 'شهادات مرضانا',
    testimonials_badge: 'نماذج قابلة للتعديل من طرف العيادة',
    location_kicker: 'موقعنا',
    location_title: 'الأربعاء، ولاية البليدة، الجزائر',
    location_desc: 'العنوان الدقيق، رقم الهاتف وأوقات العمل قابلة للتخصيص من إعدادات العيادة.',
    location_btn: 'العنوان والاتصال',
    footer_nav: 'التنقل',
    footer_portal: 'البوابة الداخلية',
    footer_admin: 'فضاء الإدارة',
    footer_rights: '© 2026 عيادة النور للتجميل. جميع الحقوق محفوظة.',
    footer_note: 'نموذج تجريبي — معلومات العيادة قابلة للتعديل',
  },
  en: {
    dir: 'ltr',
    nav_home: 'Home',
    nav_services: 'Services',
    nav_about: 'About',
    nav_contact: 'Contact',
    cta_rdv: 'Request an appointment',
    cta_rdv_short: 'Book Visit',
    cta_services: 'Explore services',
    hero_badge: 'El Nour Health Care · عيادة النور الطبية · Larbaâ, Blida',
    hero_title: 'Take care of yourself, naturally.',
    hero_sub:
      'Personalized guidance in medical aesthetics and nutrition in a calm, confidential clinical setting in Larbaâ, Blida.',
    approach_kicker: 'Our Approach',
    approach_title: 'A measured vision of clinical care and well-being',
    approach_body:
      'Located in Larbaâ (Blida), El Nour Esthétique brings together two complementary departments: medical aesthetics and nutritional guidance. Every journey begins with attentive listening and individual assessment.',
    poles_kicker: 'Our Two Departments',
    poles_title: 'Overview of our care programs',
    explore_all: 'Explore full directory',
    cat_a_label: 'Category A',
    cat_a_title: 'Medical Aesthetics',
    cat_a_desc:
      'Skin evaluation consultations and medical aesthetic protocols tailored with the practitioner according to your needs.',
    cat_a_btn: 'View treatments',
    cat_b_label: 'Category B',
    cat_b_title: 'Nutrition & Follow-up',
    cat_b_desc:
      'Nutrition consultations, dietary assessments, and ongoing follow-up to support sustainable daily habits.',
    cat_b_btn: 'View consultations',
    learn_more: 'Learn more',
    why_kicker: 'Our Commitments',
    why_title: 'Why choose El Nour Esthétique',
    why_1_title: 'Attentive medical setting',
    why_1_desc: 'Confidential reception, strict hygiene, and clear guidance before every appointment.',
    why_2_title: 'Personalized listening',
    why_2_desc: 'Each request is evaluated individually according to your profile and realistic goals.',
    why_3_title: 'Holistic approach',
    why_3_desc: 'Synergy between medical aesthetic care and long-term nutritional balance.',
    why_4_title: 'Seamless organization',
    why_4_desc: 'Online appointment request followed by direct confirmation from our clinic desk.',
    patient_info_title: 'Patient information',
    patient_info_intro: 'To welcome you in the best conditions in Larbaâ:',
    patient_info_1: 'Every online request is reviewed by our team prior to final confirmation.',
    patient_info_2: 'Care protocols and availability are clarified during the initial consultation.',
    patient_info_3: 'Your personal information remains strictly confidential within the clinic.',
    patient_info_cta: 'Request an appointment',
    testimonials_kicker: 'Patient feedback',
    testimonials_title: 'Patient testimonials',
    testimonials_badge: 'Editable clinic examples',
    location_kicker: 'Find us',
    location_title: 'Larbaâ, Blida Province, Algeria',
    location_desc: 'Exact address, phone number, and opening hours are configurable from clinic settings.',
    location_btn: 'Contact & Access',
    footer_nav: 'Navigation',
    footer_portal: 'Internal Portal',
    footer_admin: 'Admin Workspace',
    footer_rights: '© 2026 El Nour Esthétique. All rights reserved.',
    footer_note: 'Demonstration prototype — Editable clinic details',
  },
};
