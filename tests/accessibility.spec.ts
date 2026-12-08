import AxeBuilder from '@axe-core/playwright';
import { expect, test } from '@playwright/test';
import { missingPage, pages } from './routes';

for (const width of [1440, 390]) {
  test(`WCAG 2.2 AA automated checks at ${width}px`, async ({ page }, testInfo) => {
    await page.setViewportSize({ width, height: 900 });

    const audits = [];
    for (const route of [...pages, missingPage]) {
      await page.goto(route);
      await page.evaluate(() => document.fonts.ready);
      const results = await new AxeBuilder({ page })
        .withTags(['wcag2a', 'wcag2aa', 'wcag21a', 'wcag21aa', 'wcag22aa'])
        .analyze();
      audits.push({ route, ...results });
      expect.soft(results.violations.map(({ id, nodes }) => ({
        rule: id,
        targets: nodes.map(node => node.target),
      })), route).toEqual([]);
    }

    await testInfo.attach(`axe-${width}.json`, {
      body: JSON.stringify(audits, null, 2),
      contentType: 'application/json',
    });
  });
}
