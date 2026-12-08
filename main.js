(function () {
  var KEY = 'chavez-lang';
  var btn = document.getElementById('lang');
  function setLang(l) {
    document.documentElement.lang = l;
    document.querySelectorAll('[data-' + l + ']').forEach(function (el) {
      el.innerHTML = el.getAttribute('data-' + l);
    });
    btn.textContent = l === 'en' ? 'ES' : 'EN';
    try { localStorage.setItem(KEY, l); } catch (e) {}
  }
  var saved = null;
  try { saved = localStorage.getItem(KEY); } catch (e) {}
  var start = saved || ((navigator.language || 'en').toLowerCase().indexOf('es') === 0 ? 'es' : 'en');
  if (start === 'es') setLang('es');
  btn.addEventListener('click', function () {
    setLang(document.documentElement.lang === 'es' ? 'en' : 'es');
  });

  // Mobile menu
  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.menu');
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });

  var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Hero slider (Ken Burns zoom via CSS)
  var slides = document.querySelectorAll('.hs');
  if (slides.length > 1) {
    var dots = document.querySelectorAll('.hero-dots span'), cur = 0;
    setInterval(function () {
      slides[cur].classList.remove('on'); dots[cur].classList.remove('on');
      cur = (cur + 1) % slides.length;
      slides[cur].classList.add('on'); dots[cur].classList.add('on');
    }, 6500);
  }

  // Carousels (scroll-snap, arrows, dots, autoplay)
  document.querySelectorAll('.carousel').forEach(function (car) {
    var track = car.querySelector('.car-track');
    var items = track.children;
    var dotsBox = car.querySelector('.car-dots');
    var centered = car.classList.contains('work-car');
    var idx = 0;
    for (var i = 0; i < items.length; i++) {
      var d = document.createElement('span');
      d.setAttribute('aria-hidden', 'true');
      (function (n) { d.addEventListener('click', function () { go(n); }); })(i);
      dotsBox.appendChild(d);
    }
    function go(n) {
      idx = (n + items.length) % items.length;
      var it = items[idx];
      var left = centered ? it.offsetLeft - (track.clientWidth - it.clientWidth) / 2 : it.offsetLeft - items[0].offsetLeft;
      track.scrollTo({ left: left, behavior: 'smooth' });
      mark();
    }
    function mark() {
      [].forEach.call(dotsBox.children, function (d, k) { d.classList.toggle('on', k === idx); });
    }
    var t;
    track.addEventListener('scroll', function () {
      clearTimeout(t);
      t = setTimeout(function () {
        var ref = centered ? track.scrollLeft + track.clientWidth / 2 : track.scrollLeft + items[0].offsetLeft;
        var best = 0, bd = 1e9;
        for (var k = 0; k < items.length; k++) {
          var c = centered ? items[k].offsetLeft + items[k].clientWidth / 2 : items[k].offsetLeft;
          var dd = Math.abs(c - ref);
          if (dd < bd) { bd = dd; best = k; }
        }
        idx = best; mark();
      }, 150);
    });
    car.querySelector('.car-prev').addEventListener('click', function () { go(idx - 1); });
    car.querySelector('.car-next').addEventListener('click', function () { go(idx + 1); });
    mark();
    var ms = +car.getAttribute('data-autoplay'), paused = false;
    car.addEventListener('mouseenter', function () { paused = true; });
    car.addEventListener('mouseleave', function () { paused = false; });
    car.addEventListener('touchstart', function () { paused = true; }, { passive: true });
    if (ms && !reduce) setInterval(function () {
      if (paused || document.hidden) return;
      var atEnd = track.scrollLeft + track.clientWidth >= track.scrollWidth - 4;
      go(atEnd && !centered ? 0 : idx + 1);
    }, ms);
  });

  // Lightbox for work slides and project grid
  document.querySelectorAll('.ws, .pg').forEach(function (fig) {
    fig.addEventListener('click', function () {
      var box = document.createElement('div');
      box.className = 'lightbox';
      box.innerHTML = '<img src="' + fig.querySelector('img').src + '" alt="">';
      box.addEventListener('click', function () { box.remove(); });
      document.body.appendChild(box);
    });
  });

  // Project filters
  document.querySelectorAll('.flt').forEach(function (b) {
    b.addEventListener('click', function () {
      document.querySelectorAll('.flt').forEach(function (x) { x.classList.toggle('on', x === b); });
      var f = b.getAttribute('data-f');
      document.querySelectorAll('.pg').forEach(function (p) {
        p.classList.toggle('hide', f !== 'all' && p.getAttribute('data-cat') !== f);
      });
    });
  });

  // Scroll reveal
  var rev = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && !reduce) {
    var io = new IntersectionObserver(function (es) {
      es.forEach(function (e) { if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); } });
    }, { threshold: 0.12 });
    rev.forEach(function (el) { io.observe(el); });
  } else rev.forEach(function (el) { el.classList.add('in'); });

  // Quote form -> email
  var form = document.getElementById('quote');
  if (form) form.addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var body = 'Name: ' + f.name.value + '\nPhone: ' + f.phone.value +
      '\nService: ' + f.service.value + '\n\n' + f.details.value;
    location.href = 'mailto:contact@chavezservicesok.com?subject=' +
      encodeURIComponent('Estimate request - ' + f.service.value) +
      '&body=' + encodeURIComponent(body);
  });

  // Meta Pixel events: calls, WhatsApp, Messenger and quote form
  function track(ev, data) { if (window.fbq) fbq('track', ev, data || {}); }
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var h = a.getAttribute('href');
    if (h.indexOf('tel:') === 0) track('Contact', { method: 'phone' });
    else if (h.indexOf('wa.me') > -1) track('Contact', { method: 'whatsapp' });
    else if (h.indexOf('m.me') > -1) track('Contact', { method: 'messenger' });
    else if (h.indexOf('sms:') === 0) track('Contact', { method: 'sms' });
  });
  if (form) form.addEventListener('submit', function () { track('Lead', { content_name: form.service.value }); });

  document.getElementById('y').textContent = new Date().getFullYear();
})();
