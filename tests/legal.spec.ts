import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';
import { legalPages } from './routes';

const normalize = (text: string) => text.replace(/\s+/gu, ' ').trim();

for (const route of legalPages) {
  test(`${route} renders the complete supplied document`, async ({ page }) => {
    const source = await readFile(`docs/legal${route}.md`, 'utf8');
    const [heading, ...lines] = source.trimEnd().split(/\r?\n/);
    const originalText = lines.map(line => line
      .replace(/^(?:##|-|\d+\.) /, '')
      .replace(/\\$/, '')
      .replace(/\[([^\]]+)\]\([^)]+\)/g, '$1')
      .replaceAll('**', ''),
    ).join('\n');

    expect((await page.goto(route))?.status()).toBe(200);
    await expect(page.getByRole('heading', { level: 1 })).toHaveText(heading.slice(2));
    await expect(page.locator('main')).not.toContainText('Oryginalny dokument do weryfikacji prawnej.');
    const document = page.locator('.legal-text');
    expect(normalize(await document.innerText())).toBe(normalize(originalText));
    await expect(document.locator('br')).toHaveCount(lines.filter(line => line.endsWith('\\')).length);
    await expect(document.locator('form, button, iframe, script')).toHaveCount(0);

    if (route === '/polityka-prywatnosci') {
      await expect(document.locator('a[href^="http"]')).toHaveCount(1);
      await expect(document.getByRole('link', { name: 'Informacje dotyczące polityki prywatności Google znajdziesz tutaj.' }))
        .toHaveAttribute('href', 'https://policies.google.com/privacy?hl=pl');
      await expect(document.locator('h2')).toHaveText(['Obowiązywanie Regulaminu', 'Kontakty']);
      await expect(document.locator('ul > li')).toHaveCount(6);
    } else {
      await expect(document.locator('ol > li')).toHaveCount(11);
      expect(await document.locator('ol').evaluate(list => (list as HTMLOListElement).start)).toBe(1);
    }
  });
}
