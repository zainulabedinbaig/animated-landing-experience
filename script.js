// Realistic photo story: scroll progress crossfades five real photographs,
// each with a slow cinematic push-in. Transform and opacity only.
(function () {
  var story = document.querySelector('.story');
  var frames = Array.prototype.slice.call(document.querySelectorAll('.frame'));
  var captions = Array.prototype.slice.call(document.querySelectorAll('.caption'));
  var rail = document.getElementById('railFill');
  var stageNo = document.getElementById('stageNo');
  var hint = document.getElementById('scrollHint');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var N = frames.length;

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  function smooth(t) { t = clamp(t); return t * t * (3 - 2 * t); }

  function render(p) {
    // Position in "stage units": 0 .. N-1
    var pos = p * (N - 1);
    frames.forEach(function (frame, i) {
      var d = pos - i;                 // distance from this frame's moment
      var fade = smooth(1 - Math.abs(d) / 0.62);
      var local = clamp(d + 0.5);      // 0 entering, 1 leaving
      var scale = 1.14 - 0.14 * local; // slow push-in, never jumps
      var y = (0.5 - local) * 3.2;     // gentle parallax drift (%)
      frame.style.opacity = fade;
      frame.style.transform = 'scale(' + scale + ') translateY(' + y + '%)';
      frame.style.zIndex = i;
      frame.classList.toggle('is-active', Math.abs(d) < 0.5);
    });
    var idx = Math.round(pos);
    captions.forEach(function (c, i) { c.classList.toggle('is-active', i === idx); });
    stageNo.textContent = '0' + (idx + 1);
    rail.style.height = (p * 100) + '%';
    hint.style.opacity = p > 0.03 ? 0 : 1;
  }

  if (reduced) { render(0); return; }

  var ticking = false, current = 0, target = 0;
  function measure() {
    var rect = story.getBoundingClientRect();
    var total = story.offsetHeight - window.innerHeight;
    target = clamp(-rect.top / total);
  }
  function loop() {
    current += (target - current) * 0.085;   // buttery easing towards scroll
    if (Math.abs(target - current) < 0.0004) current = target;
    render(current);
    if (current !== target) requestAnimationFrame(loop);
    else ticking = false;
  }
  function onScroll() {
    measure();
    if (!ticking) { ticking = true; requestAnimationFrame(loop); }
  }
  window.addEventListener('scroll', onScroll, { passive: true });
  window.addEventListener('resize', onScroll);
  measure(); current = target; render(current);
})();
