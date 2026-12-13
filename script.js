// Scroll-driven product story. Progress 0..1 across the tall .story section
// drives pastry stages, box, ribbon, captions and the progress bar.
(function () {
  var story = document.querySelector('.story');
  var bar = document.getElementById('bar');
  var captions = Array.prototype.slice.call(document.querySelectorAll('.caption'));
  var product = document.getElementById('product');
  var back = document.querySelector('.layer-back');
  var front = document.querySelector('.layer-front');
  var cream = document.querySelector('.cream-layer');
  var choc = document.querySelector('.chocolate');
  var berries = document.querySelector('.berries');
  var boxBase = document.querySelector('.box-base');
  var boxLid = document.querySelector('.box-lid');
  var ribbonV = document.querySelector('.ribbon-v');
  var ribbonH = document.querySelector('.ribbon-h');
  var bow = document.querySelector('.bow');
  var reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  function clamp(v) { return Math.max(0, Math.min(1, v)); }
  // Local progress of p inside [a,b], eased.
  function seg(p, a, b) {
    var t = clamp((p - a) / (b - a));
    return t * t * (3 - 2 * t);
  }

  function render(p) {
    var split = seg(p, 0.14, 0.34);      // layers separate
    var fill = seg(p, 0.30, 0.48);       // pistachio cream appears
    var finish = seg(p, 0.46, 0.62);     // chocolate + berries
    var box = seg(p, 0.62, 0.80);        // gift box rises, lid closes
    var ribbon = seg(p, 0.78, 0.95);     // ribbon + bow

    var settle = 1 - box * 0.55;         // layers come back together in the box
    back.style.transform = 'translateY(' + (-46 * split * settle) + 'px) rotate(' + (-2.5 * split * settle) + 'deg)';
    front.style.transform = 'translateY(' + (30 * split * settle) + 'px)';
    cream.style.opacity = fill;
    cream.style.transform = 'scaleX(' + (0.55 + 0.45 * fill) + ')';
    choc.style.opacity = finish;
    choc.style.transform = 'translateY(' + (-26 * (1 - finish)) + 'px)';
    berries.style.opacity = finish;
    berries.style.transform = 'translateY(' + (-34 * (1 - finish)) + 'px)';

    boxBase.style.opacity = box;
    boxBase.style.transform = 'translateY(' + (40 * (1 - box)) + 'px) scale(' + (0.96 + 0.04 * box) + ')';
    boxLid.style.opacity = seg(p, 0.70, 0.84);
    boxLid.style.transform = 'translateY(' + (-70 * (1 - seg(p, 0.70, 0.84))) + 'px)';
    ribbonV.style.opacity = ribbon;
    ribbonH.style.opacity = ribbon;
    bow.style.opacity = ribbon;
    bow.style.transform = 'translate(-50%,' + (-16 * (1 - ribbon)) + 'px) scale(' + (0.7 + 0.3 * ribbon) + ')';

    product.style.transform = 'translateY(calc(-6vh + ' + (Math.sin(p * Math.PI) * -12) + 'px)) rotate(' + ((p - 0.5) * 2) + 'deg)';
    bar.style.width = (p * 100) + '%';

    var idx = Math.min(captions.length - 1, Math.floor(p * captions.length));
    captions.forEach(function (c, i) { c.classList.toggle('is-active', i === idx); });
  }

  var ticking = false;
  function onScroll() {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(function () {
      var rect = story.getBoundingClientRect();
      var total = story.offsetHeight - window.innerHeight;
      render(clamp(-rect.top / total));
      ticking = false;
    });
  }

  if (reduced) {
    render(1); // final state, no scroll animation
    captions.forEach(function (c, i) { c.classList.toggle('is-active', i === 0); });
  } else {
    window.addEventListener('scroll', onScroll, { passive: true });
    window.addEventListener('resize', onScroll);
    onScroll();
  }

  // Reveal-on-enter for the sections below the story.
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (e) { if (e.isIntersecting) e.target.classList.add('in'); });
  }, { threshold: 0.18 });
  document.querySelectorAll('.reveal').forEach(function (el) { io.observe(el); });
})();
