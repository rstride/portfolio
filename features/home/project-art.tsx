import type { ReactNode } from 'react';

// Each static plate is a fragment of the original cover. Only the light
// travelling along its edges needs to be drawn on each frame.
function Light({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 1080 500" preserveAspectRatio="xMidYMid slice" focusable="false">
      {children}
    </svg>
  );
}

function PrismaSec() {
  return (
    <>
      <Light>
        <g className="art-flow" stroke="#affaff">
          <path d="M339-1 525 99v137l113 61v81L412 499" />
          <path d="M870 279l148-80v-66l87-47M927 411l107-57 95 51" />
        </g>
      </Light>
      <div className="art-bottom" />
      <div className="art-middle" />
      <div className="art-top">
        <Light>
          <path className="art-glint" stroke="#d7ffff" d="M582 164 785 55 988 164 785 273Z" />
        </Light>
      </div>
    </>
  );
}

function Kernel() {
  return (
    <>
      <Light>
        <g transform="translate(780 272) scale(1 .78) rotate(-35)" className="art-flow" stroke="#ffd99b">
          {[0, 90, 180, 270].map((angle) => (
            <path key={angle} transform={`rotate(${angle})`} d="M-83-181v-77l-37-37v-50M17-181v-76l38-38v-80l82-82M117-181l100-100" />
          ))}
        </g>
      </Light>
      <div className="art-top">
        <Light>
          <g transform="translate(780 272) scale(1 .78) rotate(-35)">
            <rect className="art-glint" x="-110" y="-152" width="262" height="262" rx="9" stroke="#ffe0ad" />
          </g>
        </Light>
      </div>
    </>
  );
}

export function ProjectArt({ slug }: { slug: 'prismasec' | 'kfs' }) {
  return (
    <div className="work-art" aria-hidden="true">
      {slug === 'prismasec' ? <PrismaSec /> : <Kernel />}
    </div>
  );
}
