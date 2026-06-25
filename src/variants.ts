import type { Variants, VariantOptions, CxFunction } from './types';
import { cx } from './index';

/**
 * Create a variant-aware `cx` function for a component.
 *
 * @param variants - The variant group definitions.
 * @param defaults - Optional default values for variant groups.
 *
 * @example
 * ```ts
 * const button = createVariants({
 *   variant: { primary: 'btn-primary', secondary: 'btn-secondary' },
 *   size:    { sm: 'btn-sm', md: 'btn-md', lg: 'btn-lg' },
 * }, { variant: 'primary', size: 'md' });
 *
 * button('btn', { variant: 'secondary', size: 'lg' });
 * // → "btn btn-secondary btn-lg"
 *
 * button('btn', { variant: 'secondary' });
 * // → "btn btn-secondary btn-md"  (size falls back to default)
 * ```
 */
export function createVariants<T extends Variants>(
  variants: T,
  defaults?: Partial<VariantOptions<T>>,
): {
  (base: ClassValue, options?: VariantOptions<T>): string;
  (base: ClassValue, options: VariantOptions<T>, ...extra: ClassValue[]): string;
} {
  return (
    base: ClassValue,
    options?: VariantOptions<T>,
    ...extra: ClassValue[]
  ): string => {
    const resolved: ClassValue[] = [base];

    // Resolve each variant group
    if (options || defaults) {
      const merged = { ...defaults, ...options } as VariantOptions<T>;

      for (const groupName of Object.keys(variants)) {
        const selected = merged[groupName];
        if (selected) {
          const variantMap = variants[groupName];
          const classes = variantMap[selected];
          if (classes) {
            if (Array.isArray(classes)) {
              resolved.push(...classes);
            } else if (typeof classes === 'string') {
              resolved.push(classes);
            }
          }
        }
      }
    }

    // Append any extra class values
    if (extra.length > 0) {
      resolved.push(...extra);
    }

    return cx(...resolved);
  };
}

export type { Variants, VariantOptions };
