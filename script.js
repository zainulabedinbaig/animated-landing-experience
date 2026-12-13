// One product centre stage, transformed by scroll in seven stages:
// whole -> splits -> pistachio inside -> chocolate -> berries/gold -> box -> ribbon.
(function () {
  var story = document.getElementById('story');
  var stage = document.getElementById('stage');
  var captions = Array.prototype.slice.call(document.querySelectorAll('.caption'));
  var stageNo = document.getElementById('stageNo');
  var rail = document.getElementById('railFill');
  var hint = document.getElementById('scrollHint');
  if (!story || !stage) return;
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function seg(p, a, b) {
    var t = (p - a) / (b - a);
    t = Math.max(0, Math.min(1, t));
    return t * t * (3 - 2 * t); // smoothstep
  }
  function set(name, v) { stage.style.setProperty(name, v.toFixed(4)); }

  var target = 0, current = 0, raf = null;
  function measure() {
    var r = story.getBoundingClientRect();
    var total = story.offsetHeight - window.innerHeight;
    target = total > 0 ? Math.max(0, Math.min(1, -r.top / total)) : 0;
    if (!raf) raf = requestAnimationFrame(tick);
  }
  function render(p) {
    set('--split', seg(p, 0.13, 0.30));
    set('--creamP', seg(p, 0.31, 0.46));
    set('--choc', seg(p, 0.47, 0.61));
    set('--berry', seg(p, 0.62, 0.73));
    set('--box', seg(p, 0.74, 0.87));
    set('--ribbon', seg(p, 0.875, 0.985));
    set('--zoom', 1 + seg(p, 0, 0.13) * 0.05 - seg(p, 0.74, 0.9) * 0.07);
    var idx = Math.min(6, Math.floor(p * 7));
    captions.forEach(function (c, i) { c.classList.toggle('is-active', i === idx); });
    if (stageNo) stageNo.textContent = '0' + (idx + 1);
    if (rail) rail.style.transform = 'scaleY(' + p + ')';
    if (hint) hint.style.opacity = p > 0.03 ? '0' : '1';
  }
  function tick() {
    current += (target - current) * 0.085;
    if (Math.abs(target - current) < 0.0004) current = target;
    render(current);
    raf = current !== target ? requestAnimationFrame(tick) : null;
  }
  if (reduced) { render(1); return; }
  window.addEventListener('scroll', measure, { passive: true });
  window.addEventListener('resize', measure);
  measure();
})();
