/** Returns the value if it is valid. Otherwise warns in development and returns the fallback. */
export function resolveOption<T extends string>(
  prop: string,
  value: T,
  validValues: T[],
  fallback: T
): T {
  if (validValues.includes(value)) return value;
  if (process.env.NODE_ENV !== "production") {
    console.warn(`Invalid ${prop}: "${value}". Using "${fallback}".`);
  }
  return fallback;
}
