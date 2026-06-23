/*  Stylized SVG product illustration — different "tin" styles inspired by the mockup.
    Renders a chai tin or gift box on a warm gradient cloth, with subtle spice details. */

const TIN_STYLES = {
  dark:       { tin: '#2A0E0E', tinHi: '#5A2A24', cloth: ['#5C1E1E', '#3A1414'], accent: '#C4703A' },
  rose:       { tin: '#2A0E0E', tinHi: '#5C2828', cloth: ['#6E2B2B', '#3D1818'], accent: '#D4828A' },
  saffron:    { tin: '#1E0D0A', tinHi: '#4F2A1F', cloth: ['#5A2218', '#37150E'], accent: '#E89A5A' },
  gold:       { tin: '#2D1A0A', tinHi: '#5C3A1A', cloth: ['#6B3A18', '#3A1F0E'], accent: '#E2A75B' },
  vanilla:    { tin: '#2A1A0E', tinHi: '#523623', cloth: ['#6B4327', '#382316'], accent: '#C99F73' },
  chocolate:  { tin: '#1E110A', tinHi: '#4A2A18', cloth: ['#5A2D18', '#33170D'], accent: '#8B4A28' },
  winter:     { tin: '#1F0A0F', tinHi: '#48202A', cloth: ['#5A1F2B', '#33121C'], accent: '#A85730' },
  box:        { tin: '#2A0E0E', tinHi: '#552020', cloth: ['#5C1F1F', '#371212'], accent: '#C4703A', isBox: true },
  ritual:     { tin: '#2A0E0E', tinHi: '#5C2828', cloth: ['#5C1F1F', '#371212'], accent: '#C4703A', isBox: true },
  trio:       { tin: '#2A0E0E', tinHi: '#552020', cloth: ['#5C1F1F', '#371212'], accent: '#D4824A', isBox: true },
};

