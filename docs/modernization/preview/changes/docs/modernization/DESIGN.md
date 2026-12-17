# Modernizacja wizytówki Floors Durka

Projekt zmienia warstwę wizualną i przepływ kontaktu, pozostawiając statyczną architekturę Astro / Cloudflare i dotychczasowe adresy URL. Główny cel: ułatwienie rozmowy z właścicielem i wyceny podłogi.

## Założenia
- Jasne tło, ciepłe odcienie drewna, ciemna zieleń nawiązująca do istniejącego logo. Szeryfowe nagłówki i bezszeryfowy tekst.
- Bezpośrednie odnośniki telefoniczne i mailowe, bez formularza, analityki czy dodatkowych usług zewnętrznych.
- Zdjęcia wybrane z kolekcji właściciela i kolekcji klientów; żadnych zdjęć stockowych ani wygenerowanych. Bez zdjęć przedstawiających rozpoznawalne osoby.
- Zachowane dane kontaktowe, kompletna specyfikacja podłóg drewnianych oraz treści prawne. Nie podano niesprawdzonych stażu, cen, rekomendacji i gwarancji.
- Aktualne zdjęcia i opisy należy zatwierdzić przed publikacją, w tym uprawnienia do publicznego wykorzystania zdjęć klientów.

## Pochodzenie zdjęć
Pliki WebP w `src/assets/modern/` to zoptymalizowane kopie (maks. 1600 px, bez metadanych EXIF) źródeł z `docs/modernization/photos/`. Astro generuje dodatkowe warianty responsywne.

| Plik | Kolekcja | Oryginał |
| --- | --- | --- |
| hero.webp | owner | WhatsApp Image 2026-12-09 at 10.09.24 (11).jpeg |
| boards.webp | owner | WhatsApp Image 2026-12-09 at 10.09.24 (1).jpeg |
| herringbone.webp | owner | WhatsApp Image 2026-12-09 at 10.09.24 (12).jpeg |
| parquet.webp | clients | WhatsApp Image 2026-12-09 at 10.11.15 (4).jpeg |
| client-interior.webp | clients | WhatsApp Image 2026-12-09 at 10.11.15 (1).jpeg |
| client-classic.webp | clients | WhatsApp Image 2026-12-09 at 10.11.15 (7).jpeg |
| client-mosaic.webp | clients | WhatsApp Image 2026-12-09 at 10.11.15 (5).jpeg |
| client-sport.webp | clients | WhatsApp Image 2026-12-09 at 10.11.15 (2).jpeg |
| detail.webp | owner | WhatsApp Image 2026-12-09 at 10.09.24 (2).jpeg |

## Weryfikacja i publikacja
- `npm run check` i `npm run build`.
- W CI uruchomić istniejące testy Playwright i axe, w tym zaktualizowaną nawigację, przyciski kontaktowe i galerię.
- Porównać zrzuty desktop i mobile z podglądu CI/Cloudflare; zweryfikować kadrowanie zdjęć i czytelność.
- Nie scalać do main przed akceptacją właściciela. Zasady indeksacji oraz wdrożenia pozostają bez zmian.
