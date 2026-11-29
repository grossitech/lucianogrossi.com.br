// Efeitos de movimento da home: revelar ao rolar, números que contam,
// linha do tempo que se desenha e brilho que segue o mouse nos cartões.
// Sem JavaScript, ou com "reduzir movimento" ativado, a página fica estática e completa.

(function () {
  var html = document.documentElement;
  var reduzir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  // Brilho que segue o mouse: só com mouse de verdade, e vale mesmo com movimento reduzido
  // (acompanha a mão de quem usa, não se move sozinho).
  if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
    document.querySelectorAll('.contact-card').forEach(function (card) {
      card.addEventListener('pointermove', function (e) {
        var r = card.getBoundingClientRect();
        card.style.setProperty('--mx', (e.clientX - r.left) + 'px');
        card.style.setProperty('--my', (e.clientY - r.top) + 'px');
      });
    });
  }

  if (reduzir || !('IntersectionObserver' in window)) return;
  html.classList.add('js-motion');

  // Proteção: se o navegador não avisar nada em 3 s (aba em segundo plano, por exemplo),
  // mostra tudo de uma vez em vez de deixar conteúdo escondido.
  var avisou = false;
  setTimeout(function () {
    if (avisou) return;
    document.querySelectorAll('.reveal').forEach(function (el) { el.classList.add('is-in'); });
    document.querySelectorAll('.stat-number[data-final]').forEach(function (el) { el.textContent = el.dataset.final; });
  }, 3000);

  // 1. Revelar ao rolar, com cascata dentro de cada grade
  var grupos = [
    ['.section-header', false], ['.section-intro', false], ['.about-text p', true],
    ['.skill-tag', true], ['.contact-card', true], ['.timeline-item', false], ['.stat-item', true]
  ];
  var revelar = new IntersectionObserver(function (entradas) {
    avisou = true;
    entradas.forEach(function (en) {
      if (en.isIntersecting) {
        en.target.classList.add('is-in');
        revelar.unobserve(en.target);
      }
    });
  }, { rootMargin: '0px 0px -8% 0px' });

  grupos.forEach(function (g) {
    document.querySelectorAll(g[0]).forEach(function (el) {
      el.classList.add('reveal');
      if (g[1]) {
        var irmaos = Array.prototype.filter.call(el.parentNode.children, function (x) { return x.matches(g[0]); });
        el.style.transitionDelay = Math.min(irmaos.indexOf(el), 6) * 80 + 'ms';
      }
      // o que já está na tela ao abrir aparece de imediato, sem depender do observador
      if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('is-in');
      else revelar.observe(el);
    });
  });

  // 2. Números que contam até o valor final
  function formatos(txt) {
    var m;
    if ((m = txt.match(/^(\d{1,3}(?:\.\d{3})+)(\D*)$/))) {
      return { fim: +m[1].replace(/\./g, ''), casas: 0, milhar: true, resto: m[2] };
    }
    if ((m = txt.match(/^(\d+)\.(\d+)(\D*)$/))) {
      return { fim: +(m[1] + '.' + m[2]), casas: m[2].length, milhar: false, resto: m[3] };
    }
    if ((m = txt.match(/^(\d+)(\D*)$/))) {
      return { fim: +m[1], casas: 0, milhar: false, resto: m[2] };
    }
    return null;
  }
  function escreve(f, v) {
    var n = f.casas ? v.toFixed(f.casas) : String(Math.round(v));
    if (f.milhar) n = n.replace(/\B(?=(\d{3})+(?!\d))/g, '.');
    return n + f.resto;
  }
  var contar = new IntersectionObserver(function (entradas) {
    avisou = true;
    entradas.forEach(function (en) {
      if (!en.isIntersecting) return;
      contar.unobserve(en.target);
      var el = en.target, f = el._fmt, t0 = null, dur = 1200;
      function passo(t) {
        if (t0 === null) t0 = t;
        var p = Math.min((t - t0) / dur, 1), e = 1 - Math.pow(1 - p, 3);
        el.textContent = escreve(f, f.fim * e);
        if (p < 1) requestAnimationFrame(passo);
        else el.textContent = el.dataset.final;
      }
      requestAnimationFrame(passo);
    });
  }, { threshold: 0.6 });
  document.querySelectorAll('.stat-number').forEach(function (el) {
    var f = formatos(el.textContent.trim());
    if (!f) return;
    el._fmt = f;
    el.dataset.final = el.textContent.trim();
    contar.observe(el); // o número só zera no primeiro quadro da contagem
  });

  // 3. Linha do tempo que se desenha conforme a rolagem
  var linhas = Array.prototype.slice.call(document.querySelectorAll('.timeline'));
  var pendente = false;
  function atualiza() {
    pendente = false;
    var meio = window.innerHeight * 0.6;
    linhas.forEach(function (tl) {
      var r = tl.getBoundingClientRect();
      var p = Math.max(0, Math.min(1, (meio - r.top) / r.height));
      tl.style.setProperty('--progresso', (p * 100).toFixed(1) + '%');
      tl.querySelectorAll('.timeline-item').forEach(function (it) {
        it.classList.toggle('is-lit', it.getBoundingClientRect().top + 24 < meio);
      });
    });
  }
  function agenda() {
    if (!pendente) { pendente = true; requestAnimationFrame(atualiza); }
  }
  window.addEventListener('scroll', agenda, { passive: true });
  window.addEventListener('resize', agenda);
  atualiza();
})();