export function ProductImage({ product, size = 'md' }) {
  const style = TIN_STYLES[product?.tin] || TIN_STYLES.dark;
  const id = product?.slug || 'p';
  const heightClass = size === 'lg' ? 'product-img product-img--lg' : 'product-img';

  return (
    <div className={heightClass} role="img" aria-label={`Illustratie van ${product?.name}`}>
      <svg viewBox="0 0 320 240" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <linearGradient id={`bg-${id}`} x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor={style.cloth[0]} />
            <stop offset="100%" stopColor={style.cloth[1]} />
          </linearGradient>
          <linearGradient id={`tin-${id}`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor={style.tinHi} />
            <stop offset="50%" stopColor={style.tin} />
            <stop offset="100%" stopColor="#170707" />
          </linearGradient>
          <radialGradient id={`glow-${id}`} cx="50%" cy="40%" r="60%">
            <stop offset="0%" stopColor="rgba(255,200,140,0.18)" />
            <stop offset="100%" stopColor="rgba(0,0,0,0)" />
          </radialGradient>
        </defs>

        {/* Background cloth */}
        <rect x="0" y="0" width="320" height="240" fill={`url(#bg-${id})`} />
        <rect x="0" y="0" width="320" height="240" fill={`url(#glow-${id})`} />

        {/* Cloth folds */}
        <path d="M0 200 Q 80 170, 160 200 T 320 195 L 320 240 L 0 240 Z" fill="rgba(0,0,0,0.25)" />
        <path d="M0 215 Q 80 195, 160 215 T 320 210 L 320 240 L 0 240 Z" fill="rgba(0,0,0,0.15)" />

        {/* Spices scattered */}
        <g opacity="0.9">
          {/* star anise */}
          <g transform="translate(40,210)" fill={style.accent} opacity="0.6">
            <path d="M0 -6 L1.5 -2 L6 -2 L2.5 0.5 L4 5 L0 2.5 L-4 5 L-2.5 0.5 L-6 -2 L-1.5 -2 Z" />
          </g>
          <g transform="translate(280,215) scale(0.85)" fill={style.accent} opacity="0.5">
            <path d="M0 -6 L1.5 -2 L6 -2 L2.5 0.5 L4 5 L0 2.5 L-4 5 L-2.5 0.5 L-6 -2 L-1.5 -2 Z" />
          </g>
          {/* cinnamon stick */}
          <rect x="252" y="205" width="22" height="4" rx="2" fill="#7A3818" opacity="0.7" />
          <rect x="46" y="218" width="18" height="3" rx="1.5" fill="#7A3818" opacity="0.6" />
          {/* cardamom */}
          <ellipse cx="74" cy="216" rx="3" ry="5" fill="#8B5A2B" opacity="0.55" />
          <ellipse cx="244" cy="222" rx="3" ry="5" fill="#8B5A2B" opacity="0.6" />
        </g>

        {style.isBox ? (
          // GIFT BOX
          <g>
            <rect x="60" y="80" width="200" height="120" fill={`url(#tin-${id})`} stroke={style.accent} strokeWidth="1" />
            <rect x="60" y="80" width="200" height="22" fill="rgba(0,0,0,0.3)" />
            {/* lid */}
            <rect x="56" y="76" width="208" height="14" fill={style.tinHi} stroke={style.accent} strokeWidth="0.8" />
            {/* ribbon */}
            <rect x="148" y="76" width="24" height="124" fill={style.accent} opacity="0.85" />
            {/* center emblem */}
            <g transform="translate(160 145)" stroke={style.accent} strokeWidth="0.9" fill="none" opacity="0.95">
              <path d="M0 -10 C-3 -5 -3 -2 0 0 C3 -2 3 -5 0 -10 Z" />
              <path d="M0 10 C-3 5 -3 2 0 0 C3 2 3 5 0 10 Z" />
              <path d="M-10 0 C-5 -3 -2 -3 0 0 C-2 3 -5 3 -10 0 Z" />
              <path d="M10 0 C5 -3 2 -3 0 0 C2 3 5 3 10 0 Z" />
              <circle cx="0" cy="0" r="1.5" fill={style.accent} />
            </g>
            {/* mini tins peeking out */}
            <rect x="78" y="138" width="38" height="56" rx="2" fill={style.tin} stroke={style.accent} strokeWidth="0.6" opacity="0.85" />
            <rect x="204" y="138" width="38" height="56" rx="2" fill={style.tin} stroke={style.accent} strokeWidth="0.6" opacity="0.85" />
          </g>
        ) : (
          // CHAI TIN
          <g>
            <ellipse cx="160" cy="55" rx="55" ry="8" fill={style.tinHi} stroke={style.accent} strokeWidth="0.8" />
            <rect x="105" y="55" width="110" height="140" fill={`url(#tin-${id})`} stroke={style.accent} strokeWidth="0.8" />
            <ellipse cx="160" cy="195" rx="55" ry="6" fill="#170707" />

            {/* label rectangle */}
            <rect x="118" y="90" width="84" height="100" fill="rgba(0,0,0,0.2)" stroke={style.accent} strokeWidth="0.5" />

            {/* lotus emblem on label */}
            <g transform="translate(160 115)" stroke={style.accent} strokeWidth="0.9" fill="none">
              <path d="M0 -8 C-2.4 -4 -2.4 -1.5 0 0 C2.4 -1.5 2.4 -4 0 -8 Z" />
              <path d="M0 8 C-2.4 4 -2.4 1.5 0 0 C2.4 1.5 2.4 4 0 8 Z" />
              <path d="M-8 0 C-4 -2.4 -1.5 -2.4 0 0 C-1.5 2.4 -4 2.4 -8 0 Z" />
              <path d="M8 0 C4 -2.4 1.5 -2.4 0 0 C1.5 2.4 4 2.4 8 0 Z" />
              <path d="M-6 -6 C-3 -3 0 0 0 0" />
              <path d="M6 -6 C3 -3 0 0 0 0" />
              <path d="M-6 6 C-3 3 0 0 0 0" />
              <path d="M6 6 C3 3 0 0 0 0" />
              <circle cx="0" cy="0" r="1.3" fill={style.accent} />
            </g>

            {/* wordmark */}
            <text x="160" y="140" textAnchor="middle" fontFamily="Cormorant Garamond, Georgia, serif" fontSize="9" letterSpacing="2" fill={style.accent}>NOOR CHAI</text>
            <line x1="135" y1="148" x2="185" y2="148" stroke={style.accent} strokeWidth="0.4" opacity="0.6" />
            <text x="160" y="162" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="4" letterSpacing="2" fill={style.accent} opacity="0.8">A MOMENT OF LIGHT</text>
            <text x="160" y="178" textAnchor="middle" fontFamily="Inter, sans-serif" fontSize="3.4" letterSpacing="1.5" fill={style.accent} opacity="0.6">PREMIUM BLEND • 100G</text>
          </g>
        )}
      </svg>
    </div>
  );
}
