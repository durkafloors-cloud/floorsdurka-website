import { mkdir } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

import { captureComparisons, captureReleaseComparison } from './comparisons';
import { legalPages, missingPage, pages, productionOrigin } from './routes';
const sections = ['hero', 'features', 'gallery', 'experience', 'quality', 'site-footer'];

for (const width of [1600, 1440, 768, 390, 375]) {
  test(`all routes and navigation at ${width}px`, async ({ page, baseURL }) => {
    await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });

    const failures: string[] = [];
    const externalRequests: string[] = [];
    page.on('pageerror', error => failures.push(error.message));
    page.on('console', message => {
      if (message.type() === 'error') failures.push(message.text());
    });
    page.on('requestfailed', request => {
      // Leaving a page can cancel lazy image loads. The home capture decodes
      // every image below and will fail if any image cannot be loaded.
      if (request.resourceType() === 'image' && request.failure()?.errorText === 'net::ERR_ABORTED') return;
      failures.push(`${request.failure()?.errorText} ${request.url()}`);
    });
    page.on('response', response => {
      if (response.status() >= 400) failures.push(`${response.status()} ${response.url()}`);
      if (response.headers()['set-cookie']) failures.push(`Unexpected cookie: ${response.url()}`);
    });
    page.on('request', request => {
      if (!request.url().startsWith(`${baseURL}/`)) externalRequests.push(request.url());
    });

    const titles = new Set<string>();
    for (const route of pages) {
      expect((await page.goto(route))?.status()).toBe(200);
      await expect(page.locator('html')).toHaveAttribute('lang', 'pl');
      await expect(page.getByRole('heading', { level: 1 })).toHaveCount(1);
      const overflow = await page.evaluate(() => document.documentElement.scrollWidth - innerWidth);
      expect(overflow, route).toBeLessThanOrEqual(0);
      titles.add(await page.title());
      for (const selector of ['header .brand img', 'footer .footer-logo']) {
        const logo = page.locator(selector);
        await expect(logo).toHaveAttribute('src', /logo\.[^/]+\.webp$/);
        expect(await logo.evaluate(async (image: HTMLImageElement) => {
          image.loading = 'eager';
          await image.decode();
          return [image.naturalWidth, image.naturalHeight];
        })).toEqual([748, 248]);
      }
      if (legalPages.includes(route)) {
        await expect(page.locator('meta[name=robots]')).toHaveAttribute('content', /noindex/);
      } else {
        await expect(page.locator('link[rel=canonical]')).toHaveAttribute('href', productionOrigin + route);
        await expect(page.locator('header nav [aria-current=page]')).toHaveAttribute('href', route);
      }
    }
    expect(titles.size).toBe(pages.length);

    await page.goto('/');
    await page.keyboard.press('Tab');
    await expect(page.getByRole('link', { name: 'Przejdź do treści' })).toBeFocused();
    for (const link of ['Floors Zbigniew Durka – strona główna', 'Start', 'Oferta']) {
      await page.keyboard.press('Tab');
      await expect(page.locator('header').getByRole('link', { name: link, exact: true })).toBeFocused();
    }
    await page.keyboard.press('Enter');
    await expect(page).toHaveURL('/oferta');
    await page.locator('header').getByRole('link', { name: 'Kontakt' }).click();
    await expect(page).toHaveURL('/kontakt');
    await expect(page.locator('main a[href="tel:+48511595900"]').first()).toBeVisible();
    await expect(page.locator('main a[href="mailto:durkafloors@gmail.com"]').first()).toBeVisible();
    await page.locator('footer').getByRole('link', { name: 'Polityka Prywatności' }).click();
    await expect(page).toHaveURL('/polityka-prywatnosci');
    await page.locator('footer').getByRole('link', { name: 'Klauzula Informacyjna' }).click();
    await expect(page).toHaveURL('/klauzula-informacyjna');

    await page.goto('/');
    await page.locator('.hero').getByRole('link', { name: 'Zobacz ofertę' }).click();
    await expect(page).toHaveURL('/oferta');
    await page.goto('/');
    await expect(page.locator('.hero a[href="tel:+48511595900"]')).toBeVisible();
    await page.locator('header').getByRole('link', { name: 'Realizacje' }).click();
    await expect(page).toHaveURL('/#realizacje');
    await expect(page.locator('#realizacje figure')).toHaveCount(4);
    await expect(page.locator('main:has(> .quality:last-child) + footer')).toBeVisible();
    await expect(page.locator('.quality a[href="mailto:durkafloors@gmail.com"]')).toBeVisible();
    await page.evaluate(async () => {
      await document.fonts.ready;
      await Promise.all([...document.images].map(image => {
        image.loading = 'eager';
        return image.decode();
      }));
    });

    const directory = 'review/screenshots';
    await mkdir(directory, { recursive: true });
    await page.screenshot({ path: `${directory}/home-${width}.png`, fullPage: true });
    if (width === 1600) {
      for (const section of sections) {
        await page.locator(`.${section}`).screenshot({ path: `${directory}/${section}-1600.png` });
      }
      for (const route of pages.slice(1)) {
        await page.goto(route);
        await page.evaluate(() => document.fonts.ready);
        await page.screenshot({ path: `${directory}/${route.slice(1)}-1600.png`, fullPage: true });
      }
    }

    expect(failures).toEqual([]);
    expect(externalRequests).toEqual([]);
    expect(await page.context().cookies()).toEqual([]);
    if (process.env.REVIEW_BASELINE === '1') {
      const reviewPage = await page.context().newPage();
      try {
        await captureReleaseComparison(reviewPage, baseURL!, width);
      } finally {
        await reviewPage.close();
      }
    }
    if (width === 1600 && process.env.REVIEW_BASELINE === '1') {
      const comparisonPage = await page.context().newPage();
      try {
        await captureComparisons(comparisonPage);
      } finally {
        await comparisonPage.close();
      }
    }
  });
}

