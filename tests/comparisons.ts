import { mkdir, readFile } from 'node:fs/promises';
import type { Page } from '@playwright/test';

const homeReferences = [
  { frame: 36, section: 'hero', top: 0, height: 681 },
  { frame: 37, section: 'features', top: 0, height: 651 },
  { frame: 38, section: 'experience', top: 0, height: 662 },
  { frame: 39, section: 'quality', top: 0, height: 204 },
  { frame: 41, section: 'briquettes', top: 0, height: 686, restoredTop: 87 },
  { frame: 42, section: 'site-footer', top: 77, height: 477 },
];

const directory = 'review/comparisons';

async function renderComparison(
  page: Page,
  frame: number,
  restored: string,
  label: string,
  crop?: { top: number; height: number; restoredTop?: number },
) {
  const [original, screenshot] = await Promise.all([
    readFile(`references/WhatsApp Image 2026-12-08 at 10.07.${frame}.webp`),
    readFile(`review/screenshots/${restored}-1600.png`),
  ]);

  await page.setContent(`<!doctype html><meta charset="utf-8">
    <style>
      body { margin: 0; width: 1600px; display: grid; grid-template-columns: repeat(2, 800px); background: #e8e8e8; font: 16px system-ui; }
      figure { margin: 0; }
      figcaption { padding: 8px 12px; background: #222; color: white; }
      div { overflow: hidden; }
      img { display: block; width: 800px; height: auto; }
    </style>
    <figure>
      <figcaption>Reference 10.07.${frame}</figcaption>
      <div style="${crop ? `height:${crop.height / 2}px` : ''}">
        <img style="margin-top:-${(crop?.top ?? 0) / 2}px" src="data:image/webp;base64,${original.toString('base64')}">
      </div>
    </figure>
    <figure>
      <figcaption>${label}</figcaption>
      <div style="${crop?.restoredTop ? `height:${crop.height / 2}px` : ''}">
        <img style="margin-top:-${(crop?.restoredTop ?? 0) / 2}px" src="data:image/png;base64,${screenshot.toString('base64')}">
      </div>
    </figure>`);

  await page.evaluate(() => Promise.all([...document.images].map(image => image.decode())));
  await page.locator('body').screenshot({ path: `${directory}/${frame}-${restored}.png` });
}

export async function captureComparisons(page: Page) {
  await mkdir(directory, { recursive: true });
  for (const reference of homeReferences) {
    await renderComparison(page, reference.frame, reference.section, 'Restored homepage · 1600 px', reference);
  }

  for (const frame of [43, 44, 45, 46, 47, 48, 49]) {
    const route = frame <= 45 ? 'polityka-prywatnosci' : 'klauzula-informacyjna';
    await renderComparison(page, frame, route, 'Restored legal text · 1600 px');
  }
}

export async function captureReleaseComparison(page: Page, releaseOrigin: string, width: number) {
  const targets = [
    { name: 'header', route: '/', selector: '.site-header' },
    { name: 'footer', route: '/', selector: '.site-footer' },
    { name: 'oferta', route: '/oferta' },
    { name: 'klauzula-informacyjna', route: '/klauzula-informacyjna' },
    { name: 'polityka-prywatnosci', route: '/polityka-prywatnosci' },
  ];
  await page.setViewportSize({ width, height: width < 500 ? 844 : 900 });
  for (const [label, origin] of [['before', 'http://127.0.0.1:8789'], ['after', releaseOrigin]]) {
    let currentRoute = '';
    for (const { name, route, selector } of targets) {
      if (currentRoute !== route) {
        const response = await page.goto(origin + route);
        if (!response?.ok()) throw new Error(`Could not capture ${label} ${route}: ${response?.status()}`);
        await page.evaluate(async () => {
          await document.fonts.ready;
          await Promise.all([...document.images].map(image => {
            image.loading = 'eager';
            return image.decode();
          }));
        });
        currentRoute = route;
      }
      const path = `${directory}/v1.0.1/${width}/${name}-${label}.png` as const;
      if (selector) await page.locator(selector).screenshot({ path });
      else await page.screenshot({ path, fullPage: true });
    }
  }
}
