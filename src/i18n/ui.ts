/**
 * Textos de la interfaz en cada idioma.
 *
 * El inglés define la "forma" de los textos (type UIStrings) y el resto de
 * idiomas se declaran con ese tipo: si a un idioma le falta una clave o le
 * sobra, TypeScript da error. Así ninguna traducción se queda olvidada.
 *
 * Convención: el texto entre **dobles asteriscos** se resalta (ver rich() en utils.ts).
 * Los datos de experiencia, formación y proyectos están en src/data/.
 */

export const languages = {
  en: 'English',
  es: 'Español',
  de: 'Deutsch',
  fr: 'Français',
} as const;

export type Lang = keyof typeof languages;
export const defaultLang: Lang = 'en';

const en = {
  meta: {
    description:
      'Portfolio of Eric Moya, a junior software developer from Seville and Computer Engineering student, building web and mobile software with C#, Unity, REST APIs and databases.',
  },
  nav: {
    main: 'Main',
    experience: 'Experience',
    education: 'Education',
    projects: 'Projects',
    certifications: 'Certifications',
    about: 'About',
    contact: 'Contact',
    openMenu: 'Open menu',
    closeMenu: 'Close menu',
    language: 'Language',
  },
  hero: {
    status: 'Open to work',
    location: 'Seville, Spain',
    role: 'Junior Software Developer',
    tagline:
      'Higher Technician in Multiplatform Application Development (GPA **9.47/10**) and **second-year Computer Engineering** student. I build **web and mobile software** with C#, Unity, REST APIs and databases.',
    downloadCv: 'Download CV',
    email: 'Email',
    portraitAlt: 'Portrait of Eric Moya',
  },
  sections: {
    experience: 'Experience',
    education: 'Education',
    projects: 'Projects',
    certifications: 'Certifications',
    about: 'About me',
    contact: 'Contact',
  },
  dates: {
    present: 'Present',
  },
  education: {
    grade: 'Final grade',
  },
  projects: {
    technologies: 'Technologies',
    sourceCode: 'Source code',
    liveSite: 'Live site',
    more: 'More projects on GitHub',
    screenshotOf: 'Screenshot of',
  },
  about: {
    intro:
      'I’m a **junior software developer** who enjoys building efficient, user-friendly **multiplatform apps**. I’m in my second year of Computer Engineering and especially interested in **technology for industrial environments**.',
    stats: {
      grade: 'DAM final grade',
      year: '2nd',
      yearLabel: 'year of Computer Engineering',
      certifications: 'certifications',
      projects: 'projects',
    },
    beyond: 'Beyond code',
    skills: 'Technical skills',
    skillsAll: 'All',
    skillsFilter: 'Filter by category',
    softSkills: 'Soft skills',
    languages: 'Languages',
  },
  contact: {
    eyebrow: 'Have a project or an opportunity?',
    heading: 'Let’s build something together.',
    text: 'I’m looking for opportunities as a junior software developer, especially in technology for industrial environments. Write to me and I’ll get back to you as soon as I can.',
    send: 'Send an email',
    copy: 'Copy',
    copied: 'Copied ✓',
    copiedStatus: 'Email address copied to clipboard',
    copyError: 'Error',
  },
  footer: {
    builtWith: 'Built with Astro & Tailwind CSS',
    backToTop: 'Back to top ↑',
  },
};

export type UIStrings = typeof en;

