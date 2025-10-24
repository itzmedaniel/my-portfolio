import { useRef, useState, useEffect } from "react";

// Minimal hook: returns [ref, visibleBoolean]
export default function useScrollFadeIn(options = { threshold: 0.15, root: null, rootMargin: "0px" }) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const [entry] = entries;
        if (entry.isIntersecting) {
          setVisible(true);
          observer.unobserve(node);
        }
      },
      options
    );

    observer.observe(node);

    return () => observer.disconnect();
  }, [ref, options]);

  return [ref, visible];
}
