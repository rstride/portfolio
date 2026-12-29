// The clipping paths follow the original 1200 × 1500 portrait. The top of
// the head extends beyond the disc while the lower arc frames the shirt.
export function Portrait({ alt }: { alt: string }) {
  return (
    <svg
      className="portrait"
      viewBox="0 295 1290 1210"
      role="img"
      aria-label={alt}
      focusable="false"
    >
      <defs>
        <clipPath id="portrait-disc">
          <circle cx="645" cy="952" r="477" />
          <rect x="413" y="350" width="460" height="565" />
        </clipPath>
        <clipPath id="portrait-outline">
          <path d="M496 490 Q500 482 489 472 Q477 461 490 446 L499 434
            Q551 420 608 410 Q654 407 690 422 L734 439
            Q777 452 807 503 Q833 550 840 604 Q846 644 846 669
            C877 690 853 752 842 780 Q836 802 820 804
            Q812 861 812 904 L826 891 L876 982 L869 999
            C942 1038 1031 1065 1105 1153 Q1174 1231 1200 1351
            L1200 1500 H105 Q116 1425 159 1334 Q180 1234 228 1188
            Q293 1117 429 1070 L473 1018 L534 974 Q511 941 479 906
            Q451 874 440 788 L439 751 Q445 714 442 677 L446 658
            Q442 599 466 545 Q479 514 496 490 Z" />
        </clipPath>
        <pattern id="portrait-grid" width="65" height="65" patternUnits="userSpaceOnUse">
          <path d="M0 65V0H65" stroke="#fff" strokeWidth="2" opacity=".19" fill="none" />
        </pattern>
        <linearGradient id="portrait-blue" x1="0" y1="0" x2="1" y2="1">
          <stop stopColor="#406eff" />
          <stop offset="1" stopColor="#123ee0" />
        </linearGradient>
      </defs>

      <g fill="none" stroke="currentColor">
        <circle cx="645" cy="952" r="514" strokeOpacity=".32" strokeWidth="2" />
        <circle cx="645" cy="952" r="540" strokeDasharray="2 24.1" strokeWidth="14" strokeOpacity=".47" />
        <path d="M26 952h1238M645 332v47M645 1442v59" strokeWidth="2" strokeOpacity=".35" />
        <path d="M142 512h52m-26-26v52m916 733h52m-26-26v52" strokeWidth="5" />
      </g>
      <g fill="currentColor">
        <circle cx="1095" cy="601" r="12" />
        <circle cx="117" cy="1065" r="10" />
        <path d="M99 943h18v18H99zm1074 0h18v18h-18z" />
      </g>
      <circle cx="645" cy="952" r="477" fill="url(#portrait-blue)" />
      <circle cx="645" cy="952" r="477" fill="url(#portrait-grid)" />
      <g clipPath="url(#portrait-disc)">
        <image
          href="/rstride.webp"
          width="1200"
          height="1500"
          clipPath="url(#portrait-outline)"
          style={{ filter: 'grayscale(1) contrast(1.05) brightness(.93)' }}
        />
      </g>
    </svg>
  );
}
