(function () {
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('scrolled', window.scrollY > 4); };
  window.addEventListener('scroll', onScroll, { passive: true }); onScroll();

  var btn = document.querySelector('.menu-btn'), links = document.getElementById('nav-links');
  btn.addEventListener('click', function () {
    var open = links.classList.toggle('open');
    btn.setAttribute('aria-expanded', open ? 'true' : 'false');
  });

  var toast = document.querySelector('.toast'), t;
  function say(msg) {
    toast.textContent = msg; toast.classList.add('show');
    clearTimeout(t); t = setTimeout(function () { toast.classList.remove('show'); }, 2200);
  }
  document.addEventListener('click', function (ev) {
    var b = ev.target.closest('[data-cite]');
    if (!b) return;
    var text = b.getAttribute('data-cite');
    var done = function () { say('Citation copied'); };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(done, function () { fallback(text); done(); });
    } else { fallback(text); done(); }
  });
  function fallback(text) {
    var ta = document.createElement('textarea'); ta.value = text; ta.setAttribute('readonly', '');
    ta.style.position = 'fixed'; ta.style.opacity = '0'; document.body.appendChild(ta);
    ta.select(); try { document.execCommand('copy'); } catch (e) {} document.body.removeChild(ta);
  }

  var filters = document.querySelectorAll('.filters button');
  filters.forEach(function (f) {
    f.addEventListener('click', function () {
      var v = f.getAttribute('data-filter');
      filters.forEach(function (o) { o.setAttribute('aria-pressed', o === f ? 'true' : 'false'); });
      var list = document.getElementById('pub-list');
      list.querySelectorAll('.pub').forEach(function (p) {
        var show = v === 'all' || p.dataset.type === v || p.dataset.role === v;
        p.hidden = !show;
      });
      list.querySelectorAll('.year').forEach(function (y) {
        var n = y.nextElementSibling, any = false;
        while (n && !n.classList.contains('year')) { if (!n.hidden) any = true; n = n.nextElementSibling; }
        y.hidden = !any;
      });
    });
  });

  var els = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) { if (en.isIntersecting) { en.target.classList.add('in'); io.unobserve(en.target); } });
    }, { rootMargin: '0px 0px -40px 0px' });
    els.forEach(function (el) { io.observe(el); });
  } else { els.forEach(function (el) { el.classList.add('in'); }); }
})();
