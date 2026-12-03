// My kitchen: falling food photos.
// Every column moves down at the same speed and loops seamlessly: each track holds
// its photos several times over, so after moving half its height it looks identical.
// Heights are measured every frame, so late-loading photos or resizing never break it.
(() => {
  const SECONDS_TO_CROSS_SCREEN = 40;      // bigger = slower
  const STAGGER = [0, 0.4, 0.15, 0.7];     // start offset per column, as part of a loop

  const tracks = [...document.querySelectorAll(".food-track")];
  if (!tracks.length || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  document.documentElement.classList.add("js-food"); // turns off the CSS fallback

  function frame(now) {
    const speed = window.innerHeight / SECONDS_TO_CROSS_SCREEN; // px per second
    tracks.forEach((track, i) => {
      const half = track.offsetHeight / 2;
      if (!half) return;
      const y = (now / 1000 * speed + STAGGER[i % STAGGER.length] * half) % half;
      track.style.transform = `translate3d(0, ${y - half}px, 0)`;
    });
    requestAnimationFrame(frame);
  }
  requestAnimationFrame(frame);
})();
