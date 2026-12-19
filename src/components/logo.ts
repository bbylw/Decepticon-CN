/**
 * The site's logo, drawn once for every place it appears: the header and the
 * docs layout (Logo.astro) and the social cards (src/pages/og/_card.ts).
 *
 * Decepticon mask mark: a hexagon silhouette with two slanted eye cut-outs
 * (drawn with fill-rule="evenodd", so the eyes are holes in the solid shape).
 */
export const logo = {
  /** The drawing's box; callers size it by height and keep the ratio. */
  width: 40,
  height: 40,
  paths: [
    "M20 2.5 35 11.2V24.8L20 37.5 5 24.8V11.2Z",
    "M12.4 18 19.2 15 18.4 21.4Z",
    "M27.6 18 20.8 15 21.6 21.4Z",
  ],
};
