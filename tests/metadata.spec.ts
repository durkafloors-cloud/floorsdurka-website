import { expect, test } from '@playwright/test';
import { legalPages, missingPage, pages, productionOrigin, publicPages } from './routes';

const releaseFixture = 'http://127.0.0.1:8788';

test('preview blocks indexing of every page and publishes an empty sitemap', async ({ page, request }) => {
  for (const route of [...pages, missingPage]) {
    expect((await page.goto(route))?.status()).toBe(route === missingPage ? 404 : 200);
    await expect(page.locator('meta[name=robots]'), route).toHaveAttribute('content', 'noindex, nofollow');
  }

  expect(await (await request.get('/robots.txt')).text()).toBe('User-agent: *\nDisallow: /\n');
  expect((await page.goto('/sitemap.xml'))?.ok()).toBe(true);
  await expect(page.locator('urlset')).toHaveCount(1);
  await expect(page.locator('loc')).toHaveCount(0);
});

test('release exposes only public pages to indexing', async ({ page, request }) => {
  for (const route of publicPages) {
    const response = await page.goto(releaseFixture + route);
    expect(response?.status()).toBe(200);
    expect(response?.headers()['x-robots-tag']).toBeUndefined();
    await expect(page.locator('meta[name=robots]')).toHaveCount(0);
    await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', productionOrigin + route);
  }

  for (const route of legalPages) {
    const response = await page.goto(releaseFixture + route);
    expect(response?.status()).toBe(200);
    expect(response?.headers()['x-robots-tag']).toBe('noindex, nofollow');
    await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
    await expect(page.getByText('Oryginalny dokument do weryfikacji prawnej.')).toBeVisible();
  }

  expect((await page.goto(releaseFixture + missingPage))?.status()).toBe(404);
  await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', 'noindex, nofollow');
  const robots = await request.get(releaseFixture + '/robots.txt');
  expect(await robots.text()).toBe(`User-agent: *\nAllow: /\nSitemap: ${productionOrigin}/sitemap.xml\n`);
  expect((await page.goto(releaseFixture + '/sitemap.xml'))?.ok()).toBe(true);
  await expect(page.locator('urlset loc')).toHaveText(publicPages.map(route => productionOrigin + route));
});
