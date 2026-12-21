// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // URL pública: se usa para generar URLs absolutas (canonical, hreflang, Open Graph)
  site: 'https://ericm-dev-portfolio.netlify.app',
  // Astro 7 aplica por defecto las reglas de espacios de JSX ('jsx'), que
  // eliminan los saltos de línea entre elementos (p. ej. "on <span>AI</span> and"
  // se pegaba como "onAIand"). `true` mantiene el comportamiento de Astro 5.
  compressHTML: true,
  // Precarga de páginas: solo en los enlaces con data-astro-prefetch (selector de idioma).
  // Con "viewport" se descargan al hacerse visibles, es decir, al abrir el selector.
  prefetch: { prefetchAll: false },
  vite: {
    // Tailwind CSS v4 se integra como plugin de Vite
    plugins: [tailwindcss()],
  },
});
