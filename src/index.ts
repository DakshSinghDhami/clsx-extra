import type { ClassValue, CxFunction, Variants, VariantOptions, VariantMap } from './types';

// ---------------------------------------------------------------------------
// Core clsx merge
// ---------------------------------------------------------------------------

/**
 * A tiny (≈400 B gzipped) class-name utility.
 *
 * Accepts strings, numbers, arrays, and objects (where truthy keys are kept).
 *
 * @example
 * ```ts
 * cx('btn', 'btn-primary', cond && 'active');
 * cx(['btn', cond && 'active']);
 * cx({ 'btn': true, 'active': cond });
 * ```
 */
function toVal(val: ClassValue): string {
  let str = '';

  if (typeof val === 'string' || typeof val === 'number') {
    str += val;
  } else if (Array.isArray(val)) {
    for (let i = 0; i < val.length; i++) {
      const sub = toVal(val[i]);
      if (sub) {
        if (str) str += ' ';
        str += sub;
      }
    }
  } else if (typeof val === 'object' && val !== null) {
    for (const key in val) {
      if (val[key]) {
        if (str) str += ' ';
        str += key;
      }
    }
  }

  return str;
}

export const cx: CxFunction = (...inputs: ClassValue[]): string => {
  let result = '';

  for (let i = 0; i < inputs.length; i++) {
    const val = toVal(inputs[i]);
    if (val) {
      if (result) result += ' ';
      result += val;
    }
  }

  return result;
};

export default cx;

// Re-export variants
export { createVariants } from './variants';
export type { Variants, VariantOptions, VariantMap, ClassValue, CxFunction, CxConfig, VariantCxFunction } from './types';
