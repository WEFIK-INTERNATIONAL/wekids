import { describe, it, expect } from 'vitest';
import { fileURLToPath } from 'node:url';
import { markdown, creditsPage } from '../../scripts/credits.mjs';

describe('credits markdown', () => {
  it('renders the slice the CREDITS.md files use', () => {
    const html = markdown([
      '# Photo credits',
      '',
      '**Apple** — `apple.jpg`  ',
      'From *Pink_lady.jpg* by fir0002  ',
      'Source: https://commons.wikimedia.org/wiki/File:Pink_lady.jpg',
      '',
      '## Bangla letters',
      'Made with [Piper](https://github.com/rhasspy/piper).',
    ].join('\n'));
    expect(html).toContain('<h2>Photo credits</h2>');
    expect(html).toContain('<strong>Apple</strong> — <code>apple.jpg</code><br>');
    expect(html).toContain('<em>Pink_lady.jpg</em>');
    expect(html).toContain('<a href="https://commons.wikimedia.org/wiki/File:Pink_lady.jpg">');
    expect(html).toContain('<h3>Bangla letters</h3>\n<p>Made with <a href="https://github.com/rhasspy/piper">Piper</a>.</p>');
  });

  it('escapes anything that looks like markup', () => {
    const html = markdown('By <script>alert(1)</script> & "friends"');
    expect(html).toBe('<p>By &lt;script&gt;alert(1)&lt;/script&gt; &amp; &quot;friends&quot;</p>');
  });

  it('builds the page from both credit files', () => {
    const root = fileURLToPath(new URL('../../../', import.meta.url));
    const page = creditsPage(root, '9.9.9');
    expect(page).toContain('<h2>Photo credits</h2>');
    expect(page).toContain('<h2>Sound credits</h2>');
    expect(page).toContain('WeKids 9.9.9');
    expect(page).not.toMatch(/<script/i);
  });
});
