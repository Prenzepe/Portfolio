(() => {
  if (matchMedia('(prefers-reduced-motion: reduce)').matches || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      entry.target.classList.add('motion-arrived');
    }
  }, { threshold: 0.12 });
  document.querySelectorAll('main .section, main .work-project').forEach((el) => {
    if (!el.parentElement.closest('main .section')) observer.observe(el);
  });
})();
