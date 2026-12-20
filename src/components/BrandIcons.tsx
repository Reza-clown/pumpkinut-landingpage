import type { SVGProps } from 'react';

export function BrandLogoMark({
  size = 'sm',
  className = '',
}: {
  size?: 'sm' | 'md';
  className?: string;
}) {
  const sizeClasses =
    size === 'md'
      ? 'w-11 h-11 rounded-[10px]'
      : 'w-6 h-6 rounded-[6px]';

  return (
    <span
      aria-hidden="true"
      className={`inline-block shrink-0 overflow-hidden ${sizeClasses} ${className}`}
    >
      <img
        src="/images/logo-pumpkinut-icon.jpg"
        alt=""
        width={size === 'md' ? 44 : 24}
        height={size === 'md' ? 44 : 24}
        className="h-full w-full object-cover scale-[1.12] select-none"
      />
    </span>
  );
}

export function EggRollLineArtIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 44 44"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <g
        transform="rotate(-22 22 22)"
        stroke="#2C1A12"
        strokeWidth="1.75"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* Upper rolled wafer */}
        <path d="M9.5 11.5H33.5" />
        <path d="M9.5 19.5H33.5" />
        <path d="M9.5 11.5A2.5 4 0 0 0 9.5 19.5" />
        <ellipse cx="33.5" cy="15.5" rx="2.5" ry="4" />
        <path d="M33.7 13.7C32.8 13.7 32.4 14.5 32.4 15.5C32.4 16.4 33 17.1 33.8 16.9" />
        <path d="M15.5 11.5L19.5 19.5" />
        <path d="M23.5 11.5L27.5 19.5" />

        {/* Lower rolled wafer */}
        <path d="M11.5 23.5H35.5" />
        <path d="M11.5 31.5H35.5" />
        <path d="M11.5 23.5A2.5 4 0 0 0 11.5 31.5" />
        <ellipse cx="35.5" cy="27.5" rx="2.5" ry="4" />
        <path d="M35.7 25.7C34.8 25.7 34.4 26.5 34.4 27.5C34.4 28.4 35 29.1 35.8 28.9" />
        <path d="M17.5 23.5L21.5 31.5" />
        <path d="M25.5 23.5L29.5 31.5" />
      </g>
    </svg>
  );
}

export function ButterIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <rect x="4" y="13" width="24" height="12" rx="3" fill="#F5B731" stroke="#2D1810" strokeWidth="2.4" />
      <path d="M8 13L12 7H24L20 13" fill="#FEF3C7" stroke="#2D1810" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M24 7L28 13" stroke="#2D1810" strokeWidth="2.4" strokeLinecap="round" />
      <line x1="9" y1="19" x2="15" y2="19" stroke="#2D1810" strokeWidth="2.2" strokeLinecap="round" />
    </svg>
  );
}

export function EggRollIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M6 21L21 6C22.8 4.2 25.8 7.2 24 9L9 24"
        fill="#F5B731"
        stroke="#2D1810"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <ellipse
        cx="7.5"
        cy="22.5"
        rx="3.2"
        ry="2.2"
        transform="rotate(45 7.5 22.5)"
        fill="#B83D00"
        stroke="#2D1810"
        strokeWidth="2.2"
      />
      <path d="M13 14L17 18" stroke="#2D1810" strokeWidth="2" strokeLinecap="round" />
      <path d="M17 10L21 14" stroke="#2D1810" strokeWidth="2" strokeLinecap="round" />
    </svg>
  );
}

export function HalalShieldIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M16 3L27 7.5V15.5C27 22.2 22.2 27.3 16 29C9.8 27.3 5 22.2 5 15.5V7.5L16 3Z"
        fill="#ECFDF5"
        stroke="#047857"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path
        d="M11 16.2L14.4 19.6L21.5 12.5"
        stroke="#047857"
        strokeWidth="2.8"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BoxPackIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" {...props}>
      <path
        d="M5 11L16 5L27 11V22L16 28L5 22V11Z"
        fill="#FEF3C7"
        stroke="#2D1810"
        strokeWidth="2.4"
        strokeLinejoin="round"
      />
      <path d="M5 11L16 17L27 11" stroke="#2D1810" strokeWidth="2.4" strokeLinejoin="round" />
      <path d="M16 17V28" stroke="#2D1810" strokeWidth="2.4" />
    </svg>
  );
}

export function WhatsAppIcon(props: SVGProps<SVGSVGElement>) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true" {...props}>
      <path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z" />
    </svg>
  );
}
