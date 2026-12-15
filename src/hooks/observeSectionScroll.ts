/** Update at most once per frame while a section is near the viewport. */
export function observeSectionScroll(section: HTMLElement, update: (remeasure: boolean) => void, ...sizes: HTMLElement[]) {
  let frame = 0;
  let dirty = true;
  function refresh() {
    dirty = true;
    schedule();
  }
  function schedule() {
    if (frame) return;
    frame = requestAnimationFrame(() => {
      frame = 0;
      update(dirty);
      dirty = false;
    });
  }

  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.isIntersecting) window.addEventListener('scroll', schedule, { passive: true });
    else window.removeEventListener('scroll', schedule);
    refresh();
  }, { rootMargin: '100px 0px' });
  const resize = new ResizeObserver(refresh);
  for (const element of [section, ...sizes]) resize.observe(element);
  visibility.observe(section);
  window.addEventListener('resize', refresh);
  window.addEventListener('pageshow', refresh);
  update(true);
  dirty = false;

  return () => {
    visibility.disconnect();
    resize.disconnect();
    window.removeEventListener('scroll', schedule);
    window.removeEventListener('resize', refresh);
    window.removeEventListener('pageshow', refresh);
    cancelAnimationFrame(frame);
  };
}