test('the homepage and offer exclude fuel products', async ({ page }) => {
  const fuelProducts = /brykiet|piny\s+kay|\bruf\b|\bnest(?:r)?o\b|pellet|podpałk/i;

  for (const route of ['/', '/oferta']) {
    await page.goto(route);
    await expect(page.locator('body')).not.toContainText(fuelProducts);
    await expect(page.locator('meta[name=description]')).not.toHaveAttribute('content', fuelProducts);
    await expect(page.locator('.briquettes, #brykiety, a[href$="#brykiety"], img[src*="briquettes"]')).toHaveCount(0);
  }
});

test('Wrangler legacy redirect, 404 and legal headers', async ({ request }) => {
  const redirect = await request.get('/index.php', { maxRedirects: 0 });
  expect(redirect.status()).toBe(301);
  expect(redirect.headers().location).toBe('/');
  expect((await request.get('/index.php')).status()).toBe(200);

  const missing = await request.get(missingPage);
  expect(missing.status()).toBe(404);
  expect(await missing.text()).toContain('Nie znaleziono strony');

  for (const route of legalPages) {
    const legal = await request.get(route);
    expect(legal.headers()['x-robots-tag']).toBe('noindex, nofollow');
  }
});

test('wooden flooring publishes the supplied product ranges and keeps the existing offer anchors', async ({ page }) => {
  await page.goto('/oferta');
  const offer = page.locator('#podlogi');
  await expect(offer.getByRole('heading', { level: 3 })).toHaveText([
    /^Deski /, /^Jodełki /, /^Parkiety /, /^Mozaiki /, /^Listwy przypodłogowe /, /^Chemia do /,
  ]);
  await expect(offer.getByRole('listitem')).toHaveCount(18);
  for (const specification of [
    '100/120/140/160/200/220/250/300 -400',
    '400/500/600/700/900/1000/1100',
    'parkiety warstwowe, gr. 10/11/13/14/15/20',
    'mozaiki przemysłowe, gr. 10/14/15/15/22',
    'gr. 12/16 mm, wysokość 50/60/70/80/100/120/150',
  ]) {
    await expect(offer).toContainText(specification);
  }
  await expect(offer.getByRole('listitem').filter({ hasText: /^preparaty do pielęgnacji$/ })).toBeVisible();
  await expect(offer.getByRole('link', { name: 'durkafloors@gmail.com' })).toHaveAttribute('href', 'mailto:durkafloors@gmail.com');
  for (const anchor of ['promocje', 'porady']) {
    await expect(page.locator(`#${anchor}`)).toBeVisible();
  }
});
