// ---------------------------------------------------------------------------
// Core value types (clsx-compatible)
// ---------------------------------------------------------------------------

export type ClassValue =
  | string
  | number
  | boolean
  | null
  | undefined
  | ClassValue[]
  | Record<string, boolean | undefined | null>;

// ---------------------------------------------------------------------------
// Variant types
// ---------------------------------------------------------------------------

/**
 * A "variant group" maps variant names (e.g. `'primary'`, `'lg'`) to
 * the CSS class(es) they should produce.
 */
export type VariantMap = Record<string, ClassValue>;

/**
 * The complete set of variant groups for a component.
 *
 * @example
 * ```ts
 * const variants = {
 *   variant: { primary: 'btn-primary', secondary: 'btn-secondary' },
 *   size:    { sm: 'btn-sm', lg: 'btn-lg' },
 * } satisfies Variants;
 * ```
 */
export type Variants = Record<string, VariantMap>;

/**
 * Given a `Variants` map, derive the allowed keys for every group.
 *
 * @example
 * ```ts
 * type ButtonVariantOptions = VariantOptions<typeof variants>;
 * // { variant?: 'primary' | 'secondary'; size?: 'sm' | 'lg' }
 * ```
 */
export type VariantOptions<T extends Variants> = {
  [K in keyof T]?: keyof T[K] & string;
};

/**
 * Configuration for `cx` with component variants.
 */
export interface CxConfig<T extends Variants> {
  /** The variant definitions (group → name → class). */
  variants: T;
  /** Default variant values (e.g. `{ variant: 'primary', size: 'md' }`). */
  defaults?: Partial<VariantOptions<T>>;
}

// ---------------------------------------------------------------------------
// cx function overloads
// ---------------------------------------------------------------------------

export interface CxFunction {
  (...inputs: ClassValue[]): string;
}

export interface VariantCxFunction<T extends Variants = Variants> {
  (base: ClassValue, options?: VariantOptions<T>): string;
  (base: ClassValue, options: VariantOptions<T>, ...extra: ClassValue[]): string;
}
