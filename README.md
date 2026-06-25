# clsx-extra 🎨

Enhanced `clsx` with conditional variant resolution. Strings, arrays, objects — plus component variant APIs with defaults.

```bash
npm install clsx-extra
```

---

## Why?

[clsx](https://github.com/lukeed/clsx) is excellent — tiny and fast. `clsx-extra` keeps everything you love about clsx and adds:

- **Variant resolution** — `cx('btn', { variant: 'primary', size: 'lg' })` → `"btn btn-primary btn-lg"`
- **Component variant creators** with defaults
- **Full TypeScript** with generic inference
- **~1 KB gzipped** — only ~400 B more than clsx itself

---

## Quick Start

```ts
import { cx } from 'clsx-extra';

// Strings
cx('foo', 'bar');                    // "foo bar"

// Conditionals
cx('btn', cond && 'active');         // "btn active" (if cond is truthy)

// Arrays
cx(['a', 'b', cond && 'c']);         // "a b c"

// Objects (truthy keys pass through)
cx({ foo: true, bar: false, baz: true });  // "foo baz"

// Variant resolution
cx('btn', { variant: 'primary', size: 'lg' });
// → "btn btn-primary btn-lg"  (with defaults defined)
```

---

## Variant Resolution

The killer feature. Pass an object with variant group names and the resolved classes are appended automatically.

```tsx
import { createVariants } from 'clsx-extra';

// Define your component's variant groups
const button = createVariants({
  variant: {
    primary:   'btn-primary',
    secondary: 'btn-secondary',
    ghost:     'btn-ghost',
  },
  size: {
    sm: 'btn-sm',
    md: 'btn-md',
    lg: 'btn-lg',
  },
}, {
  // Defaults — applied when the option is omitted
  variant: 'primary',
  size: 'md',
});

// Usage
button('btn');                                // "btn btn-primary btn-md"
button('btn', { variant: 'secondary' });      // "btn btn-secondary btn-md"  (size falls back to default)
button('btn', { size: 'lg' });                // "btn btn-primary btn-lg"    (variant falls back to default)
button('btn', { variant: 'ghost', size: 'sm' }); // "btn btn-ghost btn-sm"
button('btn', { variant: 'ghost' }, 'extra-class'); // "btn btn-ghost btn-md extra-class"
```

This pairs beautifully with Tailwind CSS:

```tsx
const badge = createVariants({
  color: {
    red:    'bg-red-100 text-red-800',
    green:  'bg-green-100 text-green-800',
    blue:   'bg-blue-100 text-blue-800',
  },
  size: {
    sm: 'text-xs px-2 py-0.5',
    md: 'text-sm px-2.5 py-0.5',
    lg: 'text-base px-3 py-1',
  },
}, { color: 'blue', size: 'md' });

badge('inline-flex items-center rounded-full font-medium');
// → "inline-flex items-center rounded-full font-medium bg-blue-100 text-blue-800 text-sm px-2.5 py-0.5"
```

---

## API

### `cx(...inputs)`

The core clsx-compatible merge function. Accepts any combination of:

| Input type     | Example                            | Behavior                           |
| -------------- | ---------------------------------- | ---------------------------------- |
| `string`       | `cx('foo', 'bar')`                 | Concatenates                       |
| `number`       | `cx(0, 1)` (truthy only)           | Appends truthy numbers             |
| `Array`        | `cx(['a', cond && 'b'])`           | Flattens and merges                |
| `Object`       | `cx({ foo: true, bar: false })`    | Keeps keys with truthy values      |
| `false / null / undefined` | `cx('a', false, null, 'b')` | Ignores falsy values     |

### `createVariants(variants, defaults?)`

Creates a variant-aware class-name function for a component.

**Parameters:**

| Param      | Type                        | Description                               |
| ---------- | --------------------------- | ----------------------------------------- |
| `variants` | `Record<string, Record<string, ClassValue>>` | Variant groups (group → name → class(es)) |
| `defaults` | `Partial<VariantOptions>`   | Default selections for each group          |

**Returned function:**

```ts
(base: ClassValue, options?: VariantOptions, ...extra: ClassValue[]) => string
```

---

## TypeScript

All APIs are fully typed. `createVariants` infers the valid option keys from your variant map:

```ts
import { createVariants } from 'clsx-extra';

const variants = {
  color: { red: 'bg-red', blue: 'bg-blue' },
  size: { sm: 'text-sm', lg: 'text-lg' },
} as const;

const btn = createVariants(variants, { color: 'blue', size: 'sm' });

btn('base');                             // OK – uses defaults
btn('base', { color: 'red' });           // OK
btn('base', { color: 'red', size: 'lg' }); // OK
// btn('base', { color: 'yellow' });     // ✗ TypeScript error — 'yellow' is not valid
```

---

## Comparison

|                          | clsx  | clsx-extra |
| ------------------------ | :---: | :--------: |
| Strings, arrays, objects | ✅    | ✅         |
| Conditional values       | ✅    | ✅         |
| Variant resolution       | ❌    | ✅         |
| Component variant API    | ❌    | ✅         |
| TypeScript               | ✅    | ✅         |
| Size (gzipped)           | ~600 B| ~1 KB      |

---

## License

MIT © [Daksh Singh Dhami](https://github.com/DakshSinghDhami)
