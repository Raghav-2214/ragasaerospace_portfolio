// Let the hero and navigation paint before starting the 3D scene.
(() => {
  let started = false;

  function loadScene() {
    if (started) return;
    started = true;
    const script = document.createElement('script');
    script.src = '/js/site.js';
    script.onerror = () => {
      const button = document.querySelector('#enter');
      document.querySelector('#entert').textContent = 'See how it works';
      document.querySelector('#prog').hidden = true;
      button.disabled = false;
      button.onclick = () => document.querySelector('#how').scrollIntoView();
    };
    document.body.append(script);
  }

  function scheduleScene() {
    if ('requestIdleCallback' in window) {
      window.requestIdleCallback(loadScene, { timeout: 350 });
    } else {
      setTimeout(loadScene, 32);
    }
  }

  requestAnimationFrame(() => requestAnimationFrame(scheduleScene));
  // Animation frames can be suspended in background tabs.
  setTimeout(loadScene, 1000);
})();
