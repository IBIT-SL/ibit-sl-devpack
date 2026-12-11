# Gallery

Source: `assets/css/gallery.css`.

- Three columns, two under 960px, two on phones with a 10px gap. Never one long column.
- Frame is always 4:3, `object-fit: cover`, 14px radius, 1px hairline ring (`0 0 0 1px` brand at 8%). The caption sits below the frame, not over it.
- Hover: frame takes `--shadow-float`, image scales 1.04 over 900ms.
- Phones hide the small caption line, keep the title.
- Tile is a `<button>` that opens a lightbox/dialog; focus ring offset 4px.
- Placeholders show only an icon, never fake captions.
