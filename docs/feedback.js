(() => {
  const reducedMotion = matchMedia('(prefers-reduced-motion: reduce)');
  document.addEventListener('click', (event) => {
    if (!event.isTrusted || event.pointerType !== 'touch' || reducedMotion.matches) return;
    const control = event.target instanceof Element && event.target.closest('[data-feedback]');
    if (!control || typeof navigator.vibrate !== 'function') return;
    const disclosure = control.matches('.service-disclosure > summary') ? control.parentElement : null;
    const pulse = disclosure ? (disclosure.open ? 16 : 22) : 10;
    try { navigator.vibrate(pulse); } catch { /* Visual feedback and native actions still work. */ }
  });
})();
