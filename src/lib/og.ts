export const ogColors = {
  ink: "#0a0b12",
  text: "#eeecf6",
  muted: "#9ea0b4",
  honey: "#f6b85b",
  rose: "#f0647e",
  violet: "#5b4bd6",
  ac: "#3dd68c",
  accent: "linear-gradient(120deg, #f6b85b 0%, #f0647e 100%)",
};

export type OgFont = { name: string; data: ArrayBuffer; weight: 500 | 800; style: "normal" };

const FACES: Array<{ tuple: string; weight: 500 | 800 }> = [
  { tuple: "100,500", weight: 500 },
  { tuple: "125,800", weight: 800 },
];

/**
 * Fetches TTF subsets of Archivo from Google Fonts for the generated social
 * images: a medium face for body text and an extra-bold expanded face for the
 * name. Returns an empty list if the network is unavailable so the images
 * still render with the built-in fallback font.
 */
export async function loadOgFonts(text: string): Promise<OgFont[]> {
  const fonts: OgFont[] = [];
  await Promise.all(
    FACES.map(async ({ tuple, weight }) => {
      const url = `https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@${tuple}&text=${encodeURIComponent(text)}`;
      try {
        const css = await (await fetch(url, { headers: { "User-Agent": "" } })).text();
        const match = css.match(/src: url\((.+?)\) format\('(?:truetype|opentype)'\)/);
        if (!match) return;
        const response = await fetch(match[1]);
        if (!response.ok) return;
        fonts.push({ name: "Archivo", data: await response.arrayBuffer(), weight, style: "normal" });
      } catch {
        // Fall back to the default font.
      }
    }),
  );
  return fonts;
}

export function ogFontFamily(fonts: OgFont[]) {
  return fonts.length > 0 ? "Archivo" : "sans-serif";
}
