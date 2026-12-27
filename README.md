# Aster design system

React components, design tokens and documentation for the Aster Mobile
storefront and checkout: plan cards, device tiles, prices, promo badges, a cart
drawer and checkout forms, in a light and a dark theme.

![Plans page and cart drawer, in the light and the dark theme](docs/overview.png)

Aster Mobile is a fictional carrier.

## What is in it

| | |
| --- | --- |
| [`packages/tokens`](packages/tokens) | Colors, spacing, type and motion, built with Style Dictionary into CSS variables, a Tailwind theme, typed JavaScript and JSON |
| [`packages/react`](packages/react) | The components, their stories, and the guides in Storybook |
| [`apps/shop`](apps/shop) | Phone and plan pages, cart and checkout, built only from the library |
| [`tests`](tests) | Accessibility, keyboard and screenshot tests over every story and every shop page |

## Try it

Needs Node 22 or later.

```bash
npm install
npm run storybook   # components and guides, http://localhost:6006
npm run shop        # the example shop, http://localhost:5173
```

## Use it

```tsx
import "@aster/react/styles.css";
import { Button, PlanCard } from "@aster/react";

<PlanCard
  name="Unlimited Plus"
  price={{ cents: 7000, note: "per line" }}
  features={[{ label: "Data", value: "Unlimited" }]}
  actions={<Button>Choose Unlimited Plus</Button>}
/>;
```

Next.js, dark theme, Tailwind and overrides are covered in Storybook under
[Getting started](packages/react/docs/getting-started.mdx).

## How a change is kept from breaking pages

Every pull request runs:

- **Screenshots** of every story and every shop page, light and dark, desktop and
  mobile. A change to a component fails for each page it reaches, so reviewers see
  the effect and not only the diff.
- **Accessibility checks** against WCAG 2.2 AA with axe, plus what axe leaves out:
  text in the color of its background, sideways scrolling at 320px, and focus hidden
  behind the sticky header.
- **Keyboard tests** of the cart drawer, the checkout form and a whole purchase.
- **Contrast** of every pair of color tokens, in both themes.
- **Documentation.** A component without a story and usage guidance fails the tests.

```bash
npm run build
npm run lint && npm run typecheck && npm test
npm run test:browser          # everything in a browser
npm run test:visual:update    # record new screenshots after an intended change
```

Screenshots are recorded on Linux, with the Chromium of the pinned Playwright
version. On macOS or Windows, run the CI workflow by hand with "Record new
screenshots" instead, and commit the images attached to the run.

## Decisions

- **Tokens are named after their job** (`color-deal`, not `coral`). Components never
  know which theme is active.
- **Styles are plain CSS in a cascade layer.** Nothing runs in the browser to style a
  component, and an app can override anything without `!important`.
- **Native elements first.** The drawer is a `<dialog>`, choices are radio buttons,
  the select opens the browser's own list. That is less code, and it already works with
  assistive technology.
- **Components display prices, they do not calculate them.** They take cents from the
  server.

## Limits

- Automated checks find only part of all accessibility problems. The library has not
  been tested with a screen reader or by people with disabilities.
- The packages are private and not published to npm.
- Text is in English, and addresses are for the United States.
