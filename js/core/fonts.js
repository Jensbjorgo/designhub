// Fontene som ligger i assets/fonts. Brukes til fontvalg i editoren og
// til å bake fontene inn i eksporterte HTML-filer.

export const FONTS = {
  'Schibsted Grotesk': { fallback: 'system-ui, sans-serif', files: [{ file: 'schibsted-grotesk.woff2', weight: '400 900' }] },
  'Sora': { fallback: 'system-ui, sans-serif', files: [{ file: 'sora.woff2', weight: '300 800' }] },
  'Archivo': { fallback: 'system-ui, sans-serif', files: [{ file: 'archivo.woff2', weight: '400 900', stretch: '62% 125%' }] },
  'Instrument Serif': {
    fallback: 'Georgia, serif',
    files: [
      { file: 'instrument-serif.woff2', weight: '400' },
      { file: 'instrument-serif-italic.woff2', weight: '400', style: 'italic' },
    ],
  },
  'Familjen Grotesk': { fallback: 'system-ui, sans-serif', files: [{ file: 'familjen-grotesk.woff2', weight: '400 700' }] },
  'Unbounded': { fallback: 'system-ui, sans-serif', files: [{ file: 'unbounded.woff2', weight: '300 900' }] },
  'JetBrains Mono': { fallback: 'ui-monospace, monospace', files: [{ file: 'jetbrains-mono.woff2', weight: '400 800' }] },
  'Fraunces': { fallback: 'Georgia, serif', files: [{ file: 'fraunces.woff2', weight: '300 900' }] },
  'Bricolage Grotesque': { fallback: 'system-ui, sans-serif', files: [{ file: 'bricolage-grotesque.woff2', weight: '300 800' }] },
  'Syne': { fallback: 'system-ui, sans-serif', files: [{ file: 'syne.woff2', weight: '400 800' }] },
  'Pixelify Sans': { fallback: 'ui-monospace, monospace', files: [{ file: 'pixelify-sans.woff2', weight: '400 700' }] },
  'Hanken Grotesk': { fallback: 'system-ui, sans-serif', files: [{ file: 'hanken-grotesk.woff2', weight: '300 800' }] },
};

export const FONT_NAMES = Object.keys(FONTS);

export function fontStack(name) {
  const f = FONTS[name] || FONTS['Hanken Grotesk'];
  return `'${name}', ${f.fallback}`;
}
