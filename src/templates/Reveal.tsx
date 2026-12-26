import type { ReactNode } from 'react';
import { useEffect, useRef } from 'react';

type IRevealProps = {
  children: ReactNode;
};

// Fades content in when it first scrolls into view. Content is visible
// by default (no-JS and reduced-motion users see everything); the
// hidden state is only applied by JS right before observing.
const Reveal = (props: IRevealProps) => {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const element = ref.current;
    if (!element) {
      return undefined;
    }
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }
    element.classList.add('reveal-hidden');
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            element.classList.add('reveal-visible');
            observer.disconnect();
          }
        });
      },
      { threshold: 0.12 },
    );
    observer.observe(element);
    return () => observer.disconnect();
  }, []);

  return (
    <div ref={ref} className="reveal">
      {props.children}
    </div>
  );
};

export { Reveal };
