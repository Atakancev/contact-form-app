import s from './waitlist.module.css';

const at = (x: number, y: number, d: string) => <path transform={`translate(${x} ${y})`} d={d} />;

/** The game's title screen: its own art and its drawn wordmark, where the A is the road. */
export default function CalmpunkHero() {
  return (
    <>
      <picture className={s.calmArt}>
        <source media="(min-width: 900px)" srcSet="/games/calmpunk/hero-wide.webp" />
        <img src="/games/calmpunk/hero-tall.webp" alt="" width={1024} height={1024} fetchPriority="high" />
      </picture>
      <svg className={s.calmMark} viewBox="-6 -6 418 268" role="img" aria-label="CALMPUNK">
        <g fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round" strokeLinejoin="round">
          {at(0, 0, 'M88.3 17.9A50 50 0 1 0 88.3 82.1')}{at(234, 0, 'M0 0V100H54')}{at(314, 0, 'M0 100V0L46 62L92 0V100')}
          {at(0, 156, 'M0 100V0H42A29 29 0 0 1 42 58H0')}{at(104, 156, 'M0 0V60A40 40 0 0 0 80 60V0')}{at(222, 156, 'M0 100V0L76 100V0')}{at(336, 156, 'M0 0V100M68 0L0 60M24 39L70 100')}
          <path d="M118 100L155 4" stroke="#7fe9f5" /><path d="M204 100L167 4" stroke="#ff9ec4" />
        </g>
      </svg>
    </>
  );
}
