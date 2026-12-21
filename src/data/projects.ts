import type { ImageMetadata } from 'astro';
import type { Localized } from '../i18n/utils';
import hopePaws from '../assets/projects/project-3.webp';
import fraudDetection from '../assets/projects/project-2.webp';
import portfolio from '../assets/projects/project-1.webp';

export interface Project {
  title: Localized;
  subtitle: Localized;
  description: Localized;
  tags: string[];
  /** Formato 'AAAA-MM' */
  date?: string;
  /** Etiqueta destacada, p. ej. 'Hackathon' */
  badge?: string;
  github?: string;
  link?: string;
  image?: ImageMetadata;
}

/** Para textos que no se traducen (nombres propios) */
const same = (text: string): Localized => ({ en: text, es: text, de: text, fr: text });

// El primero se muestra destacado a doble ancho
export const projects: Project[] = [
  {
    title: same('Hope & Paws'),
    subtitle: {
      en: 'Animal adoption mobile app',
      es: 'App móvil de adopción animal',
      de: 'Mobile App für Tieradoption',
      fr: 'Application mobile d’adoption animale',
    },
    description: {
      en: 'Cross-platform mobile app for animal adoption, with a Flutter frontend, an ASP.NET Core REST API, PostgreSQL running in Docker and Firebase authentication. Key features include user management, adoption requests, reports and external image storage, backed by complete technical documentation.',
      es: 'Aplicación móvil multiplataforma para la adopción animal, con frontend en Flutter, backend API REST en ASP.NET Core, PostgreSQL en Docker y autenticación con Firebase. Incluye gestión de usuarios, solicitudes de adopción, reportes y almacenamiento externo de imágenes, junto con documentación técnica completa.',
      de: 'Plattformübergreifende Mobile App für die Tieradoption mit Flutter-Frontend, REST-API in ASP.NET Core, PostgreSQL in Docker und Firebase-Authentifizierung. Zu den Kernfunktionen gehören Benutzerverwaltung, Adoptionsanfragen, Meldungen und externe Bildspeicherung – inklusive vollständiger technischer Dokumentation.',
      fr: 'Application mobile multiplateforme d’adoption animale, avec un frontend Flutter, une API REST en ASP.NET Core, PostgreSQL sous Docker et une authentification Firebase. Fonctionnalités clés : gestion des utilisateurs, demandes d’adoption, signalements et stockage externe des images, avec une documentation technique complète.',
    },
    date: '2025-06',
    github: 'https://github.com/ShadeCoder7/pet_app',
    image: hopePaws,
    tags: ['Flutter', 'Dart', 'ASP.NET Core', 'C#', 'PostgreSQL', 'Docker', 'Firebase'],
  },
  {
    title: same('SmartAqua'),
    subtitle: {
      en: 'Integrated water management solution',
      es: 'Solución integral de gestión hídrica',
      de: 'Ganzheitliche Lösung für Wassermanagement',
      fr: 'Solution intégrée de gestion de l’eau',
    },
    description: {
      en: 'UTAMED Hackathon project linked to the European BEKINETIC/EIT ecosystem. With a multidisciplinary team, we designed a water-efficiency solution for tourism in Málaga, with a 360° audit, KPIs, predictive models and a data- and AI-driven value proposition. I developed the business model and strategic analysis (Canvas, PESTEL), aligned with the EU LIFE, Horizon Europe and NextGenerationEU programmes.',
      es: 'Proyecto del Hackathon UTAMED vinculado al ecosistema europeo BEKINETIC/EIT. Junto a un equipo multidisciplinar, diseñamos una solución de eficiencia hídrica para el turismo en Málaga, con auditoría 360º, KPIs, modelos predictivos y una propuesta de valor basada en datos e IA. Desarrollé el modelo de negocio y el análisis estratégico (Canvas, PESTEL), alineados con los programas europeos LIFE, Horizon Europe y NextGenerationEU.',
      de: 'Projekt beim UTAMED-Hackathon im europäischen BEKINETIC/EIT-Ökosystem. Im multidisziplinären Team entwickelten wir eine Lösung für mehr Wassereffizienz im Tourismus in Málaga – mit 360°-Audit, KPIs, Prognosemodellen und einem daten- und KI-basierten Wertversprechen. Ich erarbeitete das Geschäftsmodell und die strategische Analyse (Canvas, PESTEL), abgestimmt auf die EU-Programme LIFE, Horizon Europe und NextGenerationEU.',
      fr: 'Projet du hackathon UTAMED lié à l’écosystème européen BEKINETIC/EIT. Avec une équipe pluridisciplinaire, nous avons conçu une solution d’efficacité hydrique pour le tourisme à Malaga : audit à 360°, KPI, modèles prédictifs et proposition de valeur fondée sur les données et l’IA. J’ai élaboré le modèle économique et l’analyse stratégique (Canvas, PESTEL), en cohérence avec les programmes européens LIFE, Horizon Europe et NextGenerationEU.',
    },
    date: '2025-11',
    badge: 'Hackathon',
    tags: ['AI', 'Predictive models', 'KPIs', 'Business Model Canvas', 'PESTEL'],
  },
  {
    title: same('Daily Hero'),
    subtitle: {
      en: 'Gamified daily habits app',
      es: 'App de hábitos diarios gamificados',
      de: 'Gamifizierte App für tägliche Gewohnheiten',
      fr: 'Application gamifiée d’habitudes quotidiennes',
    },
    description: {
      en: 'Mobile app focused on daily habits, with gamification, rewards and visual progress tracking. Built with Unity and C#, integrating Firebase Auth, PostgreSQL and Docker, plus personalized notifications designed to keep users motivated.',
      es: 'Aplicación móvil centrada en hábitos diarios, con sistemas de gamificación, recompensas y seguimiento visual del progreso. Desarrollada con Unity y C#, integra Firebase Auth, PostgreSQL y Docker, con notificaciones personalizadas para motivar al usuario.',
      de: 'Mobile App rund um tägliche Gewohnheiten mit Gamification, Belohnungen und visueller Fortschrittsanzeige. Entwickelt mit Unity und C#, mit Firebase Auth, PostgreSQL und Docker sowie personalisierten Benachrichtigungen zur Motivation.',
      fr: 'Application mobile centrée sur les habitudes quotidiennes, avec gamification, récompenses et suivi visuel des progrès. Développée avec Unity et C#, elle intègre Firebase Auth, PostgreSQL et Docker, ainsi que des notifications personnalisées pour motiver l’utilisateur.',
    },
    date: '2025-09',
    tags: ['Unity', 'C#', 'Firebase Auth', 'PostgreSQL', 'Docker'],
  },
  {
    title: {
      en: 'Credit Card Fraud Detection',
      es: 'Detección de fraude con tarjetas',
      de: 'Erkennung von Kreditkartenbetrug',
      fr: 'Détection de fraude bancaire',
    },
    subtitle: {
      en: 'Machine learning for enhanced security',
      es: 'Machine learning para una mayor seguridad',
      de: 'Machine Learning für mehr Sicherheit',
      fr: 'Le machine learning au service de la sécurité',
    },
    description: {
      en: 'AI-powered solution for credit card fraud detection, focused on data cleaning, statistical analysis, visualization and training machine learning models that identify fraudulent transactions with high accuracy.',
      es: 'Solución basada en IA para detectar fraudes con tarjetas de crédito, centrada en la limpieza de datos, el análisis estadístico, la visualización y el entrenamiento de modelos de machine learning que identifican transacciones fraudulentas con alta precisión.',
      de: 'KI-gestützte Lösung zur Erkennung von Kreditkartenbetrug mit Schwerpunkt auf Datenbereinigung, statistischer Analyse, Visualisierung und dem Training von Machine-Learning-Modellen, die betrügerische Transaktionen mit hoher Genauigkeit erkennen.',
      fr: 'Solution basée sur l’IA pour détecter la fraude à la carte bancaire : nettoyage des données, analyse statistique, visualisation et entraînement de modèles de machine learning identifiant les transactions frauduleuses avec une grande précision.',
    },
    github: 'https://github.com/ShadeCoder7/credit-card-fraud-detection',
    image: fraudDetection,
    tags: ['Python', 'Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
  {
    title: {
      en: 'Personal Portfolio',
      es: 'Portfolio personal',
      de: 'Persönliches Portfolio',
      fr: 'Portfolio personnel',
    },
    subtitle: {
      en: 'Designed and built from scratch',
      es: 'Diseñado y desarrollado desde cero',
      de: 'Von Grund auf entworfen und entwickelt',
      fr: 'Conçu et développé de A à Z',
    },
    description: {
      en: 'This very website, designed and built from scratch to showcase my skills, experience and projects. Focused on clean design, intuitive navigation and performance, and available in four languages.',
      es: 'Esta misma web, diseñada y desarrollada desde cero para mostrar mis habilidades, experiencia y proyectos. Con un diseño limpio, navegación intuitiva y buen rendimiento, y disponible en cuatro idiomas.',
      de: 'Genau diese Website, von Grund auf entworfen und entwickelt, um meine Fähigkeiten, Erfahrung und Projekte zu präsentieren. Mit klarem Design, intuitiver Navigation und guter Performance – und in vier Sprachen verfügbar.',
      fr: 'Ce site même, conçu et développé de A à Z pour présenter mes compétences, mon expérience et mes projets. Design épuré, navigation intuitive, bonnes performances, et disponible en quatre langues.',
    },
    link: 'https://ericm-dev-portfolio.netlify.app',
    github: 'https://github.com/ShadeCoder7/Portfolio',
    image: portfolio,
    tags: ['Astro', 'Tailwind CSS', 'TypeScript', 'i18n'],
  },
];
