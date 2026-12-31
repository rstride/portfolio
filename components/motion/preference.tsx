// Set the saved preference before the first paint, including on a locale change.
const restoreMotion = `try {
  if (localStorage.getItem('portfolio-motion') === 'off') document.documentElement.dataset.motion = 'off'
} catch {}`;

export function MotionPreference() {
  return <script dangerouslySetInnerHTML={{ __html: restoreMotion }} />;
}
