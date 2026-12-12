# Preview fonts (public/fonts)

The live previews draw text with @solidtv/renderer, which needs the theme's font (Roboto 400) as an MSDF atlas in WebGL and as a web font in its Canvas2D fallback.

- `Roboto-Regular.woff`: Roboto 400, its Latin, Latin Extended and Vietnamese subsets from `@fontsource/roboto` 5 (`files/roboto-{latin,latin-ext,vietnamese}-400-normal.woff`) merged into one font with fontTools (`fontTools.merge.Merger`), so the Keyboard previews can draw ă â đ ê ô ơ ư with every tone, ñ, ä ö ü ß and the symbol pages. License: `Roboto-LICENSE.txt`.
- `Roboto-Regular.json` / `.png`: its MSDF atlas, made from that font (saved as TTF) with [msdf-bmfont-xml](https://github.com/soimy/msdf-bmfont-xml):

  ```sh
  npx msdf-bmfont-xml -f json -o Roboto-Regular -i charset.txt -s 48 -r 4 -t msdf -m 1024,1024 --pot Roboto-Regular.ttf
  ```

  `charset.txt` holds printable ASCII, `×–—…‘’“”•·©®°`, every character a keyboard layout of `@tvui-kit/core` shows or types (with Shift too), and every Vietnamese vowel with each tone, in both cases. The font's metrics (hhea ascender 1900, descender -500, lineGap 0, unitsPerEm 2048, OS/2 capHeight 1456, xHeight 1082) are then added to the JSON as `lightningMetrics`, which the renderer reads. A text that uses a character outside the atlas draws nothing for it: add the character and rebuild.
