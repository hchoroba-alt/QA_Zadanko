# Angular QA Recruitment - E2E (Playwright)

Repozytorium zawiera konfigurację i zestaw testów E2E dla aplikacji:
`https://angular-qa-recruitment-app.netlify.app/`

## Wymagania

- Node.js `v22.12.0`
- npm `10.9.0`

Pomocniczo dodano plik `.nvmrc`.

## Setup

```bash
npm install
npx playwright install chromium
```

## Uruchamianie testów

```bash
npm run test:e2e
```

Tryb UI:

```bash
npm run test:e2e:ui
```

Tryb headed:

```bash
npm run test:e2e:headed
```

Raport HTML:

```bash
npm run test:e2e:report
```

## Struktura

```text
.
├── pages/
│   └── app.page.ts
├── tests/
│   ├── smoke.spec.ts
│   ├── critical-flow.spec.ts
│   └── validation.spec.ts
├── playwright.config.ts
├── package.json
├── tsconfig.json
└── README.md
```

## Założenia projektowe

W limicie 2h priorytetem było pokazanie:

- poprawnego setupu projektu i uruchamialności testów,
- priorytetyzacji scenariuszy biznesowych,
- czytelnej i utrzymywalnej struktury (Page Object + sensowne helpery),
- stabilniejszych selektorów (`getByRole`, `getByPlaceholder`, fallbacki).

## Co testuję

1. Smoke (`tests/smoke.spec.ts`)
- aplikacja otwiera się poprawnie,
- renderuje podstawowy shell widoku (body + nagłówek).

2. Critical flow (`tests/critical-flow.spec.ts`)
- użytkownik może wysłać formularz `Hero Form` z poprawnymi danymi,
- użytkownik może przejść pełny flow stepera (`Name -> Address -> Done`).

3. Walidacja (`tests/validation.spec.ts`)
- po `New Hero` wymagane pola są puste, a `Submit` jest zablokowany.

## Czego świadomie nie testuję

- pełnego pokrycia wszystkich ścieżek aplikacji,
- testów wizualnych,
- testów cross-browser (na zadanie wystarcza Chromium),
- scenariuszy wydajnościowych i bezpieczeństwa.

## Uwaga o selektorach

Aplikacja jest testowana po dostępnych, semantycznych selektorach i fallbackach.
Jeśli po pierwszym uruchomieniu któryś test nie trafi w docelowy kontroler,
najszybsza korekta jest w `pages/app.page.ts` (jedno miejsce utrzymaniowe).

## Publikacja do zdalnego repozytorium

Przykład (GitHub):

```bash
git init
git add .
git commit -m "chore: setup playwright e2e tests for recruitment task"
git branch -M main
git remote add origin <TWOJ_LINK_GITHUB>
git push -u origin main
```
