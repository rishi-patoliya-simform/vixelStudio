import { useEffect, useState } from 'react';

/**
 * Returns the value after it stopped changing for the given delay (e.g. a search field's text).
 * @param {T} value - The fast-changing value.
 * @param {number} [delayMs=300] - Quiet time before the returned value follows.
 * @returns {T} The debounced value.
 */
const useDebouncedValue = <T>(value: T, delayMs: number = 300): T => {
  const [debounced, setDebounced] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => setDebounced(value), delayMs);
    return () => clearTimeout(timer);
  }, [value, delayMs]);

  return debounced;
};

export default useDebouncedValue;
