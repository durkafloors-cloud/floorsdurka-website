import { expect, test } from '@playwright/test';
import { missingPage, pages } from './routes';

test('internal links, fragment targets and referenced image candidates resolve', async ({ page, request }) => {
  const links = new Map<string, Set<string>>();
  const images = new Set<string>();

  for (const route of [...pages, missingPage]) {
    await page.goto(route);
    const references = await page.evaluate(async () => {
      await Promise.all([...document.images].map(image => {
        image.loading = 'eager';
        return image.decode();
      }));

      const urls = [...document.querySelectorAll<HTMLAnchorElement | HTMLAreaElement>('a[href], area[href]')]
        .map(link => link.href)
        .filter(href => new URL(href).origin === location.origin);
      const imageUrls = [...document.querySelectorAll<HTMLImageElement | HTMLSourceElement>('img, picture source')]
        .flatMap(element => [
          element.getAttribute('src'),
          ...element.srcset.split(',').map(candidate => candidate.trim().split(/\s+/)[0]),
        ]);
      const icons = [...document.querySelectorAll<HTMLLinkElement>('link[rel~="icon"][href]')]
        .map(icon => icon.href);
      return {
        urls,
        images: [...imageUrls, ...icons]
          .filter((url): url is string => Boolean(url))
          .map(url => new URL(url, document.baseURI).href),
      };
    });

    for (const href of references.urls) {
      const url = new URL(href);
      const fragment = decodeURIComponent(url.hash.slice(1));
      url.hash = '';
      const fragments = links.get(url.href) ?? new Set<string>();
      if (fragment) fragments.add(fragment);
      links.set(url.href, fragments);
    }
    references.images.forEach(url => images.add(url));
  }

  for (const [url, fragments] of links) {
    const response = await page.goto(url);
    const path = new URL(url).pathname;
    expect.soft(response?.status(), url).toBe(path === missingPage ? 404 : 200);
    for (const fragment of fragments) {
      expect.soft(await page.evaluate(id => Boolean(document.getElementById(id)), fragment), `${url}#${fragment}`).toBe(true);
    }
  }

  for (const url of images) {
    const response = await request.get(url);
    expect.soft(response.status(), url).toBe(200);
    expect.soft(response.headers()['content-type'], url).toMatch(/^image\//);
    const decoded = await page.evaluate(async src => {
      const image = new Image();
      image.src = src;
      return image.decode().then(() => true, () => false);
    }, url);
    expect.soft(decoded, url).toBe(true);
  }
});
