import type { Localized } from '../i18n/utils';
import { Cat, Gamepad2, PawPrint, UtensilsCrossed } from 'lucide-static';

export interface Interest {
  /** Icono de Lucide (SVG como texto) */
  icon: string;
  title: Localized;
  note?: Localized;
}

export const interests: Interest[] = [
  {
    icon: Gamepad2,
    title: { en: 'Video games', es: 'Videojuegos', de: 'Videospiele', fr: 'Jeux vidéo' },
    note: { en: 'Avid gamer', es: 'Gran aficionado', de: 'Leidenschaftlicher Gamer', fr: 'Grand amateur' },
  },
  {
    icon: UtensilsCrossed,
    title: { en: 'Food', es: 'Gastronomía', de: 'Kulinarik', fr: 'Gastronomie' },
    note: {
      en: 'Always trying new restaurants',
      es: 'Siempre probando restaurantes nuevos',
      de: 'Immer auf der Suche nach neuen Restaurants',
      fr: 'Toujours à la découverte de nouveaux restaurants',
    },
  },
  {
    icon: PawPrint,
    title: { en: 'Animal rescue', es: 'Rescate animal', de: 'Tierschutz', fr: 'Protection animale' },
    note: {
      en: 'Volunteer finding homes for abandoned pets',
      es: 'Voluntario buscando hogar a mascotas abandonadas',
      de: 'Ehrenamtlich: ein Zuhause für ausgesetzte Tiere',
      fr: 'Bénévole pour reloger des animaux abandonnés',
    },
  },
  {
    icon: Cat,
    title: { en: 'Loki & Wanda', es: 'Loki y Wanda', de: 'Loki & Wanda', fr: 'Loki et Wanda' },
    note: {
      en: 'My two cats, named after Marvel characters',
      es: 'Mis dos gatos, con nombres de Marvel',
      de: 'Meine zwei Katzen, nach Marvel-Figuren benannt',
      fr: 'Mes deux chats, aux noms de personnages Marvel',
    },
  },
];
