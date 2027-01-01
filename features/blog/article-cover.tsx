import type { ArchivePost } from './archive';

type Scene = 'workspace' | 'access' | 'report';
const covers: Partial<Record<string, Scene>> = {
  'preparer-saas-pentest': 'workspace',
  'autorisation-api-multitenant': 'access',
  'rapport-remediation-retest': 'report',
};

export function ArticleCover({ post }: { post: ArchivePost }) {
  const scene = covers[post.slug] ?? (post.category === 'RESEARCH' ? 'access' : 'workspace');
  return (
    <div className={'work-cover article-cover article-cover--' + scene} aria-hidden="true">
      <svg viewBox="0 0 800 400" preserveAspectRatio="xMidYMid slice" focusable="false">
        <g className="art-flow" stroke="#d3fffe">
          {scene === 'workspace' && <>
            <path d="M0 267H115L190 192H305" />
            <path d="M800 118H697L620 195H505" />
          </>}
          {scene === 'access' && <>
            <path pathLength="1080" d="M119 315a304 105 -23 1 1 562-230 304 105 -23 1 1-562 230" />
            <path pathLength="1080" d="M119 85a304 105 23 1 0 562 230 304 105 23 1 0-562-230" />
          </>}
          {scene === 'report' && <>
            <path d="M-20 240H120L180 180H295" />
            <path d="M820 180H688L628 240H505" />
          </>}
        </g>
      </svg>
      <div className="art-top" />
    </div>
  );
}
