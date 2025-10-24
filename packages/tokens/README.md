# @pm0/tokens

Shared design tokens for PM0.

- Themes: `light`, `dark`
- Tokens: `colors` (bg, fg, muted, brand, danger), `radii`, `space`, `fontSizes`
- Web: CSS variables provided in `css/variables.css` with `:root` and `:root[data-theme="dark"]`
- Mobile: import the JS tokens and choose theme via OS hook or flag

## Usage

### Web (Next.js)
Import the CSS in your global stylesheet:

```css
@import "@pm0/tokens/css/variables.css";
```

Now Tailwind v4 can reference CSS variables, e.g. using `text-[color:var(--color-fg)]` or your theme mapping.

### Mobile (Expo / NativeWind)
Import the tokens and choose which theme to apply based on `useColorScheme`:

```ts
import { tokens } from '@pm0/tokens';
const t = tokens[colorScheme === 'dark' ? 'dark' : 'light'];
// Use t.colors.bg etc via style or NativeWind className utilities
```

