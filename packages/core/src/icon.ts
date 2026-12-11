/**
 * A vector icon: the SVG elements inside a square `viewBox` (default 24, a 24x24 grid), drawn as
 * strokes. The icons in `@tvui-kit/core/icons` take this form; an app's own icons can too.
 */
export interface IconData {
  /** SVG markup inside the `<svg>` element: `<path d="…"/>`, `<circle …/>`… */
  body: string;
  /** The side of the square the body is drawn in. Default 24. */
  viewBox?: number;
}

export interface IconSvgOptions {
  /** Stroke (and fill) color, any SVG color. Default `"#fff"`: white, which a renderer's tint colors. */
  color?: string;
  /** Fills the shapes as well: a solid star or heart. Default `false`. */
  fill?: boolean;
  /** Stroke width, in `viewBox` units. Default 2. */
  strokeWidth?: number;
}

/** `icon` as a complete SVG document. */
export function iconSvg(icon: IconData, options: IconSvgOptions = {}): string {
  const size = icon.viewBox ?? 24;
  const color = options.color ?? "#fff";
  return (
    `<svg xmlns="http://www.w3.org/2000/svg" width="${size}" height="${size}" viewBox="0 0 ${size} ${size}" ` +
    `fill="${options.fill ? color : "none"}" stroke="${color}" stroke-width="${options.strokeWidth ?? 2}" ` +
    `stroke-linecap="round" stroke-linejoin="round">${icon.body}</svg>`
  );
}

/** An SVG document as a `data:` URL, the form an image source takes. */
export function svgDataUrl(svg: string): string {
  return `data:image/svg+xml,${encodeURIComponent(svg)}`;
}
