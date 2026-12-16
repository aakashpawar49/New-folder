import { useLayoutEffect, useRef } from 'react';

// Sets one line of text to the exact width of its container, whatever the font or viewport.
// `initial` is a first guess in cqw (font size as a share of the container width) used before the
// text is measured, so the line does not jump when the script runs.
const FitText = ({ children, className = '', initial }) => {
  const outer = useRef(null);
  const inner = useRef(null);

  useLayoutEffect(() => {
    const box = outer.current;
    const text = inner.current;
    if (!box || !text) return undefined;

    let fittedWidth = 0;
    const fit = (force) => {
      const available = box.clientWidth;
      if (!available || (!force && available === fittedWidth)) return;
      text.style.fontSize = '100px';
      const natural = text.getBoundingClientRect().width;
      if (!natural) return;
      text.style.fontSize = `${(available / natural) * 100}px`;
      fittedWidth = available;
    };
    const refit = () => fit(true);

    fit(true);
    const observer = new ResizeObserver(() => fit(false));
    observer.observe(box);
    // The web font changes the natural width when it arrives.
    document.fonts?.addEventListener?.('loadingdone', refit);
    document.fonts?.ready.then(refit);

    return () => {
      observer.disconnect();
      document.fonts?.removeEventListener?.('loadingdone', refit);
    };
  }, [children]);

  return (
    <span ref={outer} className="block [container-type:inline-size]">
      <span
        ref={inner}
        className={`inline-block whitespace-nowrap ${className}`}
        style={initial ? { fontSize: `${initial}cqw` } : undefined}
      >
        {children}
      </span>
    </span>
  );
};

export default FitText;
