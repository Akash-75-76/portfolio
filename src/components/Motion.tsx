'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Runs the page's movement. Nothing here is needed to read the site:
 * - [data-see]  gets data-seen once, when it first comes into view;
 * - [data-loop] gets data-play only while it is on screen, so hidden pictures do not use battery;
 * - --p (page progress), --go (experience line) and --mx/--sy (scenery) follow the visitor.
 * People who ask their device for less motion get the finished page straight away.
 */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    document.documentElement.classList.add('motion');

    const see = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.setAttribute('data-seen', ''); see.unobserve(e.target); }
    }, { rootMargin: '0px 0px -14% 0px' });
    const loop = new IntersectionObserver((entries) => { for (const e of entries) e.target.toggleAttribute('data-play', e.isIntersecting); });
    document.querySelectorAll('[data-see]').forEach((el) => see.observe(el));
    document.querySelectorAll('[data-loop]').forEach((el) => loop.observe(el));

    const ride = document.querySelector<HTMLElement>('.ride');
    const sky = document.querySelector<HTMLElement>('.sky');
    const jobs = document.querySelector<HTMLElement>('.jobs');
    let frame = 0;
    const draw = () => {
      frame = 0;
      const y = scrollY, h = innerHeight;
      ride?.style.setProperty('--p', String(Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - h))));
      if (sky && y < h * 1.2) sky.style.setProperty('--sy', String(Math.round(y)));
      if (jobs) {
        const r = jobs.getBoundingClientRect();
        jobs.style.setProperty('--go', String(Math.min(1, Math.max(0, (h * 0.55 - r.top) / r.height))));
      }
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const point = (e: PointerEvent) => { if (e.pointerType === 'mouse' && scrollY < innerHeight) sky?.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3)); };
    draw();
    addEventListener('scroll', ask, { passive: true });
    addEventListener('resize', ask);
    addEventListener('pointermove', point, { passive: true });
    return () => {
      see.disconnect(); loop.disconnect(); cancelAnimationFrame(frame);
      removeEventListener('scroll', ask); removeEventListener('resize', ask); removeEventListener('pointermove', point);
    };
  }, [path]);
  return null;
}
