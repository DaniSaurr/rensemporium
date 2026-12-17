// looping clips in a page's text (video[data-lazy]) load and play only near the screen, and pause once scrolled away
(function () {
  const vids = document.querySelectorAll("video[data-lazy]");
  if (!vids.length) return;
  if (!("IntersectionObserver" in window)) { vids.forEach(v => { v.autoplay = true; v.play(); }); return; }
  const io = new IntersectionObserver(entries => {
    for (const e of entries) {
      if (e.isIntersecting) e.target.play().catch(() => {});
      else e.target.pause();
    }
  }, { rootMargin: "400px 0px" });
  vids.forEach(v => io.observe(v));
})();
