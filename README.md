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
- [Podstrony](src/pages/) definiują ofertę, kontakt, projekty informacji prawnych oraz stronę 404. [Transkrypcje](docs/legacy/) dokumentują tekst z oryginalnych zrzutów.
- [Raport](docs/RESTORATION.md) zawiera pochodzenie zdjęć, decyzje dotyczące rekonstrukcji i wyniki testów.

## Cloudflare Workers Builds

Publikacja wymaga zgody właściciela na treść, zdjęcia oraz konfigurację i akceptacji tekstów prawnych. Przed włączeniem integracji GitHub potwierdź dokładną nazwę istniejącego Workera, ustaw ją jako `name` w [wrangler.jsonc](wrangler.jsonc) i zachowaj istniejące powiązania i trasy z konfiguracji produkcyjnej.

W ustawieniach istniejącego Workera wybierz właściwe repozytorium i zweryfikuj ustawioną gałąź produkcyjną. Katalog główny to katalog repozytorium. Ustaw polecenie kompilacji na `npm run build` i polecenie wdrożenia na `npx wrangler deploy`. Konfiguracja wskazuje `dist/` jako katalog zasobów. Przed wypchnięciem gałęzi do przeglądu sprawdź, czy gałąź jest poza produkcją. Polecenia powyżej do uruchomienia lokalnego nie wykonują wdrożenia.

Domyślna kompilacja ma zakaz indeksowania i pustą mapę strony. Po zatwierdzeniu publikacji ustaw `PUBLIC_SITE_RELEASE=true` tylko dla produkcji. Zatwierdzenie podstron prawnych obejmuje aktualizację ich treści, znaczników indeksowania i mapy strony zgodnie z decyzją właściciela.

## Przegląd zmian

Workflow **Restoration CI** sprawdza pull requesty i zmiany w `main` bez wdrażania. W sekcji **Artifacts** uruchomienia pobierz `restoration-review` z raportem Playwright, wynikami axe, zrzutami desktopowymi i mobilnymi oraz porównaniami. Lokalnie porównania zapisują się w `review/comparisons/`. [Lista kontrolna wydania](docs/RELEASE-CHECKLIST.md) opisuje wymagane zatwierdzenia, weryfikację wdrożenia i powrót do poprzedniej wersji Workera.
