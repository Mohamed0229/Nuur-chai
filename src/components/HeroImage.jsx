/* Sfeerbeeld voor de hero: stoom, kopje chai, koperen pot, kruiden op een tafel.
   Volledig CSS/SVG zodat er geen externe assets nodig zijn. */

export function HeroImage() {
  return (
    <div className="hero-image" aria-hidden="true">
      <svg viewBox="0 0 800 700" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="hi-bg" cx="50%" cy="38%" r="80%">
            <stop offset="0%" stopColor="#6A1F1F" />
            <stop offset="55%" stopColor="#3D1414" />
            <stop offset="100%" stopColor="#1A0808" />
          </radialGradient>
          <linearGradient id="hi-cloth" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A1F22" stopOpacity="0" />
            <stop offset="60%" stopColor="#7A1F22" stopOpacity="0.55" />
            <stop offset="100%" stopColor="#3A1212" stopOpacity="0.9" />
          </linearGradient>
          <radialGradient id="hi-glow" cx="55%" cy="50%" r="35%">
            <stop offset="0%" stopColor="rgba(255,180,110,0.32)" />
            <stop offset="100%" stopColor="rgba(255,180,110,0)" />
          </radialGradient>
          <linearGradient id="cup-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#A95E2D" />
            <stop offset="55%" stopColor="#7A3A1C" />
            <stop offset="100%" stopColor="#3D1C0A" />
          </linearGradient>
          <linearGradient id="liq-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7E4427" />
            <stop offset="100%" stopColor="#3F1E0F" />
          </linearGradient>
          <linearGradient id="pot-grad" x1="0" y1="0" x2="1" y2="1">
            <stop offset="0%" stopColor="#C97A40" />
            <stop offset="50%" stopColor="#8B4A20" />
            <stop offset="100%" stopColor="#3D1A08" />
          </linearGradient>
          <linearGradient id="plate-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#9A5028" />
            <stop offset="100%" stopColor="#4B1F0A" />
          </linearGradient>
        </defs>

        {/* Background */}
        <rect width="800" height="700" fill="url(#hi-bg)" />
        <rect width="800" height="700" fill="url(#hi-glow)" />

        {/* Tablecloth */}
        <path d="M0 560 Q 200 520, 400 560 T 800 555 L 800 700 L 0 700 Z" fill="url(#hi-cloth)" />
        <path d="M0 600 Q 200 565, 400 600 T 800 595 L 800 700 L 0 700 Z" fill="rgba(58, 18, 18, 0.7)" />

        {/* Steam wisps */}
        <g stroke="rgba(240,232,221,0.35)" strokeWidth="2" fill="none" strokeLinecap="round">
          <path d="M 340 220 C 320 180, 360 160, 340 120 C 320 90, 360 60, 340 30">
            <animate attributeName="opacity" values="0.1;0.5;0.1" dur="4s" repeatCount="indefinite" />
          </path>
          <path d="M 380 230 C 360 190, 400 170, 380 130 C 360 100, 400 70, 380 40">
            <animate attributeName="opacity" values="0.5;0.15;0.5" dur="5s" repeatCount="indefinite" />
          </path>
          <path d="M 420 220 C 400 180, 440 160, 420 120 C 400 90, 440 60, 420 30">
            <animate attributeName="opacity" values="0.2;0.6;0.2" dur="4.5s" repeatCount="indefinite" />
          </path>
        </g>

        {/* Plate */}
        <ellipse cx="400" cy="560" rx="320" ry="48" fill="url(#plate-grad)" stroke="#C4703A" strokeWidth="0.8" opacity="0.85" />
        <ellipse cx="400" cy="555" rx="305" ry="40" fill="none" stroke="rgba(196,112,58,0.4)" strokeWidth="0.5" />

        {/* Pot (back right) */}
        <g transform="translate(615 380)">
          <ellipse cx="0" cy="125" rx="92" ry="14" fill="#1A0808" />
          <path d="M -85 30 Q -85 130, 0 138 Q 85 130, 85 30 Q 80 -10, 50 -20 L -50 -20 Q -80 -10, -85 30 Z" fill="url(#pot-grad)" stroke="#5A2A15" strokeWidth="0.8" />
          <ellipse cx="0" cy="-22" rx="62" ry="10" fill="#6E3818" />
          <ellipse cx="0" cy="-22" rx="40" ry="6" fill="#3D1A0A" />
          {/* lid */}
          <ellipse cx="0" cy="-28" rx="46" ry="8" fill="#C97A40" stroke="#5A2A15" strokeWidth="0.6" />
          <circle cx="0" cy="-40" r="6" fill="#A95E2D" />
          {/* spout */}
          <path d="M 78 0 Q 130 -20, 145 -45 L 135 -55 Q 110 -40, 80 -10 Z" fill="url(#pot-grad)" stroke="#5A2A15" strokeWidth="0.6" />
          {/* handle */}
          <path d="M -85 -5 Q -130 0, -130 50 Q -130 95, -85 100" fill="none" stroke="#7A3818" strokeWidth="10" strokeLinecap="round" />
          <path d="M -85 -5 Q -130 0, -130 50 Q -130 95, -85 100" fill="none" stroke="#A95E2D" strokeWidth="3" strokeLinecap="round" />
          {/* highlights */}
          <path d="M -60 -8 Q -70 30, -55 90" stroke="#E2A75B" strokeWidth="2" fill="none" opacity="0.45" />
        </g>

        {/* Chai cup (centre-left) */}
        <g transform="translate(370 470)">
          <ellipse cx="0" cy="100" rx="105" ry="12" fill="#170707" />
          {/* saucer (visible front) */}
          <ellipse cx="0" cy="95" rx="100" ry="12" fill="#5A2A15" stroke="#C4703A" strokeWidth="0.6" />
          {/* cup body */}
          <path d="M -65 -10 Q -70 70, 0 90 Q 70 70, 65 -10 Z" fill="url(#cup-grad)" stroke="#3D1A0A" strokeWidth="0.8" />
          {/* rim */}
          <ellipse cx="0" cy="-10" rx="65" ry="14" fill="#0F0404" />
          <ellipse cx="0" cy="-10" rx="63" ry="13" fill="url(#liq-grad)" />
          {/* liquid highlight */}
          <ellipse cx="-18" cy="-12" rx="22" ry="3" fill="#A95E2D" opacity="0.55" />
          {/* handle */}
          <path d="M 65 5 Q 105 5, 105 40 Q 105 70, 65 75" fill="none" stroke="#7A3818" strokeWidth="9" strokeLinecap="round" />
          <path d="M 65 5 Q 105 5, 105 40 Q 105 70, 65 75" fill="none" stroke="#A95E2D" strokeWidth="2.5" strokeLinecap="round" />
          {/* cup highlight */}
          <path d="M -55 -5 Q -60 40, -45 80" stroke="#E2A75B" strokeWidth="2" fill="none" opacity="0.4" />
        </g>

        {/* Spices scattered on plate */}
        <g>
          {/* star anise */}
          <g transform="translate(220 560)" fill="#7A3818" stroke="#3D1A0A" strokeWidth="0.4">
            <path d="M0 -14 L3 -5 L13 -5 L5 1 L9 12 L0 5 L-9 12 L-5 1 L-13 -5 L-3 -5 Z" />
            <circle cx="0" cy="-2" r="2.5" fill="#3D1A0A" />
          </g>
          <g transform="translate(540 575) rotate(20)" fill="#7A3818" stroke="#3D1A0A" strokeWidth="0.4">
            <path d="M0 -12 L2.5 -4 L11 -4 L4 1 L8 10 L0 4 L-8 10 L-4 1 L-11 -4 L-2.5 -4 Z" />
          </g>

          {/* cinnamon sticks */}
          <g transform="translate(280 545) rotate(-15)">
            <rect x="-40" y="-5" width="80" height="10" rx="4" fill="#7A3818" stroke="#3D1A0A" strokeWidth="0.4" />
            <line x1="-35" y1="-1" x2="35" y2="-1" stroke="#5A2A15" strokeWidth="0.6" />
            <line x1="-35" y1="2" x2="35" y2="2" stroke="#5A2A15" strokeWidth="0.6" />
          </g>
          <g transform="translate(495 540) rotate(25)">
            <rect x="-32" y="-4" width="65" height="8" rx="3" fill="#8B4A28" stroke="#3D1A0A" strokeWidth="0.4" />
          </g>

          {/* cardamom pods */}
          <ellipse cx="320" cy="585" rx="6" ry="10" fill="#9A6D3A" opacity="0.8" />
          <ellipse cx="460" cy="590" rx="6" ry="10" fill="#9A6D3A" opacity="0.8" />
          <ellipse cx="495" cy="580" rx="5" ry="8" fill="#A8794A" opacity="0.7" />

          {/* dried rose petals (small pink/copper) */}
          <g transform="translate(580 565)" fill="#C97A40" opacity="0.85">
            <ellipse cx="0" cy="0" rx="10" ry="5" />
            <ellipse cx="6" cy="-3" rx="6" ry="3" fill="#A85730" />
            <ellipse cx="-6" cy="-2" rx="6" ry="3" fill="#A85730" />
          </g>

          {/* tea leaves / spice cluster */}
          <g transform="translate(420 590)" fill="#3D1A0A" opacity="0.85">
            <ellipse cx="0" cy="0" rx="22" ry="6" />
            <ellipse cx="-8" cy="-2" rx="3" ry="1.5" fill="#7A3818" />
            <ellipse cx="8" cy="1" rx="3" ry="1.5" fill="#7A3818" />
            <ellipse cx="0" cy="-3" rx="3" ry="1.5" fill="#7A3818" />
          </g>
        </g>

        {/* Decorative ornament corner */}
        <g transform="translate(60 80)" stroke="rgba(196,112,58,0.18)" strokeWidth="0.6" fill="none">
          <path d="M0 0 C 30 10, 60 10, 90 0" />
          <path d="M0 6 C 30 16, 60 16, 90 6" />
        </g>
      </svg>
    </div>
  );
}
