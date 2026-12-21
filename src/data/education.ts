import type { Localized } from '../i18n/utils';

export interface Study {
  school: string;
  degree: Localized;
  start: string;
  end?: string;
  /** Nota sobre 10 */
  grade?: number;
}

export const studies: Study[] = [
  {
    school: 'Universidad Tecnológica Atlántico-Mediterráneo (UTAMED)',
    degree: {
      en: 'Bachelor’s Degree in Computer Engineering',
      es: 'Grado en Ingeniería Informática',
      de: 'Bachelor in Informatik',
      fr: 'Licence en ingénierie informatique',
    },
    start: '2025-09',
  },
  {
    school: 'Cesur Madrid Plaza Elíptica',
    degree: {
      en: 'Higher Technician in Multiplatform Application Development, specializing in Machine Learning',
      es: 'Técnico Superior en Desarrollo de Aplicaciones Multiplataforma, especialidad en Machine Learning',
      de: 'Höherer Techniker für plattformübergreifende Anwendungsentwicklung, Schwerpunkt Machine Learning',
      fr: 'Technicien supérieur en développement d’applications multiplateformes, spécialité Machine Learning',
    },
    start: '2023-11',
    end: '2025-06',
    grade: 9.47,
  },
];
