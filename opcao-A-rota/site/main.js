// Santa Anna · Direção A · Rota
(function () {
  document.documentElement.classList.add('js');

  // header com borda após rolar
  var header = document.querySelector('.site-header');
  var onScroll = function () { header.classList.toggle('is-scrolled', window.scrollY > 8); };
  onScroll();
  window.addEventListener('scroll', onScroll, { passive: true });

  // menu mobile
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('nav');
  btn.addEventListener('click', function () {
    var open = btn.getAttribute('aria-expanded') === 'true';
    btn.setAttribute('aria-expanded', String(!open));
    btn.setAttribute('aria-label', open ? 'Abrir menu' : 'Fechar menu');
    nav.classList.toggle('is-open', !open);
  });
  nav.addEventListener('click', function (e) {
    if (e.target.closest('a')) { btn.setAttribute('aria-expanded', 'false'); nav.classList.remove('is-open'); }
  });

  // reveal ao rolar (com escalonamento entre irmãos)
  var items = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (!en.isIntersecting) return;
        var el = en.target;
        var sibs = Array.prototype.filter.call(el.parentNode.children, function (c) { return c.classList.contains('reveal'); });
        el.style.transitionDelay = Math.min(sibs.indexOf(el), 4) * 80 + 'ms';
        el.classList.add('is-in');
        io.unobserve(el);
      });
    }, { rootMargin: '0px 0px -8% 0px', threshold: 0.08 });
    items.forEach(function (el) { io.observe(el); });
  } else {
    items.forEach(function (el) { el.classList.add('is-in'); });
  }

  // formulário → WhatsApp (o seletor "Falar com" define o número)
  var form = document.getElementById('form-atacado');
  var err = document.getElementById('form-error');
  var sel = document.getElementById('f-atendente');
  var phoneOut = document.getElementById('form-phone');
  var current = function () { return sel.options[sel.selectedIndex]; };
  var syncPhone = function () { var o = current(); phoneOut.textContent = o.getAttribute('data-nome') + ' · ' + o.getAttribute('data-fone'); };
  sel.addEventListener('change', syncPhone);
  syncPhone();
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var nome = form.nome.value.trim();
    var empresa = form.empresa.value.trim();
    var cidade = form.cidade.value.trim();
    var ok = true;
    [form.nome, form.empresa, form.cidade].forEach(function (inp) {
      var bad = !inp.value.trim();
      inp.setAttribute('aria-invalid', bad ? 'true' : 'false');
      if (bad) ok = false;
    });
    if (!ok) {
      err.hidden = false;
      form.querySelector('[aria-invalid="true"]').focus();
      return;
    }
    err.hidden = true;
    var o = current();
    var linhas = Array.prototype.map.call(form.querySelectorAll('input[name="interesse"]:checked'), function (c) { return c.value; });
    var msg = 'Olá, ' + o.getAttribute('data-nome') + '! Vim pelo site da Santa Anna e quero comprar no atacado. Sou ' + nome + ', da ' + empresa + ', em ' + cidade + '.';
    msg += linhas.length ? ' Tenho interesse em: ' + linhas.join(', ') + '. Pode me enviar a tabela e as condições de atacado?' : ' Pode me enviar a tabela e as condições de atacado das linhas?';
    window.open('https://wa.me/' + o.value + '?text=' + encodeURIComponent(msg), '_blank', 'noopener');
  });
})();
