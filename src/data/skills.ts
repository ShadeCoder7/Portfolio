import type { Localized } from '../i18n/utils';
import type { SimpleIcon } from 'simple-icons';
import {
  siAngular, siAstro, siDart, siDjango, siDocker, siDotnet, siFirebase, siFlutter, siGit, siJavascript,
  siKotlin, siMongodb, siMysql, siNumpy, siPandas, siPhp, siPostgresql, siPostman, siPython, siReact,
  siSpringboot, siSymfony, siTailwindcss, siUnity,
} from 'simple-icons';
import {
  Brain, ChartScatter, ChartSpline, Clock, Compass, Lightbulb, MessagesSquare, Puzzle, RefreshCw, Shuffle, SquareKanban, Users, Webhook,
} from 'lucide-static';

/**
 * Cómo se dibuja el logo de una tecnología:
 * - brand: logo de Simple Icons (un único <path> SVG) pintado con el color de la marca.
 * - image: SVG propio de public/ (para logos que Simple Icons no incluye).
 * - glyph: icono genérico de Lucide para conceptos que no son marcas (REST, Scrum...).
 */
export type Logo =
  | { kind: 'brand'; path: string; color: string }
  | { kind: 'image'; src: string; color: string }
  | { kind: 'glyph'; svg: string; color: string };

export interface Skill {
  name: string;
  logo: Logo;
}

export interface SkillGroup {
  id: string;
  label: Localized;
  items: Skill[];
}

/**
 * Logo de marca con su color oficial. Algunas marcas son casi negras y no se verían
 * sobre el fondo oscuro: para ellas se pasa un color alternativo más claro.
 */
const brand = (icon: SimpleIcon, color = `#${icon.hex}`): Logo => ({ kind: 'brand', path: icon.path, color });
const image = (src: string, color: string): Logo => ({ kind: 'image', src, color });
const glyph = (svg: string, color = '#a78bfa'): Logo => ({ kind: 'glyph', svg, color });

export const skillGroups: SkillGroup[] = [
  {
    id: 'languages',
    label: { en: 'Languages', es: 'Lenguajes', de: 'Sprachen', fr: 'Langages' },
    items: [
      { name: 'C#', logo: image('/assets/icons/CSharp.svg', '#9b4f96') },
      { name: 'Java', logo: image('/assets/icons/Java.svg', '#f89820') },
      { name: 'Python', logo: brand(siPython, '#4b8bbe') },
      { name: 'JavaScript', logo: brand(siJavascript) },
      { name: 'Dart', logo: brand(siDart, '#40c4ff') },
      { name: 'Kotlin', logo: brand(siKotlin) },
      { name: 'PHP', logo: brand(siPhp, '#8f93d1') },
    ],
  },
  {
    id: 'frameworks',
    label: { en: 'Frameworks & engines', es: 'Frameworks y motores', de: 'Frameworks & Engines', fr: 'Frameworks et moteurs' },
    items: [
      { name: 'ASP.NET Core', logo: brand(siDotnet, '#8c6cf0') },
      { name: 'Spring Boot', logo: brand(siSpringboot) },
      { name: 'Flutter', logo: brand(siFlutter, '#47c5fb') },
      { name: 'Symfony', logo: brand(siSymfony, '#ececf1') },
      { name: 'Django', logo: brand(siDjango, '#44b78b') },
      { name: 'React', logo: brand(siReact) },
      { name: 'Angular', logo: brand(siAngular, '#dd0031') },
      { name: 'Astro', logo: brand(siAstro) },
      { name: 'Tailwind CSS', logo: brand(siTailwindcss) },
      { name: 'Unity', logo: brand(siUnity) },
    ],
  },
  {
    id: 'data',
    label: { en: 'Data & integration', es: 'Datos e integración', de: 'Daten & Integration', fr: 'Données et intégration' },
    items: [
      { name: 'PostgreSQL', logo: brand(siPostgresql, '#6b8fe8') },
      { name: 'MySQL', logo: brand(siMysql, '#5d9ad1') },
      { name: 'MongoDB', logo: brand(siMongodb) },
      { name: 'Firebase', logo: brand(siFirebase, '#ffa000') },
      { name: 'REST APIs', logo: glyph(Webhook) },
    ],
  },
  {
    id: 'tools',
    label: { en: 'Tools & methods', es: 'Herramientas y métodos', de: 'Tools & Methoden', fr: 'Outils et méthodes' },
    items: [
      { name: 'Git', logo: brand(siGit) },
      { name: 'Docker', logo: brand(siDocker, '#2496ed') },
      { name: 'Postman', logo: brand(siPostman) },
      { name: 'Scrum', logo: glyph(RefreshCw) },
      { name: 'Kanban', logo: glyph(SquareKanban) },
    ],
  },
  {
    id: 'datascience',
    label: { en: 'Data science & ML', es: 'Data science y ML', de: 'Data Science & ML', fr: 'Data science et ML' },
    items: [
      { name: 'Pandas', logo: brand(siPandas, '#e70488') },
      { name: 'NumPy', logo: brand(siNumpy, '#4dabcf') },
      { name: 'Matplotlib', logo: glyph(ChartSpline, '#5b9bd5') },
      { name: 'Seaborn', logo: glyph(ChartScatter, '#7fa2d9') },
    ],
  },
];

