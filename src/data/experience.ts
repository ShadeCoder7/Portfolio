import type { Localized } from '../i18n/utils';

export interface Job {
  company: Localized;
  role: Localized;
  /** Tipo de relación: prácticas, colaboración... */
  type: Localized;
  /** Formato 'AAAA-MM'. Sin `end` se muestra "Actualidad". */
  start: string;
  end?: string;
  highlights: Localized<string[]>;
  tags?: string[];
}

// Ordenados del más reciente al más antiguo
export const jobs: Job[] = [
  {
    company: {
      en: 'AlmaTwins Theatre Company',
      es: 'Compañía Teatral AlmaTwins',
      de: 'Theaterkompanie AlmaTwins',
      fr: 'Compagnie théâtrale AlmaTwins',
    },
    role: {
      en: 'Web Developer & Digital Designer',
      es: 'Desarrollador web y diseño digital',
      de: 'Webentwickler & Digitaldesigner',
      fr: 'Développeur web et designer digital',
    },
    type: {
      en: 'Unpaid collaboration',
      es: 'Colaboración no remunerada',
      de: 'Unentgeltliche Mitarbeit',
      fr: 'Collaboration bénévole',
    },
    start: '2025-09',
    end: '2025-12',
    highlights: {
      en: [
        'Optimized the corporate website, improving its performance and visual consistency.',
        'Designed the new corporate identity, including logos and graphic materials.',
        'Created print-ready corporate brochures and business cards.',
        'Contributed to the digital strategy and to improving the company’s online presence.',
      ],
      es: [
        'Optimicé la web corporativa, mejorando su rendimiento y coherencia visual.',
        'Diseñé la nueva identidad corporativa, incluyendo logotipos y material gráfico.',
        'Creé dípticos corporativos y tarjetas profesionales, adaptados a impresión.',
        'Colaboré en la estrategia digital y en la mejora de la presencia online de la compañía.',
      ],
      de: [
        'Optimierung der Unternehmenswebsite hinsichtlich Performance und visueller Konsistenz.',
        'Gestaltung der neuen Corporate Identity, einschließlich Logos und Grafikmaterial.',
        'Erstellung druckfertiger Firmenbroschüren und Visitenkarten.',
        'Mitarbeit an der digitalen Strategie und an der Verbesserung der Online-Präsenz.',
      ],
      fr: [
        'Optimisation du site web de la compagnie, en améliorant ses performances et sa cohérence visuelle.',
        'Conception de la nouvelle identité visuelle, y compris les logos et les supports graphiques.',
        'Création de dépliants et de cartes de visite prêts à imprimer.',
        'Participation à la stratégie digitale et à l’amélioration de la présence en ligne de la compagnie.',
      ],
    },
  },
  {
    company: {
      en: 'CodeArts Solutions S.L.',
      es: 'CodeArts Solutions S.L.',
      de: 'CodeArts Solutions S.L.',
      fr: 'CodeArts Solutions S.L.',
    },
    role: {
      en: 'Software Developer',
      es: 'Desarrollador de software',
      de: 'Softwareentwickler',
      fr: 'Développeur logiciel',
    },
    type: {
      en: 'Internship (DAM)',
      es: 'Prácticas de Técnico Superior en DAM',
      de: 'Praktikum (DAM-Ausbildung)',
      fr: 'Stage (DAM)',
    },
    start: '2025-03',
    end: '2025-06',
    highlights: {
      en: [
        'Developed new features for DPTelemetry using C#, Unity and PostgreSQL.',
        'Optimized user interfaces and interaction flows, improving usability.',
        'Tested APIs with Postman, identified issues and fixed software bugs.',
        'Built internal modules and web applications with PHP and Symfony.',
        'Used Docker in development environments.',
        'Worked with multidisciplinary teams using Scrum and Kanban.',
        'Designed and documented a gamified application, including its architecture and business logic.',
      ],
      es: [
        'Desarrollé nuevas funcionalidades para DPTelemetry utilizando C#, Unity y PostgreSQL.',
        'Optimicé interfaces de usuario y flujos de interacción, mejorando la usabilidad.',
        'Realicé pruebas de APIs mediante Postman, detecté incidencias y corregí errores de software.',
        'Desarrollé módulos internos y aplicaciones web utilizando PHP y Symfony.',
        'Utilicé Docker en entornos de desarrollo.',
        'Colaboré con equipos multidisciplinares bajo metodologías ágiles Scrum y Kanban.',
        'Diseñé y documenté una aplicación gamificada, trabajando su arquitectura y lógica de negocio.',
      ],
      de: [
        'Entwicklung neuer Funktionen für DPTelemetry mit C#, Unity und PostgreSQL.',
        'Optimierung von Benutzeroberflächen und Interaktionsabläufen zur Verbesserung der Usability.',
        'API-Tests mit Postman, Erkennung von Problemen und Behebung von Softwarefehlern.',
        'Entwicklung interner Module und Webanwendungen mit PHP und Symfony.',
        'Einsatz von Docker in Entwicklungsumgebungen.',
        'Zusammenarbeit in multidisziplinären Teams nach Scrum und Kanban.',
        'Konzeption und Dokumentation einer gamifizierten Anwendung, einschließlich Architektur und Geschäftslogik.',
      ],
      fr: [
        'Développement de nouvelles fonctionnalités pour DPTelemetry avec C#, Unity et PostgreSQL.',
        'Optimisation des interfaces utilisateur et des parcours d’interaction pour améliorer l’ergonomie.',
        'Tests d’API avec Postman, détection d’anomalies et correction de bugs.',
        'Développement de modules internes et d’applications web avec PHP et Symfony.',
        'Utilisation de Docker dans les environnements de développement.',
        'Collaboration avec des équipes pluridisciplinaires selon les méthodes Scrum et Kanban.',
        'Conception et documentation d’une application gamifiée, de son architecture à sa logique métier.',
      ],
    },
    tags: ['C#', 'Unity', 'PostgreSQL', 'PHP', 'Symfony', 'Docker', 'Postman'],
  },
];
