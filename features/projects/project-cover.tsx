import Image from 'next/image';
import type { ReactNode } from 'react';
import type { ProjectCaseStudyMeta } from '@/lib/projects';

// Each static plate is a fragment of the original cover. Only the light
// travelling along its edges needs to be drawn on each frame.
function Light({ children }: { children: ReactNode }) {
  return (
    <svg viewBox="0 0 1560 500" preserveAspectRatio="xMidYMid slice" focusable="false">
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
          <path d="M870 279l148-80v-66l178-96M927 411l107-57 247 133" />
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

function PrismaHunt() {
  return (
    <>
      <Light>
        <g transform="translate(772 250)" className="art-flow" stroke="#adfaff">
          <path pathLength="1620" d="M-225 0a225 225 0 1 1 450 0a225 225 0 1 1-450 0" />
          <path pathLength="1620" d="M265 0a265 265 0 1 0-530 0a265 265 0 1 0 530 0" stroke="#ef9bff" />
        </g>
      </Light>
      <div className="art-top" />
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

function CyberDays() {
  return (
    <>
      <Light>
        <g className="art-flow" stroke="#dcfff2">
          <path pathLength="540" d="M193 488C319 474 388 394 435 311S478 158 556 115Q670 58 832 204" />
          <path pathLength="540" d="M714 395C885 476 1062 453 1104 311S1155 176 1220 122Q1280 72 1393 85" />
        </g>
        <ellipse className="art-signal" cx="714" cy="395" rx="126" ry="36" fill="none" stroke="#acffdd" strokeWidth="3" />
      </Light>
      <div className="art-top">
        <Light>
          <path className="art-glint" stroke="#f1fffa" pathLength="1100"
            d="M650 111C740 95 776 21 909 70L947 275C817 226 780 301 695 309Z" />
        </Light>
      </div>
    </>
  );
}

const illustrations: Partial<Record<string, () => ReactNode>> = {
  prismasec: PrismaSec,
  prismahunt: PrismaHunt,
  kfs: Kernel,
  'journees-cybersecurite-42-perpignan': CyberDays,
};

export function ProjectCover({ project, children }: { project: ProjectCaseStudyMeta; children?: ReactNode }) {
  const Illustration = illustrations[project.slug];
  return (
    <div className={'work-cover work-cover--' + project.slug}>
      {Illustration ? (
        <div className="work-art" aria-hidden="true">
          <Illustration />
        </div>
      ) : (
        <Image
          src={project.coverImage}
          alt={project.coverAlt}
          fill
          sizes="(max-width: 767px) calc(100vw - 40px), (max-width: 1363px) 44vw, 584px"
          className={project.coverFit === 'contain' ? 'object-contain' : 'object-cover'}
        />
      )}
      {children}
    </div>
  );
}
