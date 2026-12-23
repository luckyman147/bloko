/** The Bloko mark: an isometric block with a B on its face and a pipe dripping packets. */
export function Logo({ size = 40 }: { size?: number }) {
  return (
    <svg width={size} height={(size * 68) / 64} viewBox="0 0 64 68" aria-hidden className="logo-mark">
      <polygon points="14,64 38,62 60,50 36,56" fill="#0b0b0f" />
      <polygon points="10,16 34,8 56,14 32,22" fill="#ffe27a" stroke="#0b0b0f" strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="10,16 32,22 32,56 10,50" fill="#56b8ff" stroke="#0b0b0f" strokeWidth="3.5" strokeLinejoin="round" />
      <polygon points="32,22 56,14 56,48 32,56" fill="#ffffff" stroke="#0b0b0f" strokeWidth="3.5" strokeLinejoin="round" />
      <g transform="translate(44 35) skewY(-18)">
        <path
          d="M-7 -12 V12 M-7 -12 H1 A5 5 0 0 1 1 -1 H-7 M-7 -1 H3 A5.5 5.5 0 0 1 3 12 H-7"
          fill="none"
          stroke="#0b0b0f"
          strokeWidth="4.2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </g>
      <path d="M22 40 H10 Q5 40 5 45 V54" fill="none" stroke="#0b0b0f" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round" />
      <path d="M22 40 H10 Q5 40 5 45 V54" fill="none" stroke="#dff0ff" strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
      <circle cx="14" cy="40" r="2" fill="#ffe27a" />
      <circle cx="5" cy="60" r="2.6" fill="#ffe27a" stroke="#0b0b0f" strokeWidth="1.5" />
    </svg>
  )
}
