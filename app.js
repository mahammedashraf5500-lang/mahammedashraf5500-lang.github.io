(function () {
  var glow = document.querySelector('.ma-glow');
  if (!glow) return;
  var fine = window.matchMedia('(hover: hover) and (pointer: fine)');
  var calm = window.matchMedia('(prefers-reduced-motion: reduce)');
  if (!fine.matches || calm.matches) return;

  var frame = 0;
  var x = 0;
  var y = 0;

  function draw() {
    frame = 0;
    glow.style.transform = 'translate3d(' + (x - 280) + 'px,' + (y - 280) + 'px,0)';
  }

  window.addEventListener('pointermove', function (event) {
    x = event.clientX;
    y = event.clientY + window.scrollY;
    glow.style.opacity = '1';
    if (!frame) frame = window.requestAnimationFrame(draw);
  }, { passive: true });

  window.addEventListener('pointerleave', function () { glow.style.opacity = '0'; });
})();
