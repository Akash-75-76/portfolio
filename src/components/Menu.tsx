'use client';
import { useEffect, useRef, type ReactNode } from 'react';
import { List, X } from '@phosphor-icons/react';

/**
 * The menu on phones and tablets. It opens and closes without JavaScript (it is a <details>);
 * this adds closing on a tap outside, on choosing a link, and on Escape.
 */
export function Menu({ children }: { children: ReactNode }) {
  const box = useRef<HTMLDetailsElement>(null);
  useEffect(() => {
    const menu = box.current;
    if (!menu) return;
    const close = () => { menu.open = false; };
    const outside = (e: PointerEvent) => {
      const at = e.target as Element;
      if (menu.open && !(menu.contains(at) && at.closest('nav, summary'))) close();
    };
    const key = (e: KeyboardEvent) => {
      if (e.key !== 'Escape' || !menu.open) return;
      close();
      menu.querySelector('summary')?.focus();
    };
    const choose = (e: MouseEvent) => { if ((e.target as Element).closest('nav a')) close(); };
    document.addEventListener('pointerdown', outside);
    document.addEventListener('keydown', key);
    menu.addEventListener('click', choose);
    return () => {
      document.removeEventListener('pointerdown', outside);
      document.removeEventListener('keydown', key);
      menu.removeEventListener('click', choose);
    };
  }, []);
  return (
    <details className="menu" ref={box}>
      <summary aria-label="Menu"><List className="menu-open" size={26} aria-hidden /><X className="menu-close" size={26} aria-hidden /></summary>
      <nav aria-label="Main">{children}</nav>
    </details>
  );
}
