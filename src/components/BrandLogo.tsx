import React from 'react';

/**
 * Precision-matched geometric crossbar-less "A" glyph (Λ).
 * Uses `currentColor` and `em` sizing so it matches Montserrat Bold cap-height,
 * stroke thickness, and color seamlessly at any size — header, footer, admin panel,
 * headings, and inline body text.
 */
const StylizedA: React.FC<{ trailingSpace?: boolean }> = ({
  trailingSpace = false,
}) => (
  <svg
    viewBox="0 0 100 100"
    aria-hidden="true"
    className={`inline-block h-[0.715em] w-auto shrink-0 align-baseline ${
      trailingSpace ? 'mr-[0.14em]' : ''
    }`}
    style={{ transform: 'translateY(0.015em)' }}
  >
    <polygon
      points="0,100 37,0 63,0 100,100 75,100 50,28 25,100"
      fill="currentColor"
    />
  </svg>
);

interface BrandNameProps {
  className?: string;
}

/**
 * Unified VERALICA brand wordmark (Montserrat Bold uppercase, tracked 0.14em,
 * with the signature crossbar-less "A" glyphs).
 * Used in the header, footer, admin panel, and every inline mention across the site.
 */
export const BrandName: React.FC<BrandNameProps> = ({ className = '' }) => (
  <span
    aria-label="VERALICA"
    className={`font-display font-bold uppercase tracking-[0.14em] inline-flex items-baseline whitespace-nowrap ${className}`}
  >
    <span aria-hidden="true" className="inline-flex items-baseline">
      <span>VER</span>
      <StylizedA trailingSpace />
      <span>LIC</span>
      <StylizedA />
    </span>
  </span>
);

/**
 * Replaces every case-insensitive occurrence of "Veralica" in a string
 * with the styled <BrandName /> wordmark while preserving surrounding text.
 */
export function renderWithBrandName(
  text: string,
  brandClassName = '',
): React.ReactNode {
  const parts = text.split(/(veralica)/gi);
  if (parts.length === 1) return text;
  return parts.map((part, idx) =>
    part.toLowerCase() === 'veralica' ? (
      <BrandName key={idx} className={brandClassName} />
    ) : (
      <React.Fragment key={idx}>{part}</React.Fragment>
    ),
  );
}

interface BrandLogoProps {
  variant?: 'light' | 'dark';
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

export const BrandLogo: React.FC<BrandLogoProps> = ({
  variant = 'light',
  size = 'md',
  className = '',
}) => {
  const isDark = variant === 'dark';
  const wordColor = isDark ? 'text-white' : 'text-[#011F4B]';
  const subColor = isDark ? 'text-white/75' : 'text-[#011F4B]/72';

  const iconHeight =
    size === 'sm' ? 'h-8' : size === 'lg' ? 'h-11' : 'h-9 sm:h-10';
  const wordSize =
    size === 'sm'
      ? 'text-[1.12rem]'
      : size === 'lg'
        ? 'text-[1.5rem]'
        : 'text-[1.22rem] sm:text-[1.32rem]';
  const subSize =
    size === 'sm'
      ? 'text-[0.44rem] tracking-[0.20em] mr-[-0.20em]'
      : size === 'lg'
        ? 'text-[0.58rem] tracking-[0.22em] mr-[-0.22em]'
        : 'text-[0.48rem] sm:text-[0.52rem] tracking-[0.21em] mr-[-0.21em]';

  return (
    <div
      role="img"
      aria-label="VERALICA — Driven by Vision"
      className={`group inline-flex items-center gap-3 select-none ${className}`}
    >
      {/* Transparent PNG V ribbon mark — tightly cropped, zero white background box */}
      <img
        src="/veralica-logo.png"
        alt=""
        aria-hidden="true"
        width={46}
        height={40}
        className={`${iconHeight} w-auto object-contain shrink-0 transition-transform duration-300 ease-out group-hover:scale-[1.04]`}
      />

      {/* Precision-centered VERALICA wordmark + optically centered tagline */}
      <div className="inline-flex flex-col items-center justify-center text-center leading-none">
        <BrandName className={`leading-none ${wordSize} ${wordColor}`} />
        <span
          className={`font-display uppercase font-semibold mt-[4px] leading-none whitespace-nowrap ${subSize} ${subColor}`}
        >
          DRIVEN BY VISION
        </span>
      </div>
    </div>
  );
};
