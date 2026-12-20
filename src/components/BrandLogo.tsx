interface BrandLogoProps {
  variant?: 'dark' | 'light';
  showDescriptor?: boolean;
  compact?: boolean;
}

export function BrandLogo({
  variant = 'dark',
  showDescriptor = true,
  compact = false,
}: BrandLogoProps) {
  const isLight = variant === 'light';
  const wordmarkColor = isLight ? 'text-[#FAF9F0]' : 'text-[#064B32]';
  const descriptorColor = isLight ? 'text-[#E6AF25]' : 'text-[#648B42]';
  const crownFill = '#E6AF25';
  const accentColor = isLight ? '#8DAE68' : '#064B32';

  return (
    <span className="inline-flex items-center gap-2.5 select-none whitespace-nowrap shrink-0">
      <svg
        width={compact ? 32 : 38}
        height={compact ? 30 : 34}
        viewBox="0 0 42 36"
        fill="none"
        aria-hidden="true"
        className="shrink-0"
      >
        <path
          d="M6 25L9 11L16.5 18L21 8L25.5 18L33 11L36 25H6Z"
          fill={crownFill}
        />
        <rect x="7" y="27.5" width="28" height="3.2" rx="1.6" fill={accentColor} />
        <circle cx="9" cy="9" r="2" fill={crownFill} />
        <circle cx="21" cy="6" r="2.2" fill={crownFill} />
        <circle cx="33" cy="9" r="2" fill={crownFill} />
      </svg>
      <span className="flex flex-col leading-none">
        <span
          className={`font-serif font-bold tracking-[0.06em] ${
            compact ? 'text-[21px]' : 'text-[24px]'
          } ${wordmarkColor}`}
        >
          DEA
        </span>
        {showDescriptor && (
          <span
            className={`mt-0.5 text-[8.5px] sm:text-[9px] font-semibold tracking-[0.18em] uppercase ${descriptorColor}`}
          >
            Premium Gold Oil
          </span>
        )}
      </span>
    </span>
  );
}
