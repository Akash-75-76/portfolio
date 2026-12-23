'use client';
import { useEffect } from 'react';
import { usePathname } from 'next/navigation';

/**
 * Runs the page's movement and the status bar. Nothing here is needed to read the site:
 * - [data-see]  gets data-seen once, when it first comes into view;
 * - [data-loop] gets data-play only while it is on screen, so hidden pictures do not use battery;
 * - --p (page progress), --go (experience line) and --mx (code shapes) follow the visitor.
 * People who ask their device for less motion get the finished page straight away.
 */
export function Motion() {
  const path = usePathname();
  useEffect(() => {
    const moving = !matchMedia('(prefers-reduced-motion: reduce)').matches;
    const see = new IntersectionObserver((entries) => {
      for (const e of entries) if (e.isIntersecting || e.boundingClientRect.top < 0) { e.target.setAttribute('data-seen', ''); see.unobserve(e.target); }
    }, { rootMargin: '0px 0px -14% 0px' });
    const loop = new IntersectionObserver((entries) => { for (const e of entries) e.target.toggleAttribute('data-play', e.isIntersecting); });
    if (moving) {
      document.documentElement.classList.add('motion');
      document.querySelectorAll('[data-see]').forEach((el) => see.observe(el));
      document.querySelectorAll('[data-loop]').forEach((el) => loop.observe(el));
    }

    const bar = document.querySelector<HTMLElement>('.status-bar');
    const file = bar?.querySelector<HTMLElement>('[data-file]');
    const percent = bar?.querySelector<HTMLElement>('[data-percent]');
    const jobs = document.querySelector<HTMLElement>('.jobs');
    const hero = document.querySelector<HTMLElement>('.hero');
    const tabs = [...document.querySelectorAll<HTMLElement>('.top [data-tab]')];
    const parts = [...document.querySelectorAll<HTMLElement>('main section[id]')];
    let frame = 0;
    const draw = () => {
      frame = 0;
      const y = scrollY, h = innerHeight;
      const p = Math.min(1, y / Math.max(1, document.documentElement.scrollHeight - h));
      bar?.style.setProperty('--p', p.toFixed(4));
      if (percent) percent.textContent = `${Math.round(p * 100)}%`;
      const here = parts.filter((el) => el.getBoundingClientRect().top < h * 0.4).at(-1)?.id;
      const tab = tabs.find((t) => t.dataset.tab === here);
      for (const t of tabs) t.toggleAttribute('data-on', t.dataset.tab === here);
      if (file) file.textContent = path === '/' ? tab?.textContent ?? 'akash.ts' : `${path.slice(1)}.md`;
      if (jobs) {
        const r = jobs.getBoundingClientRect();
        jobs.style.setProperty('--go', String(Math.min(1, Math.max(0, (h * 0.55 - r.top) / r.height))));
      }
    };
    const ask = () => { frame ||= requestAnimationFrame(draw); };
    const point = (e: PointerEvent) => { if (moving && e.pointerType === 'mouse' && scrollY < innerHeight) hero?.style.setProperty('--mx', (e.clientX / innerWidth - 0.5).toFixed(3)); };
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
