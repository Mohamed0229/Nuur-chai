/*  Line-art SVG icons. Sized via CSS (width/height: 1em) — colour follows currentColor. */

export const LotusIcon = ({ size = 64, stroke = 1.6, ...props }) => (
  <svg
    width={size}
    height={size}
    viewBox="0 0 64 64"
    fill="none"
    stroke="currentColor"
    strokeWidth={stroke}
    strokeLinecap="round"
    strokeLinejoin="round"
    aria-hidden="true"
    {...props}
  >
    <path d="M32 8 C28 16 28 24 32 32 C36 24 36 16 32 8 Z" />
    <path d="M32 56 C28 48 28 40 32 32 C36 40 36 48 32 56 Z" />
    <path d="M8 32 C16 28 24 28 32 32 C24 36 16 36 8 32 Z" />
    <path d="M56 32 C48 28 40 28 32 32 C40 36 48 36 56 32 Z" />
    <path d="M15 15 C22 18 28 23 32 32 C23 28 18 22 15 15 Z" />
    <path d="M49 15 C46 22 41 28 32 32 C36 23 42 18 49 15 Z" />
    <path d="M15 49 C18 42 23 36 32 32 C28 41 22 46 15 49 Z" />
    <path d="M49 49 C42 46 36 41 32 32 C41 36 46 42 49 49 Z" />
    <circle cx="32" cy="32" r="2.4" fill="currentColor" />
  </svg>
);

export const LeafIcon = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M6 26 C 6 14, 14 6, 26 6 C 26 18, 18 26, 6 26 Z" />
    <path d="M6 26 C 12 20, 18 14, 26 6" />
  </svg>
);

export const CupIcon = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M6 14 H22 V20 a6 6 0 0 1 -6 6 H12 a6 6 0 0 1 -6 -6 Z" />
    <path d="M22 16 h2 a3 3 0 0 1 0 6 h-2" />
    <path d="M11 5 c0 2 2 2 2 4" />
    <path d="M15 4 c0 2 2 2 2 4" />
  </svg>
);

export const GiftIcon = ({ size = 28, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 32 32" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="5" y="13" width="22" height="14" rx="1" />
    <path d="M3 9 H29 V13 H3 Z" />
    <path d="M16 9 V27" />
    <path d="M16 9 c-3 -5 -8 -1 -5 2 c1 1 3 1 5 0 c2 1 4 1 5 0 c3 -3 -2 -7 -5 -2" />
  </svg>
);

export const CartIcon = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M6 7 H20 L18 16 H8 Z" />
    <path d="M6 7 L5 4 H3" />
    <circle cx="9" cy="20" r="1.2" />
    <circle cx="17" cy="20" r="1.2" />
  </svg>
);

export const ChevronDown = ({ size = 12, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 12 12" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M2 4 L6 8 L10 4" />
  </svg>
);

export const ArrowRight = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M5 12 H19" />
    <path d="M13 6 L19 12 L13 18" />
  </svg>
);

export const PlusIcon = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...props}>
    <path d="M12 5 V19" />
    <path d="M5 12 H19" />
  </svg>
);

export const MinusIcon = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden="true" {...props}>
    <path d="M5 12 H19" />
  </svg>
);

export const CheckIcon = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M5 12 L10 17 L19 7" />
  </svg>
);

export const TrashIcon = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M4 7 H20" />
    <path d="M9 7 V4 H15 V7" />
    <path d="M6 7 L7 20 H17 L18 7" />
  </svg>
);

export const MenuIcon = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" {...props}>
    <path d="M3 7 H21" />
    <path d="M3 12 H21" />
    <path d="M3 17 H21" />
  </svg>
);

export const CloseIcon = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" aria-hidden="true" {...props}>
    <path d="M5 5 L19 19" />
    <path d="M19 5 L5 19" />
  </svg>
);

export const MailIcon = ({ size = 22, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" {...props}>
    <rect x="3" y="6" width="18" height="13" rx="1" />
    <path d="M3 7 L12 14 L21 7" />
  </svg>
);

export const InstagramIcon = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true" {...props}>
    <rect x="3" y="3" width="18" height="18" rx="5" />
    <circle cx="12" cy="12" r="4" />
    <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
  </svg>
);

export const FacebookIcon = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" {...props}>
    <path d="M14 22 V13 H17 L17.5 9 H14 V7 a1.5 1.5 0 0 1 1.5 -1.5 H17.5 V2.2 C16 2 14.5 2 13.5 2 C11 2 10 4 10 6.5 V9 H7 V13 H10 V22 Z" />
  </svg>
);

export const PinterestIcon = ({ size = 18, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinejoin="round" aria-hidden="true" {...props}>
    <circle cx="12" cy="12" r="9" />
    <path d="M10 22 C10 18 12 16 12 13 C12 11 10 9 11 7 C12 5 16 6 16 10 C16 14 13 16 11 14" />
  </svg>
);

export const StarOrnament = ({ size = 16, ...props }) => (
  <svg width={size} height={size} viewBox="0 0 16 16" fill="currentColor" aria-hidden="true" {...props}>
    <path d="M8 1 L9 7 L15 8 L9 9 L8 15 L7 9 L1 8 L7 7 Z" />
  </svg>
);
