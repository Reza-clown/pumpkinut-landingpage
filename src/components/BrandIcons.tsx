import type { SVGProps } from 'react';

export function PumpkinMark(props: SVGProps<SVGSVGElement>) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      aria-hidden="true"
      {...props}
    >
      <path
        d="M18 9C18 6 20 4 22.5 3.5"
        stroke="#047857"
        strokeWidth="2.8"
        strokeLinecap="round"
      />
      <path
        d="M17.5 9C15.5 6.8 13.5 6.3 12 6.8"
        stroke="#047857"
        strokeWidth="2.2"
        strokeLinecap="round"
      />
      <ellipse cx="11.5" cy="20.5" rx="7.5" ry="10" fill="#F96302" stroke="#2D1810" strokeWidth="2.4" />
      <ellipse cx="24.5" cy="20.5" rx="7.5" ry="10" fill="#F96302" stroke="#2D1810" strokeWidth="2.4" />
      <ellipse cx="18" cy="20.5" rx="6.8" ry="10.8" fill="#FF7A1A" stroke="#2D1810" strokeWidth="2.4" />
      <path
        d="M15.5 14.5C14.8 17.5 14.8 23.5 15.5 26.5"
        stroke="#FFF8F0"
        strokeWidth="1.6"
        strokeLinecap="round"
        opacity="0.7"
      />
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
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" {...props}>
      <path
        d="M12 2.5C6.75 2.5 2.5 6.75 2.5 12C2.5 13.78 2.99 15.44 3.85 16.86L2.5 21.5L7.28 20.19C8.65 20.99 10.27 21.5 12 21.5C17.25 21.5 21.5 17.25 21.5 12C21.5 6.75 17.25 2.5 12 2.5Z"
        stroke="currentColor"
        strokeWidth="2.2"
        strokeLinejoin="round"
      />
      <path
        d="M9.3 8.8C9.08 8.32 8.85 8.3 8.63 8.29H8.06C7.86 8.29 7.53 8.37 7.26 8.67C6.98 8.97 6.2 9.7 6.2 11.18C6.2 12.66 7.28 14.09 7.43 14.29C7.58 14.49 9.52 17.59 12.56 18.78C15.09 19.77 15.61 19.57 16.16 19.52C16.71 19.47 17.93 18.79 18.18 18.09C18.43 17.39 18.43 16.79 18.36 16.66C18.28 16.54 18.08 16.46 17.78 16.31C17.48 16.16 16.01 15.44 15.73 15.34C15.46 15.24 15.26 15.19 15.06 15.49C14.86 15.79 14.29 16.46 14.11 16.66C13.94 16.86 13.76 16.89 13.46 16.74C13.16 16.59 12.2 16.28 11.06 15.26C10.17 14.47 9.57 13.49 9.4 13.19C9.22 12.89 9.38 12.73 9.53 12.58C9.67 12.44 9.83 12.23 9.98 12.06C10.13 11.88 10.18 11.76 10.28 11.56C10.38 11.36 10.33 11.18 10.26 11.03C10.18 10.88 9.6 9.41 9.3 8.8Z"
        fill="currentColor"
      />
    </svg>
  );
}
