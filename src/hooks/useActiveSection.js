import { useEffect, useState } from 'react';

// Returns the id of the section currently crossing the middle of the viewport, or null above the first one.
export default function useActiveSection(ids) {
  const [active, setActive] = useState(null);
  const key = ids.join('|');

  useEffect(() => {
    const order = key.split('|');
    const elements = order.map((id) => document.getElementById(id)).filter(Boolean);
    const crossing = new Set();

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) crossing.add(entry.target.id);
          else crossing.delete(entry.target.id);
        });
        // When two sections touch the line at once, the later one wins.
        setActive([...order].reverse().find((id) => crossing.has(id)) ?? null);
      },
      { rootMargin: '-45% 0px -50% 0px' },
    );

    elements.forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, [key]);

  return active;
}
