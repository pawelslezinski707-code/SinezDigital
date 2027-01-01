# Sinez Digital – strona firmowa

Jednostronicowa strona firmy Sinez Digital (od 26.11.2026 główny profil: tworzenie aplikacji; strony internetowe jako dodatek) (właściciel: Paweł Śleziński). Treści wyłącznie po polsku.
Stack: Next.js 16 (App Router, Turbopack), React 19, TypeScript, Tailwind v4, framer-motion, lucide-react. Dwa motywy: ciemny (domyślny) i jasny, przełącznik w nagłówku (`theme-toggle.tsx`), wybór w `localStorage` (1.01.2027).

## Zasady pracy (najważniejsze)

- **Nigdy nie wymyślaj faktów o firmie** (historia, daty, zespół, statystyki, opinie, klienci). Użytkownik dwukrotnie odrzucił teksty z zmyślonymi szczegółami. Nowy tekst publiczny pisz tylko z tego, co użytkownik podał lub co wynika z kodu/plików projektu, a w razie braków zapytaj.
- Jeśli prośba jest niejasna lub urwana, dopytaj zamiast zgadywać.
- Zwykły rytm: zmiana → `npm run lint` + `npm run build` → sprawdzenie w przeglądarce (desktop, a przy zmianach układu też mobile) → commit i push na `main` (Vercel wdraża automatycznie) → sprawdzenie, że zmiana jest na produkcji. Użytkownik przyzwyczaił się, że po weryfikacji commitujesz i wypychasz; w razie wątpliwości zapytaj.
- Node nie jest w PATH: `export PATH="/Users/figgi/.local-tools/node/bin:$PATH"`.
- Serwer dev: `preview_start` z nazwą `sinez-digital-dev` (konfiguracja w `~/.claude/launch.json`, nie usuwaj innych wpisów).
- Nigdy nie wypisuj ani nie zapisuj tokenów GitHub (w innych repozytoriach użytkownika są wpisane w adresie `origin`).

## Wdrożenie

- Repo: `github.com/pawelslezinski707-code/SinezDigital`, gałąź `main` → Vercel → domena `www.sinezdigital.com`.
- Formularz kontaktowy: Formspree, adres w zmiennej `NEXT_PUBLIC_FORMSPREE_ENDPOINT` (`.env.local`, poza gitem; wzór w `.env.example`). Bez niej działa lokalny stub `/api/contact`.
- Jeśli Vercel przestanie wdrażać nowe commity: Project Settings → Git → Disconnect, potem połącz repo ponownie (webhook kiedyś przestał działać).

## Struktura

- Prawda o produkcie (klienci, wyróżniki, czego nie wymyślać): `PRODUCT.md`.
- Treści są w `src/lib/data.ts`: `navLinks`, `projects`, `processSteps`, `socialLinks`, `contactInfo`.
- Kolejność sekcji w `src/app/page.tsx`: Hero → Jak to idzie `#jak-pracujemy` → Hablamos `#aplikacje` → Kto buduje `#o-nas` → Strony `#strony` → Kontakt `#kontakt`.
- **`navLinks` musi mieć tę samą kolejność co sekcje na stronie.** Linki w nagłówku i stopce są pisane jako `/#sekcja` (zwykłe `<a>`, nie `next/link`, bo ten nie przewija drugi raz do tej samej sekcji), żeby działały też z podstron. Menu mobilne nie może animować `height` we framer-motion: przywraca to pozycję strony i kasuje skok do sekcji.
- Strony demo to pliki statyczne w `public/demos/<slug>/`, osadzane iframe'em (`demo-frame.tsx`) na podstronie `/portfolio/[slug]`. Na stronie głównej są tylko dyskretne linki w sekcji `#strony` (`websites.tsx`), bez osobnej sekcji portfolio.
- Polityka prywatności: `/polityka-prywatnosci`, link w stopce i pod formularzem. Przy dodaniu analityki, cookies, nowych usług zewnętrznych lub zmianie demo zaktualizuj ją.
- Wygląd: patrz `DESIGN.md` (od 1.01.2027: ciemna paleta #101820 / #263746 / #00C2A8 / #F4F5F6 od właściciela, Rubik). Stary styl „od szkicu do aplikacji” został zastąpiony na życzenie właściciela.
- **Unikaj wyglądu „AI slop”** (użytkownik to wprost odrzucił): żadnych gradientów (tekst, tło, przyciski, ikony), świecących plam, siatek w tle, plakietek z kropką, pulsujących kropek, monospace'owych nagłówków sekcji, kafelków z gradientowymi ikonami ani mieszania wielu czcionek.
- Nagłówki bezpieczeństwa w `next.config.ts` (`X-Frame-Options: SAMEORIGIN`, bo dema są w iframe na tej samej domenie). `/api/contact` działa tylko w trybie deweloperskim, na produkcji zwraca 404.

## Decyzje użytkownika

- Firma zajmuje się teraz tworzeniem aplikacji; strony internetowe tylko jako „też możemy zrobić”. Przekaz: współpracujemy z każdym, kto ma pomysł, pomagamy zamienić go w prawdziwą rzecz i wybrać kolory, projekt, styl.
- Cennik, abonamenty opieki i upgrade SEO usunięte (26.11.2026).
- Hablamos pokazywany jako aplikacja „W trakcie tworzenia”.
- Nazwa bez zmian, logo zmienione 1.01.2027. Firma robi zwykłe aplikacje i internetowe. Dane kontaktowe bez zmian: tylko telefon, Instagram i TikTok (bez Facebooka, e-maila i adresu).

## Ikony i logo

Logo (od 1.01.2027) to sam napis „Sinez Digital” w Rubik Bold, jasny na ciemnym i ciemny na jasnym (plik właściciela: `~/Desktop/Logo Sinez Digital.pdf`). W nagłówku i stopce jest zwykłym tekstem. Ikona karty to litera „S” z tego napisu na `#17222c`: `src/app/icon.png`, `apple-icon.png`, `favicon.ico`. Stare fioletowe `</>` nie jest już logo.

## Znane niedociągnięcia

- Polityka prywatności: administrator to Paweł Śleziński (działalność niezarejestrowana, bez NIP), kontakt tylko telefoniczny. Po rejestracji firmy zaktualizuj dane w `/polityka-prywatnosci`.
- Nie ma sekcji z opiniami klientów (nie dodawać bez prawdziwych opinii od użytkownika).
- Obrazek do udostępniania (`src/app/opengraph-image.png`, 1200×630) jest statyczny. Przy zmianie hasła lub logo trzeba go odnowić.
- Zrzuty Hablamos (`public/portfolio/hablamos-jasny.jpg`, `hablamos-telefon.jpg`) są z 1.01.2027. Aplikacja szybko się zmienia, więc warto je co jakiś czas odświeżyć.
