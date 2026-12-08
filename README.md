# Floors Durka

Rekonstrukcja polskiej strony Floors Zbigniew Durka na podstawie zachowanych zrzutów i plików. Strona jest statyczna i korzysta z Astro oraz Cloudflare Workers Static Assets.

## Uruchomienie lokalne

Wymagany jest Node.js 24 LTS (lub zgodna wersja z `package.json`) i npm.

```sh
npm ci
npm run dev
npm run check
npm run build
npm run preview
```

Astro działa lokalnie pod adresem `http://127.0.0.1:4321`. Wrangler udostępnia gotowy katalog `dist/` pod adresem `http://127.0.0.1:8787`. W trybie lokalnym można sprawdzić przekierowanie `/index.php` i stronę błędu 404.

```sh
npx playwright install chromium
npm test
```

Test sam uruchamia lokalny podgląd Wrangler. Aby skorzystać z zainstalowanego Google Chrome, uruchom `PLAYWRIGHT_CHROME=1 npm test`. Zrzuty są zapisywane w `review/screenshots/`.

## Edycja

- [Treści](src/content.ts) zawierają dane firmy, menu i opisy oferty.
- [Komponenty](src/components/) odtwarzają sekcje strony głównej. [Układy](src/layouts/) obsługują wspólną nawigację, stopkę i metadane. [Arkusz stylów](src/styles/site.css) zawiera paletę, typografię i reguły układu responsywnego.
- [Podstrony](src/pages/) definiują ofertę, kontakt, odtworzone dokumenty prawne do zatwierdzenia oraz stronę 404. [Transkrypcje](docs/legacy/) są źródłem treści dokumentów prawnych.
- [Raport](docs/RESTORATION.md) zawiera pochodzenie zdjęć, decyzje dotyczące rekonstrukcji i wyniki testów.

## Cloudflare Workers Builds

Wygląd strony został zaakceptowany po lokalnym przeglądzie. Wydanie v1.0.0 wymaga zatwierdzonych tekstów prawnych, akceptacji treści biznesowych, weryfikacji konfiguracji i wyraźnej zgody na publikację. [Konfiguracja Wrangler](wrangler.jsonc) wskazuje Worker `floorsdurka-website`. Przed wydaniem potwierdź w panelu Cloudflare, że to właściwy Worker produkcyjny, oraz sprawdź jego powiązania, domeny i trasy.

W Workers Builds użyj katalogu głównego repozytorium i gałęzi produkcyjnej `main`, potwierdzonej przez właściciela. Wersję Node.js 24 wskazuje [plik .nvmrc](.nvmrc). Polecenie kompilacji to `npm run build`, polecenie wdrożenia to `npx wrangler deploy`, a polecenie natywnego podglądu to `npx wrangler preview`. Zasoby produkcji i podglądu pochodzą z `dist/`. Pusty blok `previews` włącza obsługę natywnego podglądu bez dodatkowych powiązań w repozytorium. Lokalny `npm run preview` uruchamia serwer testowy. [Ustawienia gałęzi i podglądów Cloudflare](https://developers.cloudflare.com/workers/ci-cd/builds/build-branches/)

Domyślna kompilacja ma zakaz indeksowania i pustą mapę strony. Po zatwierdzeniu publikacji ustaw `PUBLIC_SITE_RELEASE=true` tylko dla produkcji. Zatwierdzenie podstron prawnych obejmuje aktualizację ich treści, znaczników indeksowania i mapy strony zgodnie z decyzją właściciela.

Scalenie zmian do `main` może uruchomić wdrożenie przez Workers Builds. Zaczekaj na wyraźną zgodę na wydanie i wykonaj kroki z [listy kontrolnej wydania v1.0.0](docs/RELEASE-CHECKLIST.md).

## Przegląd zmian

Workflow **Restoration CI** sprawdza pull requesty i zmiany w `main` bez wdrażania. W sekcji **Artifacts** uruchomienia pobierz `restoration-review` z raportem Playwright, wynikami axe, zrzutami desktopowymi i mobilnymi oraz porównaniami. Lokalnie porównania zapisują się w `review/comparisons/`. [Lista kontrolna wydania](docs/RELEASE-CHECKLIST.md) opisuje wymagane zatwierdzenia, weryfikację wdrożenia i powrót do poprzedniej wersji Workera.
