(function () {
  'use strict';
  var track = document.getElementById('home-references');
  if (!track) return;
  var root = track.closest('.references-carousel');
  if (!root) return;
  var controls = root.querySelector('.references-controls');
  var count = root.querySelector('.references-count');
  var prev = root.querySelector('[data-ref-prev]');
  var next = root.querySelector('[data-ref-next]');
  var pause = root.querySelector('[data-ref-pause]');
  var motion = window.matchMedia('(prefers-reduced-motion: reduce)');
  var paused = motion.matches, hover = false, focused = false, touching = false, timer;
  function cards() { return Array.from(track.querySelectorAll('.quote--reference')); }
  function maxScroll() { return Math.max(0, track.scrollWidth - track.clientWidth); }
  function step() { var list = cards(); return list.length > 1 ? list[1].offsetLeft - list[0].offsetLeft : track.clientWidth; }
  function update() {
    var list = cards(), visible = list.filter(function (c) {
      var r = c.getBoundingClientRect(), t = track.getBoundingClientRect();
      return r.left >= t.left - 2 && r.right <= t.right + 2;
    });
    if (visible.length) {
      var a = list.indexOf(visible[0]) + 1, b = list.indexOf(visible[visible.length - 1]) + 1;
      count.textContent = (a === b ? a : a + '–' + b) + ' / ' + list.length;
    }
    controls.hidden = maxScroll() < 2;
  }
  function move(direction) {
    var max = maxScroll(), left = track.scrollLeft, width = step();
    if (max < 2 || width <= 0) return;
    var target = direction > 0 ? (left >= max - 3 ? 0 : Math.min(max, left + width)) : (left <= 3 ? max : Math.max(0, left - width));
    track.scrollTo({left: target, behavior: motion.matches ? 'instant' : 'smooth'});
  }
  function schedule() {
    clearTimeout(timer);
    if (paused || hover || focused || touching || document.hidden || maxScroll() < 2) return;
    timer = setTimeout(function () { move(1); schedule(); }, 4500);
  }
  function setPause(value) {
    paused = value;
    var label = paused ? 'Otomatik kaydırmayı başlat' : 'Otomatik kaydırmayı duraklat';
    pause.setAttribute('aria-label', label); pause.title = label;
    pause.querySelector('svg').innerHTML = paused ? '<path d="m9 5 11 7-11 7z"/>' : '<path d="M9 5v14M15 5v14"/>';
    schedule();
  }
  prev.addEventListener('click', function () { move(-1); schedule(); });
  next.addEventListener('click', function () { move(1); schedule(); });
  pause.addEventListener('click', function () { setPause(!paused); });
  root.addEventListener('mouseenter', function () { hover = true; schedule(); });
  root.addEventListener('mouseleave', function () { hover = false; schedule(); });
  track.addEventListener('focusin', function () { focused = true; schedule(); });
  track.addEventListener('focusout', function () { focused = false; schedule(); });
  track.addEventListener('pointerdown', function () { touching = true; schedule(); });
  window.addEventListener('pointerup', function () { if(touching){touching = false; schedule();} });
  window.addEventListener('pointercancel', function () { if(touching){touching = false; schedule();} });
  track.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') { e.preventDefault(); move(e.key === 'ArrowRight' ? 1 : -1); schedule(); }
  });
  track.addEventListener('scroll', update, {passive:true});
  window.addEventListener('resize', function () { update(); schedule(); });
  document.addEventListener('visibilitychange', schedule);
  if (motion.addEventListener) motion.addEventListener('change', function (e) { if (e.matches) setPause(true); });
  root.classList.add('is-enhanced');
  update(); setPause(paused);
  // Özgeçmiş tek düzenleme kaynağıdır. Ağ hatasında statik kopya kalır.
  if (!window.fetch) return;
  fetch(track.dataset.source, {credentials:'same-origin'}).then(function (r) {
    if (!r.ok) throw Error('CV'); return r.text();
  }).then(function (html) {
    var doc = new DOMParser().parseFromString(html, 'text/html');
    var rows = Array.from(doc.querySelectorAll('#referanslar figcaption')).map(function (f) {
      var b = f.querySelector('b'), small = f.querySelector('small');
      if (!b || !small) return null;
      var parts = small.textContent.trim().split(', ');
      return [b.textContent.trim(), parts.shift(), parts.join(', ')];
    }).filter(function (r) { return r && r[0]; });
    if (!rows.length) return;
    var fragment = document.createDocumentFragment();
    rows.forEach(function (r) {
      var card = document.createElement('div'); card.className = 'quote quote--reference'; card.setAttribute('role','listitem');
      ['b','small','small'].forEach(function (tag,i) {
        var e = document.createElement(tag); if (i) e.className = i === 1 ? 'quote__title' : 'quote__company';
        e.textContent = r[i]; if (r[i]) card.appendChild(e);
      }); fragment.appendChild(card);
    });
    track.replaceChildren(fragment); update(); schedule();
  }).catch(function () { /* Statik özgeçmiş kopyası görünür kalır. */ });
}());
