// A Lucide icon (lucide-static SVG markup) at a given size in pixels. The markup goes in with
// innerHTML, where no class can reach the <svg>, so the size is set on its own attributes.
export const icon = (svg: string, size = 16) =>
  svg.replace(/\swidth="24"/, ` width="${size}"`).replace(/\sheight="24"/, ` height="${size}"`);
