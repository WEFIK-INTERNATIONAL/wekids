/* credits.html, built at release time from photos/CREDITS.md and
   sounds/CREDITS.md. Most of the photographs and many recordings are
   CC BY, CC BY-SA or GFDL, and those licences want the attribution where
   the work is used — so it ships with the app, one tap from the
   grown-ups panel, not only in the repository.

   The two files use a small, regular slice of Markdown: # and ##
   headings, paragraphs, a two-space line break, **bold**, *italic*,
   `code`, [text](url) and bare URLs. That slice is all this converts;
   anything else comes through as plain, escaped text. */
import { readFileSync } from 'node:fs';
import { join } from 'node:path';

const esc = (s) => s
  .replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

function inline(text) {
  return esc(text)
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\[([^\]]+)\]\((https?:\/\/[^)\s]+)\)/g, '<a href="$2">$1</a>')
    /* A bare address, not one already inside an href. Trailing
       punctuation belongs to the sentence, not the address. */
    .replace(/(^|[\s(])(https?:\/\/[^\s<]*[^\s<.,;:)])/g, '$1<a href="$2">$2</a>')
    .replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>')
    .replace(/\*([^*]+)\*/g, '<em>$1</em>');
}

/* `#` becomes <h2>: the page has its own <h1>. */
export function markdown(md) {
  const out = [];
  for (const block of md.replace(/\r/g, '').split(/\n{2,}/)) {
    const lines = block.split('\n').filter((l) => l.trim());
    const head = lines[0] && lines[0].match(/^(#{1,3})\s+(.*)$/);
    if (head) {
      const n = head[1].length + 1;
      out.push(`<h${n}>${inline(head[2].trim())}</h${n}>`);
      lines.shift();
    }
    if (!lines.length) continue;
    const body = lines.map((line, i) => {
      const last = i === lines.length - 1;
      return inline(line.trim()) + (last ? '' : / {2,}$/.test(line) ? '<br>\n' : ' ');
    }).join('');
    out.push(`<p>${body}</p>`);
  }
  return out.join('\n');
}

export function creditsPage(root, version) {
  const read = (p) => markdown(readFileSync(join(root, p), 'utf8'));
  return `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<meta name="description" content="Who took the photographs and made the recordings in WeKids, and the licences they are used under.">
<title>Photo and sound credits · WeKids</title>
<link rel="icon" href="icons/wekids.svg" type="image/svg+xml">
<link rel="stylesheet" href="doc.css">
</head>
<body>
<main class="doc">
<header class="doc-head"><a class="doc-brand" href="./"><img src="icons/wekids-96.png" alt="" width="40" height="40">WeKids</a></header>
<h1>Photo and sound credits</h1>
<p class="doc-lede">Every photograph and recording in WeKids was made by someone, and most of them
were shared under a licence that asks for their name to travel with the work. These are those names,
the original files and the licences. Photographs were cropped to a square and resized; recordings were
trimmed and levelled. Nothing else was changed.</p>
<section>
${read('photos/CREDITS.md')}
</section>
<section>
${read('sounds/CREDITS.md')}
</section>
<footer class="doc-foot">WeKids ${esc(version)} · A WEFIK product · <a href="privacy.html">Privacy</a></footer>
</main>
</body>
</html>
`;
}
