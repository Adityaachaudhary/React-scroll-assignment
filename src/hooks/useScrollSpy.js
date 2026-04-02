import { useState, useEffect, useCallback } from 'react';

/**
 * useScrollSpy - tracks which section is currently in the viewport
 * within a given scroll container.
 *
 * @param {string[]} sectionIds - array of section element IDs
 * @param {React.RefObject} containerRef - ref to the scrollable container
 * @returns {string|null} - id of the currently active section
 */
const useScrollSpy = (sectionIds, containerRef) => {
  const [activeSection, setActiveSection] = useState(null);

  const handleScroll = useCallback(() => {
    const container = containerRef.current;
    if (!container) return;

    const containerTop = container.getBoundingClientRect().top;
    const threshold = 120; // px from top of container to trigger activation

    let current = null;

    for (const id of sectionIds) {
      const el = document.getElementById(id);
      if (!el) continue;

      const rect = el.getBoundingClientRect();
      const relativeTop = rect.top - containerTop;

      if (relativeTop <= threshold) {
        current = id;
      }
    }

    setActiveSection(current);
  }, [sectionIds, containerRef]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    container.addEventListener('scroll', handleScroll, { passive: true });
    handleScroll(); // run on mount

    return () => container.removeEventListener('scroll', handleScroll);
  }, [handleScroll, containerRef]);

  return activeSection;
};

export default useScrollSpy;
