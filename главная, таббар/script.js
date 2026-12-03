(() => {
  const tabbar = document.querySelector('.tabbar');
  if (!tabbar) return;

  let lastY = window.scrollY;
  let hidden = false;

  window.addEventListener('scroll', () => {
    const y = window.scrollY;
    const delta = y - lastY;

    if (Math.abs(delta) > 8) {
      if (delta > 0 && !hidden) {
        hidden = true;
        tabbar.classList.add('hide');
      } else if (delta < 0 && hidden) {
        hidden = false;
        tabbar.classList.remove('hide');
      }
      lastY = y;
    }
  }, { passive: true });
})();
