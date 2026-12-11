# Preview fonts (public/fonts)

The live previews draw text with @solidtv/renderer, which needs the theme's font (Roboto 400) as an MSDF atlas in WebGL and as a web font in its Canvas2D fallback.

- `Roboto-Regular.woff`: Roboto 400, Latin subset, from `@fontsource/roboto` (`files/roboto-latin-400-normal.woff`). License: `Roboto-LICENSE.txt`.
- `Roboto-Regular.json` / `.png`: its MSDF atlas, made from that file with [msdf-bmfont-xml](https://github.com/soimy/msdf-bmfont-xml):

  ```sh
  npx msdf-bmfont-xml -f json -o Roboto-Regular -i charset.txt -s 48 -r 4 -t msdf -m 512,512 --pot Roboto-Regular.woff
  ```

  `charset.txt` holds printable ASCII and `×–—…‘’“”•·©®°`. The font's metrics (hhea ascender 1900, descender -500, lineGap 0, unitsPerEm 2048, OS/2 capHeight 1456, xHeight 1082) are then added to the JSON as `lightningMetrics`, which the renderer reads.