const es: UIStrings = {
  meta: {
    description:
      'Portfolio de Eric Moya, desarrollador de software junior de Sevilla y estudiante de Ingeniería Informática. Desarrolla software web y móvil con C#, Unity, APIs REST y bases de datos.',
  },
  nav: {
    main: 'Principal',
    experience: 'Experiencia',
    education: 'Formación',
    projects: 'Proyectos',
    certifications: 'Certificaciones',
    about: 'Sobre mí',
    contact: 'Contacto',
    openMenu: 'Abrir menú',
    closeMenu: 'Cerrar menú',
    language: 'Idioma',
  },
  hero: {
    status: 'Disponible para trabajar',
    location: 'Sevilla, España',
    role: 'Desarrollador de Software Junior',
    tagline:
      'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (nota media **9,47**) y estudiante de **segundo curso de Ingeniería Informática**. Desarrollo **software web y móvil** con C#, Unity, APIs REST y bases de datos.',
    downloadCv: 'Descargar CV',
    email: 'Email',
    portraitAlt: 'Retrato de Eric Moya',
  },
  sections: {
    experience: 'Experiencia',
    education: 'Formación',
    projects: 'Proyectos',
    certifications: 'Certificaciones',
    about: 'Sobre mí',
    contact: 'Contacto',
  },
  dates: {
    present: 'Actualidad',
  },
  education: {
    grade: 'Nota media',
  },
  projects: {
    technologies: 'Tecnologías',
    sourceCode: 'Código fuente',
    liveSite: 'Ver web',
    more: 'Más proyectos en GitHub',
    screenshotOf: 'Captura de',
  },
  about: {
    intro:
      'Soy **desarrollador de software junior** y disfruto creando **aplicaciones multiplataforma** eficientes y fáciles de usar. Curso segundo de Ingeniería Informática y me interesa especialmente la **tecnología aplicada a entornos industriales**.',
    stats: {
      grade: 'nota media del DAM',
      year: '2.º',
      yearLabel: 'curso de Ingeniería Informática',
      certifications: 'certificaciones',
      projects: 'proyectos',
    },
    beyond: 'Más allá del código',
    skills: 'Competencias técnicas',
    skillsAll: 'Todas',
    skillsFilter: 'Filtrar por categoría',
    softSkills: 'Habilidades blandas',
    languages: 'Idiomas',
  },
  contact: {
    eyebrow: '¿Tienes un proyecto o una oportunidad?',
    heading: 'Construyamos algo juntos.',
    text: 'Busco oportunidades como desarrollador de software junior, especialmente en tecnología aplicada a entornos industriales. Escríbeme y te responderé lo antes posible.',
    send: 'Enviar un email',
    copy: 'Copiar',
    copied: 'Copiado ✓',
    copiedStatus: 'Dirección de email copiada al portapapeles',
    copyError: 'Error',
  },
  footer: {
    builtWith: 'Hecho con Astro y Tailwind CSS',
    backToTop: 'Volver arriba ↑',
  },
};

const de: UIStrings = {
  meta: {
    description:
      'Portfolio von Eric Moya, Junior-Softwareentwickler aus Sevilla und Informatikstudent. Entwicklung von Web- und Mobile-Software mit C#, Unity, REST-APIs und Datenbanken.',
  },
  nav: {
    main: 'Hauptmenü',
    experience: 'Erfahrung',
    education: 'Ausbildung',
    projects: 'Projekte',
    certifications: 'Zertifikate',
    about: 'Über mich',
    contact: 'Kontakt',
    openMenu: 'Menü öffnen',
    closeMenu: 'Menü schließen',
    language: 'Sprache',
  },
  hero: {
    status: 'Offen für Angebote',
    location: 'Sevilla, Spanien',
    role: 'Junior-Softwareentwickler',
    tagline:
      'Höherer Techniker für plattformübergreifende Anwendungsentwicklung (Notendurchschnitt **9,47/10**) und **Informatikstudent im zweiten Jahr**. Ich entwickle **Web- und Mobile-Software** mit C#, Unity, REST-APIs und Datenbanken.',
    downloadCv: 'Lebenslauf herunterladen',
    email: 'E-Mail',
    portraitAlt: 'Porträt von Eric Moya',
  },
  sections: {
    experience: 'Erfahrung',
    education: 'Ausbildung',
    projects: 'Projekte',
    certifications: 'Zertifikate',
    about: 'Über mich',
    contact: 'Kontakt',
  },
  dates: {
    present: 'Heute',
  },
  education: {
    grade: 'Abschlussnote',
  },
  projects: {
    technologies: 'Technologien',
    sourceCode: 'Quellcode',
    liveSite: 'Live ansehen',
    more: 'Weitere Projekte auf GitHub',
    screenshotOf: 'Screenshot von',
  },
  about: {
    intro:
      'Ich bin **Junior-Softwareentwickler** und entwickle gerne effiziente, benutzerfreundliche **plattformübergreifende Apps**. Ich studiere im zweiten Jahr Informatik und interessiere mich besonders für **Technologie in industriellen Umgebungen**.',
    stats: {
      grade: 'DAM-Abschlussnote',
      year: '2.',
      yearLabel: 'Studienjahr Informatik',
      certifications: 'Zertifikate',
      projects: 'Projekte',
    },
    beyond: 'Abseits des Codes',
    skills: 'Technische Kompetenzen',
    skillsAll: 'Alle',
    skillsFilter: 'Nach Kategorie filtern',
    softSkills: 'Soft Skills',
    languages: 'Sprachen',
  },
  contact: {
    eyebrow: 'Sie haben ein Projekt oder eine Stelle?',
    heading: 'Lassen Sie uns zusammenarbeiten.',
    text: 'Ich suche Möglichkeiten als Junior-Softwareentwickler, besonders im Bereich Technologie für industrielle Umgebungen. Schreiben Sie mir gerne – ich melde mich so schnell wie möglich.',
    send: 'E-Mail senden',
    copy: 'Kopieren',
    copied: 'Kopiert ✓',
    copiedStatus: 'E-Mail-Adresse in die Zwischenablage kopiert',
    copyError: 'Fehler',
  },
  footer: {
    builtWith: 'Erstellt mit Astro & Tailwind CSS',
    backToTop: 'Nach oben ↑',
  },
};

