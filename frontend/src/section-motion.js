import { useEffect, useRef } from 'react';

const revealTargets = [
  'main article',
  'main section h2',
  'main section details',
  'main section .shadow-soft',
  '.academy-stats > div > div',
].join(', ');

export function useSectionMotion(routeKey) {
  const site = useRef(null);

  useEffect(() => {
    const root = site.current;
    if (!root || !('IntersectionObserver' in window) || matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    const observed = new WeakSet();
    const observer = new IntersectionObserver(entries => {
      const entering = entries.filter(entry => entry.isIntersecting)
        .map(({ target }) => ({ target, top: target.getBoundingClientRect().top }));
      entering.sort((a, b) => a.top - b.top);
      let order = 0;
      for (const { target, top } of entering) {
        if (top >= 0 && !target.contains(document.activeElement)) {
          target.style.setProperty('--entry-delay', Math.min(order++, 3) * 35 + 'ms');
          target.setAttribute('data-section-enter', '');
        }
        observer.unobserve(target);
      }
    }, { threshold: 0.12 });

    function register() {
      for (const element of root.querySelectorAll(revealTargets)) {
        if (observed.has(element)) continue;
        observed.add(element);
        const parent = element.parentElement?.closest(revealTargets);
        if (parent || element.closest('.academy-hero') || element.getBoundingClientRect().top < innerHeight) continue;
        observer.observe(element);
      }
    }

    register();
    const contentObserver = new MutationObserver(register);
    contentObserver.observe(root, { childList: true, subtree: true });
    return () => {
      observer.disconnect();
      contentObserver.disconnect();
    };
  }, [routeKey]);

  return site;
}
