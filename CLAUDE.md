# Portfolio demo

A small, dependency-free portfolio page: a holdings table with totals, sorting
and an order form. Used to test the TaskFlow coding agent end to end, so treat
it like a real client project.

## Layout

- `src/portfolio.js`: portfolio maths (values, totals, gain %, sorting)
- `src/format.js`: display formatting (rupees, percentages)
- `src/payments/`: checkout and fees. **Money moves here: never change it without a human.**
- `src/app.js`: renders the page in the browser
- `public/`: HTML and CSS
- `test/`: `node:test` tests, one file per module

## Commands

- `npm test`: unit tests
- `npm run lint`: syntax check, no `console.log` in `src/`
- `npm run build`: builds the static site into `dist/`
- `npm start`: serves `dist/` on http://localhost:4173

No `npm install` is needed: there are no dependencies, and none should be added.

## Conventions

- Plain ES modules, no frameworks, no dependencies.
- Money is shown in Indian rupees with Indian digit grouping (₹12,34,567.50).
- Every bug fix gets a test that would have caught it.
- Branches: work happens on `dev`; `main` is production and only updated by a person.
