import type { Localized } from '../i18n/utils';

export interface SkillGroup {
  label: Localized;
  items: string[];
}

export const skillGroups: SkillGroup[] = [
  {
    label: { en: 'Languages', es: 'Lenguajes', de: 'Sprachen', fr: 'Langages' },
    items: ['C#', 'Java', 'Python', 'JavaScript', 'Dart', 'Kotlin', 'PHP'],
  },
  {
    label: { en: 'Frameworks & engines', es: 'Frameworks y motores', de: 'Frameworks & Engines', fr: 'Frameworks et moteurs' },
    items: ['ASP.NET Core', 'Spring Boot', 'Flutter', 'Symfony', 'Django', 'React', 'Angular', 'Astro', 'Tailwind CSS', 'Unity'],
  },
  {
    label: { en: 'Data & integration', es: 'Datos e integración', de: 'Daten & Integration', fr: 'Données et intégration' },
    items: ['PostgreSQL', 'MySQL', 'MongoDB', 'REST APIs', 'Firebase'],
  },
  {
    label: { en: 'Tools & methods', es: 'Herramientas y métodos', de: 'Tools & Methoden', fr: 'Outils et méthodes' },
    items: ['Git', 'Docker', 'Postman', 'Scrum', 'Kanban'],
  },
  {
    label: { en: 'Data science & ML', es: 'Data science y ML', de: 'Data Science & ML', fr: 'Data science et ML' },
    items: ['Pandas', 'NumPy', 'Matplotlib', 'Seaborn'],
  },
];
