import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import Credit from './Credit';

describe('credit', () => {
  it('names Avishay Bar, links to the site and the repository, and reserves all rights', () => {
    const html = renderToStaticMarkup(createElement(Credit));
    expect(html).toContain('אבישי בר');
    expect(html).toContain('Avishay Bar');
    expect(html).toContain('href="https://avishay.co.il"');
    expect(html).toContain('href="https://github.com/avishayil/compound-13-tables"');
    expect(html).toContain('כל הזכויות שמורות');
  });
});
