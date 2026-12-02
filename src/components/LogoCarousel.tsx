import React, { useEffect, useRef } from 'react';

type Logo = { name: string; logo: string; size: string };

type LogoCarouselProps = {
  logos: Logo[];
  /** Auto-scroll speed in pixels per second. */
  speed?: number;
  className?: string;
};

const COPIES = 3;
const RESUME_DELAY_MS = 1500;

/**
 * Single-line logo strip that scrolls on its own in an endless loop and can be
 * dragged with a finger. Auto-scroll pauses while the user interacts and
 * resumes shortly after. Users with reduced motion get a static, swipeable strip.
 */
const LogoCarousel = ({ logos, speed = 100, className = '' }: LogoCarouselProps) => {
  const scrollerRef = useRef<HTMLDivElement>(null);
  const setRef = useRef<HTMLUListElement>(null);

  useEffect(() => {
    const scroller = scrollerRef.current;
    const firstSet = setRef.current;
    if (!scroller || !firstSet) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Width of one copy of the logos; re-measured as images load or the viewport changes.
    let setWidth = firstSet.offsetWidth;
    let position = setWidth;
    let paused = false;
    let resumeTimer: number | undefined;
    let frame = 0;
    let last = performance.now();

    scroller.scrollLeft = position;

    // Keep the scroll position inside the middle copy so the loop never runs out.
    const wrap = () => {
      if (setWidth <= 0) return;
      if (position >= setWidth * 2) position -= setWidth;
      else if (position < setWidth) position += setWidth;
    };

    const tick = (now: number) => {
      const dt = Math.min(now - last, 64) / 1000;
      last = now;
      if (!paused && !reduceMotion && !document.hidden) {
        position += speed * dt;
        wrap();
        scroller.scrollLeft = position;
      }
      frame = requestAnimationFrame(tick);
    };

    const pause = () => {
      paused = true;
      window.clearTimeout(resumeTimer);
    };

    const scheduleResume = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => {
        position = scroller.scrollLeft;
        paused = false;
      }, RESUME_DELAY_MS);
    };

    const onScroll = () => {
      if (!paused) return;
      // Follow the user's drag (including momentum) and wrap seamlessly.
      position = scroller.scrollLeft;
      const before = position;
      wrap();
      if (position !== before) scroller.scrollLeft = position;
      scheduleResume();
    };

    const remeasure = () => {
      const next = firstSet.offsetWidth;
      if (next === setWidth || next <= 0) return;
      const offset = setWidth > 0 ? (position - setWidth) % setWidth : 0;
      setWidth = next;
      position = setWidth + Math.max(0, Math.min(offset, setWidth - 1));
      scroller.scrollLeft = position;
    };
    const resizeObserver = new ResizeObserver(remeasure);
    resizeObserver.observe(firstSet);

    scroller.addEventListener('pointerdown', pause);
    scroller.addEventListener('touchstart', pause, { passive: true });
    scroller.addEventListener('pointerup', scheduleResume);
    scroller.addEventListener('touchend', scheduleResume, { passive: true });
    scroller.addEventListener('scroll', onScroll, { passive: true });
    frame = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
      scroller.removeEventListener('pointerdown', pause);
      scroller.removeEventListener('touchstart', pause);
      scroller.removeEventListener('pointerup', scheduleResume);
      scroller.removeEventListener('touchend', scheduleResume);
      scroller.removeEventListener('scroll', onScroll);
      resizeObserver.disconnect();
    };
  }, [speed]);

  return (
    <div
      ref={scrollerRef}
      role="region"
      aria-label="Companies we have worked with"
      className={`overflow-x-auto overscroll-x-contain [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden ${className}`}
    >
      <div className="flex w-max">
        {Array.from({ length: COPIES }, (_, copy) => (
          <ul
            key={copy}
            ref={copy === 0 ? setRef : undefined}
            aria-hidden={copy !== 1}
            className="flex items-center"
          >
            {logos.map((client) => (
              <li
                key={client.name}
                className="flex h-12 flex-shrink-0 items-center justify-center px-6"
              >
                <img
                  src={client.logo}
                  alt={copy === 1 ? client.name : ''}
                  decoding="async"
                  draggable={false}
                  className={`${client.size} pointer-events-none w-auto max-w-[9rem] select-none object-contain`}
                />
              </li>
            ))}
          </ul>
        ))}
      </div>
    </div>
  );
};

export default LogoCarousel;
