import { useLayoutEffect, useRef } from 'react';
import profile from '@/data/profile';
import XRef from '@/components/ui/XRef';

const TICKS = [100, 50, 0];
const { performance } = profile;

const SUMMARY = performance
  .map((item) => `${item.label}: ${item.before} before, ${item.after} after`)
  .join('. ');

// Figure 1: before / after bars, indexed to 100. The bars plot themselves once, when the figure
// first comes on screen; without scripting they are simply drawn.
const PerformanceFigure = () => {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const node = ref.current;
    if (!node || !('IntersectionObserver' in window)) return undefined;

    // Already on screen at load: plot straight away, before the first paint.
    const { top, bottom } = node.getBoundingClientRect();
    if (top < window.innerHeight && bottom > 0) {
      node.classList.add('is-plotting');
      return undefined;
    }

    // Off screen: hold the bars at zero until the figure scrolls in.
    node.classList.add('is-armed');
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        node.classList.replace('is-armed', 'is-plotting');
        observer.disconnect();
      },
      { threshold: 0.4 },
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <figure ref={ref}>
      <div className="plot" role="img" aria-label={`Bar chart. ${SUMMARY}.`}>
        <ol className="plot-ticks" aria-hidden="true">
          {TICKS.map((tick) => (
            <li key={tick} style={{ bottom: `${tick}%` }}>
              {tick}
            </li>
          ))}
        </ol>
        <div className="plot-area" aria-hidden="true">
          {performance.map((item, group) => (
            <div key={item.label} className="plot-group">
              {[
                ['plot-before', item.before],
                ['plot-after', item.after],
              ].map(([kind, value], bar) => (
                <div key={kind} className={`plot-bar ${kind}`} style={{ '--h': value, '--i': group * 2 + bar }}>
                  <span className="plot-value">{value}</span>
                </div>
              ))}
            </div>
          ))}
        </div>
      </div>
      <div className="plot-labels" aria-hidden="true">
        {performance.map((item) => (
          <span key={item.label}>{item.label}</span>
        ))}
      </div>
      <figcaption className="mt-4 text-[0.8125rem] leading-normal text-dim">
        Figure 1. Before (hatched) and after (solid), indexed to 100.{' '}
        {performance.map((item, i) => (
          <span key={item.label}>
            {item.label}: <XRef code={item.ref} />
            {i < performance.length - 1 ? '. ' : '.'}
          </span>
        ))}
      </figcaption>
    </figure>
  );
};

export default PerformanceFigure;