// En francés se pone un espacio fino antes de ? y : (\u202f = espacio estrecho de no separación)
const fr: UIStrings = {
  meta: {
    description:
      'Portfolio d’Eric Moya, développeur logiciel junior basé à Séville et étudiant en ingénierie informatique. Développement de logiciels web et mobiles avec C#, Unity, des API REST et des bases de données.',
  },
  nav: {
    main: 'Principal',
    experience: 'Expérience',
    education: 'Formation',
    projects: 'Projets',
    certifications: 'Certifications',
    about: 'À propos',
    contact: 'Contact',
    openMenu: 'Ouvrir le menu',
    closeMenu: 'Fermer le menu',
    language: 'Langue',
  },
  hero: {
    status: 'Ouvert aux opportunités',
    location: 'Séville, Espagne',
    role: 'Développeur logiciel junior',
    tagline:
      'Technicien supérieur en développement d’applications multiplateformes (moyenne de **9,47/10**) et **étudiant en deuxième année d’ingénierie informatique**. Je développe des **logiciels web et mobiles** avec C#, Unity, des API REST et des bases de données.',
    downloadCv: 'Télécharger le CV',
    email: 'E-mail',
    portraitAlt: 'Portrait d’Eric Moya',
  },
  sections: {
    experience: 'Expérience',
    education: 'Formation',
    projects: 'Projets',
    certifications: 'Certifications',
    about: 'À propos',
    contact: 'Contact',
  },
  dates: {
    present: 'Aujourd’hui',
  },
  education: {
    grade: 'Moyenne',
  },
  projects: {
    technologies: 'Technologies',
    sourceCode: 'Code source',
    liveSite: 'Voir le site',
    more: 'Plus de projets sur GitHub',
    screenshotOf: 'Capture d’écran de',
  },
  about: {
    intro:
      'Je suis **développeur logiciel junior** et j’aime concevoir des **applications multiplateformes** efficaces et faciles à utiliser. En deuxième année d’ingénierie informatique, je m’intéresse particulièrement aux **technologies pour les environnements industriels**.',
    stats: {
      grade: 'moyenne du DAM',
      year: '2e',
      yearLabel: 'année d’ingénierie informatique',
      certifications: 'certifications',
      projects: 'projets',
    },
    beyond: 'En dehors du code',
    skills: 'Compétences techniques',
    skillsAll: 'Toutes',
    skillsFilter: 'Filtrer par catégorie',
    softSkills: 'Savoir-être',
    languages: 'Langues',
  },
  contact: {
    eyebrow: 'Un projet ou une opportunité\u202f?',
    heading: 'Construisons quelque chose ensemble.',
    text: 'Je recherche des opportunités en tant que développeur logiciel junior, en particulier dans les technologies pour les environnements industriels. Écrivez-moi, je vous répondrai dès que possible.',
    send: 'Envoyer un e-mail',
    copy: 'Copier',
    copied: 'Copié ✓',
    copiedStatus: 'Adresse e-mail copiée dans le presse-papiers',
    copyError: 'Erreur',
  },
  footer: {
    builtWith: 'Créé avec Astro et Tailwind CSS',
    backToTop: 'Retour en haut ↑',
  },
};

export const ui: Record<Lang, UIStrings> = { en, es, de, fr };
