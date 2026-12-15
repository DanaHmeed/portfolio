// Decide before first paint. Dismissal and the watchdog also work before hydration.
export const introBootstrap = `(() => {
  try {
    if (sessionStorage.getItem('portfolio-intro')) return;
    sessionStorage.setItem('portfolio-intro','1');
    const motion = matchMedia('(prefers-reduced-motion: reduce)');
    if (location.pathname !== '/' || location.hash || motion.matches) return;
    const root = document.documentElement;
    const controller = new AbortController();
    const options = {signal: controller.signal};
    function finish() {
      clearTimeout(timer);
      controller.abort();
      delete root.dataset.intro;
      window.dispatchEvent(new Event('intro-end'));
    }
    const timer = setTimeout(finish, 6500);
    for (const event of ['pagehide','hashchange','popstate'])
      window.addEventListener(event,finish,options);
    motion.addEventListener('change',finish,options);
    document.addEventListener('keydown',e => { if(e.key === 'Escape') finish() },options);
    document.addEventListener('click',e => { if(e.target.closest('[data-skip]')) finish() },options);
    document.addEventListener('animationend',e => { if(e.animationName === 'intro-exit') finish() },options);
    root.dataset.intro = 'playing';
  } catch {}
})();`;


