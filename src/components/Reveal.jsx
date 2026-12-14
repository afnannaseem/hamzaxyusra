import { useEffect, useRef } from 'react';

// Marks the element with data-inview="true" the first time it scrolls into view.
// The motion itself lives in CSS (.reveal / .reveal-item) so it runs on the compositor.
export function useInView() {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (!('IntersectionObserver' in window)) {
      el.dataset.inview = 'true';
      return;
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          el.dataset.inview = 'true';
          io.disconnect();
        }
      },
      { rootMargin: '0px 0px -10% 0px' },
    );
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return ref;
}

export default function Reveal({ as: Tag = 'div', className = '', group = false, children, ...rest }) {
  const ref = useInView();
  return (
    <Tag ref={ref} className={`${group ? 'reveal-group' : 'reveal'} ${className}`} {...rest}>
      {children}
    </Tag>
  );
}
