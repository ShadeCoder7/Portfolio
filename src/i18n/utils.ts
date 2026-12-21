import { defaultLang, languages, ui, type Lang } from './ui';

/** Un valor traducido a todos los idiomas, p. ej. { en: 'Hello', es: 'Hola', ... } */
export type Localized<T = string> = Record<Lang, T>;

export const langs = Object.keys(languages) as Lang[];

/** Textos de la interfaz para un idioma. */
export function useTranslations(lang: Lang) {
  return ui[lang];
}

/** URL de la portada en un idioma: '/' para el idioma por defecto, '/es/' para el resto. */
export function localizePath(lang: Lang): string {
  return lang === defaultLang ? '/' : `/${lang}/`;
}

/**
 * Formatea un mes 'AAAA-MM' según el idioma usando la API estándar Intl:
 * '2025-03' -> 'Mar 2025' (en), 'mar 2025' (es), 'März 2025' (de), 'mars 2025' (fr).
 */
export function formatMonth(yearMonth: string, lang: Lang): string {
  const [year, month] = yearMonth.split('-').map(Number);
  // Día 15 a mediodía UTC: evita que la zona horaria cambie el mes
  const date = new Date(Date.UTC(year, month - 1, 15, 12));
  const text = new Intl.DateTimeFormat(lang, { month: 'short', year: 'numeric', timeZone: 'UTC' }).format(date);
  return text.charAt(0).toUpperCase() + text.slice(1);
}

const escapeHtml = (s: string) => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');

/**
 * Convierte **texto** en <span class="text-fg">texto</span> para resaltarlo.
 * Escapa primero el HTML, así es seguro usar el resultado con set:html.
 */
export function rich(text: string): string {
  return escapeHtml(text).replace(/\*\*(.+?)\*\*/g, '<span class="text-fg">$1</span>');
}

/** Periodo 'inicio – fin'. Sin fin: 'Mar 2025 – Present' / 'mar 2025 – Actualidad'... */
export function formatPeriod(start: string, end: string | undefined, lang: Lang): string {
  const to = end ? formatMonth(end, lang) : ui[lang].dates.present;
  return `${formatMonth(start, lang)} – ${to}`;
}

/** Número con el separador decimal del idioma: 9.47 (en) / 9,47 (es, de, fr). */
export function formatNumber(value: number, lang: Lang): string {
  return new Intl.NumberFormat(lang, { maximumFractionDigits: 2 }).format(value);
}
