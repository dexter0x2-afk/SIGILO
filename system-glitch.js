(() => {
  const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const targets = [...document.querySelectorAll('h1, .terminal-path, .system-state, .section-code')];

  targets.forEach((target) => {
    target.classList.add('glitch-target');
    target.dataset.glitchText = target.textContent.trim();
  });

  if (reducedMotion) return;

  function scheduleFailure() {
    const delay = 6500 + Math.random() * 7500;
    window.setTimeout(() => {
      const target = targets[Math.floor(Math.random() * targets.length)];
      document.body.classList.add('signal-glitch');
      if (target) target.classList.add('active-glitch');
      window.setTimeout(() => {
        document.body.classList.remove('signal-glitch');
        if (target) target.classList.remove('active-glitch');
      }, 260);
      scheduleFailure();
    }, delay);
  }

  scheduleFailure();
})();
