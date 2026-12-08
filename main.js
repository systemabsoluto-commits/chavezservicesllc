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

  var menuBtn = document.querySelector('.menu-btn');
  var menu = document.querySelector('.menu');
  menuBtn.addEventListener('click', function () {
    var open = menu.classList.toggle('open');
    menuBtn.setAttribute('aria-expanded', open);
  });
  menu.querySelectorAll('a').forEach(function (a) {
    a.addEventListener('click', function () { menu.classList.remove('open'); });
  });

  document.querySelectorAll('.gallery img').forEach(function (img) {
    img.addEventListener('click', function () {
      var box = document.createElement('div');
      box.className = 'lightbox';
      box.innerHTML = '<img src="' + img.src + '" alt="">';
      box.addEventListener('click', function () { box.remove(); });
      document.body.appendChild(box);
    });
  });

  document.getElementById('quote').addEventListener('submit', function (e) {
    e.preventDefault();
    var f = e.target;
    var body = 'Name: ' + f.name.value + '\nPhone: ' + f.phone.value +
      '\nService: ' + f.service.value + '\n\n' + f.details.value;
    location.href = 'mailto:contact@chavezservicesok.com?subject=' +
      encodeURIComponent('Estimate request - ' + f.service.value) +
      '&body=' + encodeURIComponent(body);
  });

  document.getElementById('y').textContent = new Date().getFullYear();
})();
