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
    background: 'Background',
    backgroundText:
      'I’m passionate about **multiplatform development** and enjoy building efficient, scalable and user-friendly applications. I earned my **Higher Technician degree in Multiplatform Application Development (DAM)**, specializing in **Machine Learning**, with a final grade of **9.47/10**, and I constantly push myself beyond the classroom, picking up new technologies and tackling challenges with enthusiasm.',
    next: 'What’s next',
    nextText:
      'I’m now in my **second year of Computer Engineering** at UTAMED. I’m especially interested in building **technology solutions for industrial environments**, applying what I learn to real-world problems.',
    beyond: 'Beyond code',
    beyondText:
      'I’m an avid gamer and enjoy exploring new restaurants. I’m also involved in an animal-rescue group that finds loving homes for abandoned pets. My two cats, **Loki** and **Wanda**, keep me company every day — and yes, they’re named after Marvel characters (no world domination at home… for now).',
    facts: {
      location: 'Seville, Spain',
      education: 'DAM · ML specialization',
      studying: 'Computer Engineering',
      languages: 'Spanish, English, French',
    },
    skills: 'Technical skills',
    softSkills: 'Soft skills',
    softSkillList: [
      'Teamwork',
      'Communication',
      'Adaptability',
      'Time management',
      'Problem solving',
      'Creativity',
      'Critical thinking',
      'Leadership',
    ],
    languages: 'Languages',
    languageList: [
      ['Spanish', 'Native'],
      ['English', 'Upper intermediate'],
      ['French', 'Basic'],
    ] as [string, string][],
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
    background: 'Trayectoria',
    backgroundText:
      'Me apasiona el **desarrollo multiplataforma** y disfruto creando aplicaciones eficientes, escalables y fáciles de usar. Obtuve el título de **Técnico Superior en Desarrollo de Aplicaciones Multiplataforma (DAM)**, con especialidad en **Machine Learning** y una nota media de **9,47**, y siempre voy más allá de lo que se ve en clase: me gusta aprender nuevas tecnologías y afrontar retos con entusiasmo.',
    next: 'Próximos pasos',
    nextText:
      'Ahora curso **segundo de Ingeniería Informática** en la UTAMED. Me interesa especialmente el desarrollo de **soluciones tecnológicas aplicadas a entornos industriales**, llevando lo que aprendo a problemas reales.',
    beyond: 'Más allá del código',
    beyondText:
      'Soy un gran aficionado a los videojuegos y me encanta descubrir restaurantes nuevos. También colaboro con un grupo de rescate animal que busca hogares para mascotas abandonadas. Mis dos gatos, **Loki** y **Wanda**, me acompañan cada día; y sí, se llaman así por los personajes de Marvel (por ahora, nada de dominar el mundo en casa…).',
    facts: {
      location: 'Sevilla, España',
      education: 'DAM · especialidad ML',
      studying: 'Ingeniería Informática',
      languages: 'Español, inglés, francés',
    },
    skills: 'Competencias técnicas',
    softSkills: 'Habilidades blandas',
    softSkillList: [
      'Trabajo en equipo',
      'Comunicación',
      'Adaptabilidad',
      'Gestión del tiempo',
      'Resolución de problemas',
      'Creatividad',
      'Pensamiento crítico',
      'Liderazgo',
    ],
    languages: 'Idiomas',
    languageList: [
      ['Español', 'Nativo'],
      ['Inglés', 'Intermedio alto'],
      ['Francés', 'Básico'],
    ],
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
    background: 'Werdegang',
    backgroundText:
      'Ich begeistere mich für **plattformübergreifende Entwicklung** und entwickle gerne effiziente, skalierbare und benutzerfreundliche Anwendungen. Meinen **höheren Berufsabschluss in plattformübergreifender Anwendungsentwicklung (DAM)** mit Schwerpunkt **Machine Learning** habe ich mit einem Notendurchschnitt von **9,47/10** abgeschlossen, und ich lerne ständig über den Unterricht hinaus – neue Technologien und Herausforderungen nehme ich mit Begeisterung an.',
    next: 'Nächste Schritte',
    nextText:
      'Derzeit studiere ich im **zweiten Jahr Informatik** an der UTAMED. Besonders interessiere ich mich für **technologische Lösungen für industrielle Umgebungen** und wende das Gelernte gerne auf reale Probleme an.',
    beyond: 'Abseits des Codes',
    beyondText:
      'Ich bin leidenschaftlicher Gamer und probiere gerne neue Restaurants aus. Außerdem engagiere ich mich in einer Tierschutzgruppe, die ein liebevolles Zuhause für ausgesetzte Tiere sucht. Meine beiden Katzen **Loki** und **Wanda** leisten mir jeden Tag Gesellschaft – und ja, sie sind nach den Marvel-Figuren benannt (bisher keine Weltherrschaft zu Hause … noch nicht).',
    facts: {
      location: 'Sevilla, Spanien',
      education: 'DAM · Schwerpunkt ML',
      studying: 'Informatik',
      languages: 'Spanisch, Englisch, Französisch',
    },
    skills: 'Technische Kompetenzen',
    softSkills: 'Soft Skills',
    softSkillList: [
      'Teamfähigkeit',
      'Kommunikation',
      'Anpassungsfähigkeit',
      'Zeitmanagement',
      'Problemlösung',
      'Kreativität',
      'Kritisches Denken',
      'Führung',
    ],
    languages: 'Sprachen',
    languageList: [
      ['Spanisch', 'Muttersprache'],
      ['Englisch', 'Obere Mittelstufe'],
      ['Französisch', 'Grundkenntnisse'],
    ],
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
    background: 'Parcours',
    backgroundText:
      'Passionné par le **développement multiplateforme**, j’aime concevoir des applications efficaces, évolutives et faciles à utiliser. J’ai obtenu mon **diplôme de technicien supérieur en développement d’applications multiplateformes (DAM)**, spécialité **Machine Learning**, avec une moyenne de **9,47/10**, et je vais constamment au-delà des cours en adoptant de nouvelles technologies et en relevant les défis avec enthousiasme.',
    next: 'Et ensuite',
    nextText:
      'Je suis actuellement en **deuxième année d’ingénierie informatique** à l’UTAMED. Je m’intéresse particulièrement aux **solutions technologiques pour les environnements industriels**, en appliquant ce que j’apprends à des problèmes concrets.',
    beyond: 'En dehors du code',
    beyondText:
      'Grand amateur de jeux vidéo, j’aime aussi découvrir de nouveaux restaurants. Je participe à une association de protection animale qui trouve des foyers aimants pour les animaux abandonnés. Mes deux chats, **Loki** et **Wanda**, me tiennent compagnie chaque jour — et oui, ils portent les noms des personnages Marvel (pas encore de domination du monde à la maison… pour l’instant).',
    facts: {
      location: 'Séville, Espagne',
      education: 'DAM · spécialité ML',
      studying: 'Ingénierie informatique',
      languages: 'Espagnol, anglais, français',
    },
    skills: 'Compétences techniques',
    softSkills: 'Savoir-être',
    softSkillList: [
      'Travail en équipe',
      'Communication',
      'Adaptabilité',
      'Gestion du temps',
      'Résolution de problèmes',
      'Créativité',
      'Esprit critique',
      'Leadership',
    ],
    languages: 'Langues',
    languageList: [
      ['Espagnol', 'Langue maternelle'],
      ['Anglais', 'Intermédiaire avancé'],
      ['Français', 'Notions de base'],
    ],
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
