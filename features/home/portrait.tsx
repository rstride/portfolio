// The guide rings share the original portrait’s coordinates. Keeping the
// moving layers separate lets the browser reuse the clipped photo.
const viewBox = '0 295 1290 1210';

export function Portrait({ alt }: { alt: string }) {
  return (
    <div className="portrait" role="img" aria-label={alt}>
      <div className="portrait-guides" aria-hidden="true">
        <svg viewBox={viewBox}>
          <circle className="portrait-outline" cx="645" cy="952" r="514" pathLength="1" strokeOpacity=".32" strokeWidth="2" />
          <circle className="portrait-ticks" cx="645" cy="952" r="540" strokeDasharray="2 24.1" strokeWidth="14" strokeOpacity=".47" />
          <path className="portrait-axis" d="M26 952h1238M645 332v47M645 1442v59" strokeWidth="2" strokeOpacity=".35" />
          <path d="M142 512h52m-26-26v52m916 733h52m-26-26v52" strokeWidth="5" />
          <path d="M99 943h18v18H99zm1074 0h18v18h-18z" stroke="none" fill="currentColor" />
        </svg>
        <svg viewBox={viewBox} className="portrait-orbit">
          <circle cx="645" cy="952" r="514" pathLength="100" strokeDasharray="6 37 2 55" strokeWidth="5" />
          <circle cx="1159" cy="952" r="11" fill="currentColor" />
          <circle cx="1159" cy="952" r="21" strokeWidth="2" strokeOpacity=".5" />
        </svg>
        <svg viewBox={viewBox} className="portrait-orbit portrait-orbit--outer">
          <circle cx="645" cy="952" r="540" pathLength="100" strokeDasharray="2 3 6 89" strokeWidth="6" />
          <circle cx="1185" cy="952" r="10" fill="currentColor" />
        </svg>
      </div>
      <div className="portrait-field" aria-hidden="true">
        <div className="portrait-grid" />
        <div className="portrait-signal" />
      </div>
      <svg viewBox={viewBox} className="portrait-photo" aria-hidden="true">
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
        </defs>
        <g clipPath="url(#portrait-disc)">
          <image href="/rstride.webp" width="1200" height="1500" clipPath="url(#portrait-outline)" />
        </g>
      </svg>
    </div>
  );
}
