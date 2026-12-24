import Image from 'next/image';
import s from './waitlist.module.css';

/** The game's night poster and its one-line wordmark, where the A is the road. */
export default function CalmpunkHero() {
  return (
    <>
      <picture className={s.calmArt}>
        <source media="(min-width: 900px)" srcSet="/games/calmpunk/hero-wide.webp" />
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/games/calmpunk/hero-tall.webp" alt="" width={862} height={1000} fetchPriority="high" />
      </picture>
      <Image className={s.calmMark} src="/games/calmpunk/logo.webp" alt="CALMPUNK" width={1000} height={132} priority />
    </>
  );
}
