(function () {
  "use strict";

  const IDLE_TIMEOUT = 3 * 60 * 1000;
  const SLIDESHOW_PATH = "/local/slideshow.html";

  if (window.location.pathname === SLIDESHOW_PATH) return;

  let timer = null;

  function resetTimer() {
    clearTimeout(timer);
    timer = setTimeout(function () {
      window.location.href = SLIDESHOW_PATH;
    }, IDLE_TIMEOUT);
  }

  ["pointerdown", "pointermove", "keydown", "scroll", "touchstart"].forEach(
    function (evt) {
      document.addEventListener(evt, resetTimer, { passive: true });
    }
  );

  resetTimer();
})();
