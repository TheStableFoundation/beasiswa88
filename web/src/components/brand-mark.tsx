/** The bird from the Beasiswa88 logo, pointing up and to the right. */
export const BIRD_PATH =
  "M2 30 L17 19 C11 17 7 12 5 4 C12 10 18 12 24 13 L29 6 C31 3 34 2 37 4 L42 5 L36 8 C35 14 31 19 24 21 Z";

export function BrandMark({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="28" cy="21" r="12" fill="none" stroke="currentColor" strokeWidth="5" />
      <circle cx="28" cy="46" r="13" fill="none" stroke="currentColor" strokeWidth="5" />
      <path d={BIRD_PATH} fill="currentColor" transform="translate(30 1) scale(.78)" />
    </svg>
  );
}