export interface SoftSkill {
  /** Icono de Lucide (SVG como texto) */
  icon: string;
  label: Localized;
}

export const softSkills: SoftSkill[] = [
  { icon: Users, label: { en: 'Teamwork', es: 'Trabajo en equipo', de: 'Teamfähigkeit', fr: 'Travail en équipe' } },
  { icon: MessagesSquare, label: { en: 'Communication', es: 'Comunicación', de: 'Kommunikation', fr: 'Communication' } },
  { icon: Shuffle, label: { en: 'Adaptability', es: 'Adaptabilidad', de: 'Anpassungsfähigkeit', fr: 'Adaptabilité' } },
  { icon: Clock, label: { en: 'Time management', es: 'Gestión del tiempo', de: 'Zeitmanagement', fr: 'Gestion du temps' } },
  { icon: Puzzle, label: { en: 'Problem solving', es: 'Resolución de problemas', de: 'Problemlösung', fr: 'Résolution de problèmes' } },
  { icon: Lightbulb, label: { en: 'Creativity', es: 'Creatividad', de: 'Kreativität', fr: 'Créativité' } },
  { icon: Brain, label: { en: 'Critical thinking', es: 'Pensamiento crítico', de: 'Kritisches Denken', fr: 'Esprit critique' } },
  { icon: Compass, label: { en: 'Leadership', es: 'Liderazgo', de: 'Führung', fr: 'Leadership' } },
];

export interface SpokenLanguage {
  name: Localized;
  level: Localized;
  /** Nivel de 1 a 5 para la barra visual */
  score: 1 | 2 | 3 | 4 | 5;
}

export const spokenLanguages: SpokenLanguage[] = [
  {
    name: { en: 'Spanish', es: 'Español', de: 'Spanisch', fr: 'Espagnol' },
    level: { en: 'Native', es: 'Nativo', de: 'Muttersprache', fr: 'Langue maternelle' },
    score: 5,
  },
  {
    name: { en: 'English', es: 'Inglés', de: 'Englisch', fr: 'Anglais' },
    level: { en: 'Upper intermediate', es: 'Intermedio alto', de: 'Obere Mittelstufe', fr: 'Intermédiaire avancé' },
    score: 4,
  },
  {
    name: { en: 'French', es: 'Francés', de: 'Französisch', fr: 'Français' },
    level: { en: 'Basic', es: 'Básico', de: 'Grundkenntnisse', fr: 'Notions de base' },
    score: 2,
  },
];
