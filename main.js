/* Vrsaranka – main.js */
const SHOW_GOOGLE_RATING = false;
const WEB3FORMS_KEY = 'OVDE_KLJUC';

(() => {
  const d = document, h = d.documentElement, $ = id => d.getElementById(id);
  h.classList.add('js');
  const rm = matchMedia('(prefers-reduced-motion: reduce)').matches;
  let lang = h.lang === 'en' ? 'en' : 'hr';
  const sp = (hr, en) => (lang === 'en' ? en : hr);
  const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');

  /* ---- jezik: HR na /, EN na /en/ ---- */
  function apply(l) {
    d.querySelectorAll('.lang button').forEach(b => b.setAttribute('aria-pressed', b.dataset.l === l));
  }
  d.querySelectorAll('.lang button').forEach(b => b.addEventListener('click', () => {
    if (b.dataset.l === lang) return;
    const f = location.pathname.split('/').pop() || 'index.html';
    location.href = (lang === 'hr' ? 'en/' : '../') + f + location.hash;
  }));

  /* ---- mobilni izbornik ---- */
  const nav = d.querySelector('.nav'), mb = d.querySelector('.menu-btn');
  if (mb) {
    mb.addEventListener('click', () => mb.setAttribute('aria-expanded', nav.classList.toggle('open')));
    d.addEventListener('keydown', e => {
      if (e.key === 'Escape' && nav.classList.contains('open')) { nav.classList.remove('open'); mb.setAttribute('aria-expanded', false); mb.focus(); }
    });
  }

  /* ---- noć: od 20:00 po satu posjetitelja (do 05:00) ---- */
  const hr = new Date().getHours();
  if (hr >= 20 || hr < 5) h.classList.add('night');

  if (SHOW_GOOGLE_RATING) d.querySelectorAll('.rating').forEach(e => (e.hidden = false));

  /* ---- Hlad: parallax 0.85 ---- */
  const lits = [...d.querySelectorAll('.lit')];
  if (!rm && lits.length) {
    let tk = 0;
    const par = () => {
      tk = 0; const vh = innerHeight;
      lits.forEach(s => {
        const r = s.getBoundingClientRect();
        if (r.bottom < 0 || r.top > vh) return;
        const v = Math.max(-100, Math.min(100, (vh / 2 - (r.top + r.height / 2)) * 0.15));
        s.style.setProperty('--sy', v.toFixed(1));
      });
    };
    addEventListener('scroll', () => { if (!tk) tk = requestAnimationFrame(par); }, { passive: true });
    par();
  }

  /* ---- menu.js: izdvojeno + jelovnik ---- */
  const M = window.MENU;
  const norm = s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/đ/g, 'd');
  const price = it => {
    if (!window.SHOW_PRICES || it.price == null) return sp('Cijena na upit', 'Price on request');
    const f = it.price.toFixed(2);
    return sp(f.replace('.', ',') + ' €', '€' + f);
  };
  const sub = it => {
    const p = [it.desc, it.unit].filter(Boolean);
    return p.length ? sp(p.map(x => x.hr).join(' · '), p.map(x => x.en).join(' · ')) : '';
  };
  const feat = $('featured');
  if (M && feat) {
    feat.innerHTML = M.flatMap(c => c.items.map(it => ({ it, c }))).filter(x => x.it.featured).map(({ it, c }) =>
      `<article class="dish"><div class="ph"><img src="${it.img}" width="800" height="600" loading="lazy" decoding="async" alt="${esc(it.name[lang])}" data-i18n="alt" data-hr-alt="${esc(it.name.hr)}" data-en-alt="${esc(it.name.en)}"></div><h3>${sp(it.name.hr, it.name.en)}</h3><p class="muted small">${sub(it) || sp(c.hr, c.en)}</p></article>`
    ).join('');
  }
  const list = $('menu');
  if (M && list) {
    const cats = $('cats');
    cats.innerHTML = M.map(c => `<a href="#${c.id}">${sp(c.hr, c.en)}</a>`).join('');
    list.innerHTML = M.map(c => `<section class="mcat" id="${c.id}" aria-labelledby="h-${c.id}"><h2 id="h-${c.id}">${sp(c.hr, c.en)}</h2><ul>${c.items.map(it =>
      `<li data-t="${it.type}" data-s="${esc(norm(it.name.hr + ' ' + it.name.en))}"><div class="mrow"><span class="mn">${sp(it.name.hr, it.name.en)}</span><span class="dots" aria-hidden="true"></span><span class="mp">${price(it)}</span></div>${sub(it) ? `<p class="md">${sub(it)}</p>` : ''}</li>`
    ).join('')}</ul></section>`).join('');

    const q = $('q'), empty = $('empty');
    let ft = '';
    const run = () => {
      const s = norm(q.value.trim()); let any = 0;
      list.querySelectorAll('.mcat').forEach(sec => {
        let n = 0;
        sec.querySelectorAll('li').forEach(li => {
          const ok = (!ft || li.dataset.t === ft) && (!s || li.dataset.s.includes(s));
          li.hidden = !ok; n += ok;
        });
        sec.hidden = !n; any += n;
        cats.querySelector(`a[href="#${sec.id}"]`).hidden = !n;
      });
      empty.hidden = !!any;
    };
    q.addEventListener('input', run);
    d.querySelectorAll('[data-f]').forEach(b => b.addEventListener('click', () => {
      ft = b.dataset.f;
      d.querySelectorAll('[data-f]').forEach(x => x.setAttribute('aria-pressed', x === b));
      run();
    }));
    if ('IntersectionObserver' in window) {
      const io2 = new IntersectionObserver(es => es.forEach(e => {
        if (!e.isIntersecting) return;
        cats.querySelectorAll('a').forEach(a => {
          const on = a.getAttribute('href') === '#' + e.target.id;
          a.classList.toggle('on', on);
          if (on) cats.scrollLeft = a.offsetLeft - 16;
        });
      }), { rootMargin: '-35% 0px -60% 0px' });
      list.querySelectorAll('.mcat').forEach(s => io2.observe(s));
    }
  }

  /* ---- male animacije: razdjelnik + koraci ---- */
  const anim = d.querySelectorAll('.kocke,.step');
  if (rm || !('IntersectionObserver' in window)) anim.forEach(e => e.classList.add('in'));
  else {
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }), { threshold: 0.25 });
    anim.forEach(e => io.observe(e));
  }

  /* ---- galerija + lightbox ---- */
  const gal = $('gal');
  if (gal) {
    const btns = [...gal.querySelectorAll('button')], lb = $('lb'), li = $('lb-img'), lc = $('lb-cap');
    let vis = btns, cur = 0, opener = null;
    d.querySelectorAll('[data-g]').forEach(b => b.addEventListener('click', () => {
      const c = b.dataset.g;
      d.querySelectorAll('[data-g]').forEach(x => x.setAttribute('aria-pressed', x === b));
      btns.forEach(x => (x.hidden = !!c && x.dataset.cat !== c));
      vis = btns.filter(x => !x.hidden);
    }));
    const show = i => {
      cur = (i + vis.length) % vis.length;
      const im = vis[cur].querySelector('img');
      li.src = im.src; li.alt = im.alt; lc.textContent = im.alt;
    };
    btns.forEach(b => b.addEventListener('click', () => { opener = b; show(vis.indexOf(b)); lb.showModal(); lb.querySelector('.lb-x').focus(); }));
    lb.querySelector('.lb-prev').onclick = () => show(cur - 1);
    lb.querySelector('.lb-next').onclick = () => show(cur + 1);
    lb.querySelector('.lb-x').onclick = () => lb.close();
    lb.addEventListener('close', () => opener && opener.focus());
    lb.addEventListener('click', e => { if (e.target === lb) lb.close(); });
    lb.addEventListener('keydown', e => {
      if (e.key === 'ArrowLeft') show(cur - 1);
      else if (e.key === 'ArrowRight') show(cur + 1);
      else if (e.key === 'Tab') {
        const f = [...lb.querySelectorAll('button')], i = f.indexOf(d.activeElement);
        e.preventDefault();
        f[(i + (e.shiftKey ? -1 : 1) + f.length) % f.length].focus();
      }
    });
    let x0 = null;
    lb.addEventListener('touchstart', e => (x0 = e.touches[0].clientX), { passive: true });
    lb.addEventListener('touchend', e => {
      if (x0 == null) return;
      const dx = e.changedTouches[0].clientX - x0;
      if (Math.abs(dx) > 40) show(cur + (dx < 0 ? 1 : -1));
      x0 = null;
    });
  }

  /* ---- rezervacija ---- */
  const form = $('res');
  if (form) {
    const date = $('r-date'), now = new Date();
    date.min = new Date(now - now.getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
    const g = $('r-guests'), big = $('r-big');
    const setG = v => { v = Math.max(1, Math.min(20, Math.round(v) || 1)); g.value = v; big.hidden = v < 10; };
    $('g-minus').onclick = () => setG(+g.value - 1);
    $('g-plus').onclick = () => setG(+g.value + 1);
    g.addEventListener('change', () => setG(+g.value));
    const MSG = {
      name: ['Upišite ime.', 'Please enter your name.'],
      phone: ['Upišite broj telefona.', 'Please enter a phone number.'],
      email: ['Provjerite e-mail adresu.', 'Please check the e-mail address.'],
      date: ['Odaberite datum.', 'Please choose a date.'],
      time: ['Odaberite vrijeme.', 'Please choose a time.']
    };
    form.addEventListener('submit', async e => {
      e.preventDefault();
      const fd = new FormData(form), v = k => (fd.get(k) || '').toString().trim();
      const ok = {
        name: v('name').length > 1,
        phone: /^\+?[\d\s/().-]{6,}$/.test(v('phone')),
        email: !v('email') || /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v('email')),
        date: !!v('date') && v('date') >= date.min,
        time: !!v('time')
      };
      let first = null;
      for (const k in ok) {
        const bad = !ok[k], inp = k === 'time' ? form.querySelector('[name=time]') : form.elements[k];
        $('e-' + k).innerHTML = bad ? sp(...MSG[k]) : '';
        if (k !== 'time') inp.setAttribute('aria-invalid', bad);
        if (bad && !first) first = inp;
      }
      if (first) return first.focus();
      if (form.elements.botcheck.checked) return;

      const btn = form.querySelector('[type=submit]'), okBox = $('r-ok'), failBox = $('r-fail');
      okBox.hidden = failBox.hidden = true; btn.disabled = true;
      const [y, m, dd] = v('date').split('-'), dt = `${+dd}. ${+m}. ${y}.`, n = +v('guests');
      try {
        const r = await fetch('https://api.web3forms.com/submit', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify({
            access_key: WEB3FORMS_KEY,
            subject: `Rezervacija – Vrsaranka – ${dt} – ${n} ${n >= 2 && n <= 4 ? 'osobe' : 'osoba'}`,
            from_name: 'Vrsaranka web',
            ime: v('name'), telefon: v('phone'), email: v('email') || '-',
            datum: dt, vrijeme: v('time'), osobe: n, mjesto: v('area'), napomena: v('note') || '-', jezik: lang
          })
        });
        const j = await r.json();
        if (j.success !== true) throw new Error('fail');
        form.reset(); setG(2); okBox.hidden = false; okBox.focus();
      } catch (_) {
        failBox.hidden = false; failBox.focus();
      }
      btn.disabled = false;
    });
  }

  apply(lang);
  if (window.lucide) lucide.createIcons({ attrs: { 'aria-hidden': 'true' } });
})();
