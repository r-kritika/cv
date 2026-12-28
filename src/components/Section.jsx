import { useEffect, useRef, useState } from 'react';

export default function Section({ id, title, children }) {
  const contentRef = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    if (visible) return;
    const observer = new IntersectionObserver(
      ([entry]) => entry.isIntersecting && setVisible(true),
      { rootMargin: '0px 0px -40px 0px' },
    );
    observer.observe(contentRef.current);
    return () => observer.disconnect();
  }, [visible]);

  return (
    <section id={id} className="section" aria-labelledby={`${id}-heading`}>
      <h2 id={`${id}-heading`}>{title}</h2>
      <div ref={contentRef} className={visible ? 'reveal is-visible' : 'reveal'}>
        {children}
      </div>
    </section>
  );
}
