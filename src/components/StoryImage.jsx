/* Decoratief sfeerbeeld voor de Verhaal-sectie — kommetjes met thee en kruiden, koperen rondje. */

export function StoryImage() {
  return (
    <div className="story-image" aria-hidden="true">
      <svg viewBox="0 0 700 500" xmlns="http://www.w3.org/2000/svg" preserveAspectRatio="xMidYMid slice">
        <defs>
          <radialGradient id="si-bg" cx="45%" cy="45%" r="80%">
            <stop offset="0%" stopColor="#5C1F1F" />
            <stop offset="100%" stopColor="#1F0808" />
          </radialGradient>
          <linearGradient id="bowl-grad" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#7A3818" />
            <stop offset="100%" stopColor="#2A0E0E" />
          </linearGradient>
          <radialGradient id="leaves-grad" cx="50%" cy="50%" r="60%">
            <stop offset="0%" stopColor="#3D1A0A" />
            <stop offset="100%" stopColor="#0E0303" />
          </radialGradient>
        </defs>

        <rect width="700" height="500" fill="url(#si-bg)" />

        {/* Glow */}
        <ellipse cx="450" cy="220" rx="280" ry="160" fill="rgba(255,180,110,0.12)" />

        {/* Cinnamon sticks at top */}
        <g transform="translate(170 80) rotate(-10)">
          <rect x="-50" y="-7" width="100" height="14" rx="6" fill="#7A3818" stroke="#3D1A0A" strokeWidth="0.5" />
          <line x1="-45" y1="-2" x2="45" y2="-2" stroke="#5A2A15" strokeWidth="0.6" />
          <line x1="-45" y1="2" x2="45" y2="2" stroke="#5A2A15" strokeWidth="0.6" />
        </g>
        <g transform="translate(280 110) rotate(15)">
          <rect x="-55" y="-6" width="110" height="12" rx="5" fill="#8B4A28" stroke="#3D1A0A" strokeWidth="0.5" />
        </g>

        {/* Bowl with tea leaves */}
        <g transform="translate(250 260)">
          <ellipse cx="0" cy="50" rx="125" ry="20" fill="#0F0404" />
          <path d="M -120 -10 Q -125 50, 0 60 Q 125 50, 120 -10 Z" fill="url(#bowl-grad)" stroke="#3D1A0A" strokeWidth="0.8" />
          <ellipse cx="0" cy="-10" rx="120" ry="25" fill="url(#leaves-grad)" />
          {/* leaves texture */}
          {Array.from({ length: 30 }).map((_, i) => {
            const x = -100 + Math.random() * 200;
            const y = -25 + Math.random() * 28;
            return <ellipse key={i} cx={x} cy={y} rx="3" ry="1.4" fill="#5A2A15" opacity="0.7" transform={`rotate(${Math.random()*180} ${x} ${y})`} />;
          })}
          <ellipse cx="-30" cy="-15" rx="20" ry="3" fill="rgba(196,112,58,0.3)" />
        </g>

        {/* Small dish with spices (right) */}
        <g transform="translate(520 300)">
          <ellipse cx="0" cy="35" rx="80" ry="14" fill="#0F0404" />
          <path d="M -75 -8 Q -80 35, 0 42 Q 80 35, 75 -8 Z" fill="url(#bowl-grad)" stroke="#3D1A0A" strokeWidth="0.6" />
          <ellipse cx="0" cy="-8" rx="75" ry="16" fill="#5A2A15" />
          {/* spices in dish */}
          <ellipse cx="-25" cy="-10" rx="8" ry="3" fill="#9A6D3A" />
          <ellipse cx="20" cy="-12" rx="10" ry="3" fill="#A85730" />
          <ellipse cx="0" cy="-5" rx="12" ry="3.5" fill="#C97A40" />
        </g>

        {/* Rose petals scattered */}
        <g fill="#A85730" opacity="0.9">
          <ellipse cx="430" cy="430" rx="12" ry="6" />
          <ellipse cx="440" cy="425" rx="8" ry="4" fill="#C97A40" />
          <ellipse cx="600" cy="420" rx="14" ry="7" transform="rotate(20 600 420)" />
          <ellipse cx="610" cy="415" rx="9" ry="4" fill="#C97A40" transform="rotate(20 610 415)" />
          <ellipse cx="180" cy="430" rx="11" ry="5" transform="rotate(-15 180 430)" />
        </g>

        {/* Star anise scattered */}
        <g fill="#7A3818" stroke="#3D1A0A" strokeWidth="0.4">
          <g transform="translate(110 380)">
            <path d="M0 -14 L3 -5 L13 -5 L5 1 L9 12 L0 5 L-9 12 L-5 1 L-13 -5 L-3 -5 Z" />
          </g>
          <g transform="translate(630 350) rotate(30)">
            <path d="M0 -12 L2.5 -4 L11 -4 L4 1 L8 10 L0 4 L-8 10 L-4 1 L-11 -4 L-2.5 -4 Z" />
          </g>
        </g>

        {/* Crafted with care badge */}
        <g transform="translate(580 110)">
          <circle r="62" fill="rgba(240,232,221,0.05)" stroke="#C4703A" strokeWidth="1" />
          <circle r="56" fill="none" stroke="rgba(196,112,58,0.3)" strokeWidth="0.5" />
          {/* circular text */}
          <defs>
            <path id="badge-circle" d="M 0 -44 A 44 44 0 1 1 -0.1 -44 Z" />
          </defs>
          <text fontFamily="Inter, sans-serif" fontSize="9" letterSpacing="3.5" fill="#D4824A">
            <textPath href="#badge-circle" startOffset="0%">
              CRAFTED WITH CARE • CRAFTED WITH CARE •
            </textPath>
          </text>
          {/* lotus in center */}
          <g stroke="#C4703A" strokeWidth="0.8" fill="none">
            <path d="M0 -16 C-4 -8 -4 -3 0 0 C4 -3 4 -8 0 -16 Z" />
            <path d="M0 16 C-4 8 -4 3 0 0 C4 3 4 8 0 16 Z" />
            <path d="M-16 0 C-8 -4 -3 -4 0 0 C-3 4 -8 4 -16 0 Z" />
            <path d="M16 0 C8 -4 3 -4 0 0 C3 4 8 4 16 0 Z" />
            <circle cx="0" cy="0" r="2" fill="#C4703A" />
          </g>
        </g>
      </svg>
    </div>
  );
}
