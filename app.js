(() => {
  'use strict';

  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

  /* ---------- hero reveal (no intro animation) ---------- */
  const canvas = null;

  document.body.classList.remove('no-scroll');
  $('#heroTitle')?.classList.add('hero__title--in');

  const timers = [];
  const later = (fn, ms) => timers.push(setTimeout(fn, ms));
  const clearTimers = () => {
    while (timers.length) clearTimeout(timers.pop());
  };

  const ctx = canvas && canvas.getContext ? canvas.getContext('2d') : null;
  const particles = [];
  let fxW = 0;
  let fxH = 0;
  let fxDpr = 1;
  let fxRaf = 0;
  let fxLast = 0;

  const rnd = (a, b) => a + Math.random() * (b - a);

  const sizeFx = () => {
    if (!ctx) return false;
    const rect = canvas.getBoundingClientRect();
    if (!rect.width || !rect.height) return false;
    const dpr = Math.min(2, window.devicePixelRatio || 1);
    if (rect.width !== fxW || rect.height !== fxH || dpr !== fxDpr) {
      fxW = rect.width;
      fxH = rect.height;
      fxDpr = dpr;
      canvas.width = Math.round(fxW * dpr);
      canvas.height = Math.round(fxH * dpr);
    }
    return true;
  };

  const fxStep = (now) => {
    const dt = Math.min(0.034, Math.max(0.008, (now - fxLast) / 1000));
    fxLast = now;
    ctx.setTransform(fxDpr, 0, 0, fxDpr, 0, 0);
    ctx.clearRect(0, 0, fxW, fxH);
    let alive = false;
    for (let i = particles.length - 1; i >= 0; i -= 1) {
      const pt = particles[i];
      pt.ttl -= dt;
      if (pt.ttl <= 0) {
        particles.splice(i, 1);
        continue;
      }
      const damp = Math.max(0, 1 - pt.drag * dt);
      pt.vx *= damp;
      pt.vy = pt.vy * damp + pt.g * dt;
      pt.x += pt.vx * dt;
      pt.y += pt.vy * dt;
      pt.angle += pt.spin * dt;
      ctx.globalAlpha = Math.min(1, pt.ttl * 2.4);
      ctx.strokeStyle = pt.color;
      ctx.fillStyle = pt.color;
      if (pt.kind === 'spark') {
        ctx.lineWidth = pt.size;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x - pt.vx * 0.02, pt.y - pt.vy * 0.02);
        ctx.stroke();
      } else if (pt.kind === 'shard') {
        ctx.lineWidth = 1.6;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(pt.x, pt.y);
        ctx.lineTo(pt.x + Math.cos(pt.angle) * pt.size * 2, pt.y + Math.sin(pt.angle) * pt.size * 2);
        ctx.stroke();
      } else {
        ctx.save();
        ctx.translate(pt.x, pt.y);
        ctx.rotate(pt.angle);
        ctx.fillRect(-pt.size / 2, -pt.size / 5, pt.size, pt.size * 0.44);
        ctx.restore();
      }
      alive = true;
    }
    ctx.globalAlpha = 1;
    if (alive) {
      fxRaf = requestAnimationFrame(fxStep);
    } else {
      fxRaf = 0;
      ctx.clearRect(0, 0, fxW, fxH);
    }
  };

  const burst = (opts) => {
    const n = opts && opts.n ? opts.n : 16;
    const power = opts && opts.power ? opts.power : 1;
    const kinds = (opts && opts.kinds) || ['spark'];
    if (!sizeFx()) return;
    const ox = fxW * 0.5;
    const oy = fxH * 0.715;
    for (let i = 0; i < n; i += 1) {
      if (particles.length > 240) particles.shift();
      const kind = kinds[i % kinds.length];
      const angle = -Math.PI / 2 + rnd(-1.3, 1.3);
      const speed = rnd(70, 240) * power;
      particles.push({
        kind,
        x: ox + rnd(-7, 7),
        y: oy + rnd(-5, 5),
        vx: Math.cos(angle) * speed,
        vy: Math.sin(angle) * speed,
        g: kind === 'spark' ? 240 : 340,
        drag: kind === 'spark' ? 1.7 : 0.8,
        ttl: kind === 'spark' ? rnd(0.32, 0.75) : rnd(0.9, 1.5),
        size: kind === 'spark' ? rnd(0.9, 1.8) : rnd(4, 7),
        spin: rnd(-9, 9),
        angle: rnd(0, Math.PI * 2),
        color: kind === 'shard' ? '#c9d4de' : ['#f8e8c2', '#e4ca92', '#d3b06a', '#fff6e0'][i % 4],
      });
    }
    if (!fxRaf) {
      fxLast = performance.now();
      fxRaf = requestAnimationFrame(fxStep);
    }
  };

  const brand = document.querySelector('.header__brand');
  if (brand) {
    brand.addEventListener('click', () => {
      if (window.scrollY > 0) window.scrollTo({ top: 0, behavior: 'smooth' });
    });
  }

  /* ---------- custom cursor ---------- */
  const cursor = $('#cursor');
  const ring = $('#cursorRing');
  const fine = window.matchMedia('(hover: hover) and (pointer: fine)').matches;

  if (fine && !reduceMotion) {
    let mx = -100, my = -100, rx = -100, ry = -100;
    window.addEventListener('pointermove', (e) => {
      mx = e.clientX; my = e.clientY;
      cursor.style.transform = `translate(${mx - 4}px, ${my - 4}px)`;
    }, { passive: true });

    const loop = () => {
      rx += (mx - rx) * 0.14;
      ry += (my - ry) * 0.14;
      const half = ring.classList.contains('cursor-ring--hover') ? 32 : 20;
      ring.style.transform = `translate(${rx - half}px, ${ry - half}px)`;
      requestAnimationFrame(loop);
    };
    loop();

    document.addEventListener('pointerover', (e) => {
      if (e.target.closest('a, button, summary, input, textarea')) ring.classList.add('cursor-ring--hover');
    });
    document.addEventListener('pointerout', (e) => {
      if (e.target.closest('a, button, summary, input, textarea')) ring.classList.remove('cursor-ring--hover');
    });
  }

  /* ---------- magnetic buttons ---------- */
  if (fine && !reduceMotion) {
    $$('.magnetic').forEach((el) => {
      el.addEventListener('pointermove', (e) => {
        const r = el.getBoundingClientRect();
        const dx = e.clientX - (r.left + r.width / 2);
        const dy = e.clientY - (r.top + r.height / 2);
        el.style.transform = `translate(${dx * 0.12}px, ${dy * 0.18}px)`;
      });
      el.addEventListener('pointerleave', () => {
        el.style.transition = 'transform 0.5s cubic-bezier(0.22,1,0.36,1)';
        el.style.transform = '';
        setTimeout(() => (el.style.transition = ''), 500);
      });
    });
  }

  /* ---------- header state + progress + parallax ---------- */
  const header = $('#header');
  const progress = $('#progress');
  const heroBg = $('#heroBg');
  const heroInner = $('.hero__inner');

  const onScroll = () => {
    const y = window.scrollY;
    header.classList.toggle('header--solid', y > 40);
    const max = document.documentElement.scrollHeight - innerHeight;
    progress.style.transform = `scaleX(${max > 0 ? y / max : 0})`;
    if (!reduceMotion) {
      if (y < innerHeight * 1.2) heroBg.style.setProperty('--parallax', `${y * 0.22}px`);
      if (heroInner) heroInner.style.setProperty('--hero-out', String(Math.min(1, y / (innerHeight * 0.75)).toFixed(3)));
    }
  };
  window.addEventListener('scroll', onScroll, { passive: true });
  onScroll();

  /* ---------- reveals ---------- */
  const io = new IntersectionObserver((entries) => {
    entries.forEach((en, i) => {
      if (en.isIntersecting) {
        en.target.style.transitionDelay = `${Math.min(i * 70, 280)}ms`;
        en.target.classList.add('reveal--in');
        io.unobserve(en.target);
      }
    });
  }, { threshold: 0.14, rootMargin: '0px 0px -40px 0px' });
  $$('.reveal').forEach((el) => io.observe(el));

  /* ---------- scroll scenes: sections light up as they take over the screen ---------- */
  const sceneIo = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      en.target.classList.toggle('section--active', en.isIntersecting);
      if (en.isIntersecting) document.body.dataset.scene = en.target.id || 'hero';
    });
  }, { threshold: 0.35 });
  $$('main section').forEach((s) => sceneIo.observe(s));

  /* ---------- practice accordion ---------- */
  const rows = $$('.prow');
  rows.forEach((row) => {
    const head = $('.prow__head', row);
    head.addEventListener('click', () => {
      const willOpen = row.dataset.open !== 'true';
      rows.forEach((r) => {
        r.dataset.open = 'false';
        $('.prow__head', r).setAttribute('aria-expanded', 'false');
      });
      if (willOpen) {
        row.dataset.open = 'true';
        head.setAttribute('aria-expanded', 'true');
      }
    });
  });

  /* ---------- nav: mobile + scroll spy ---------- */
  const burger = $('#burger');
  const nav = $('#nav');
  burger.addEventListener('click', () => {
    const open = nav.classList.toggle('nav--open');
    burger.classList.toggle('burger--open', open);
    burger.setAttribute('aria-expanded', String(open));
    document.body.classList.toggle('no-scroll', open);
  });
  nav.addEventListener('click', (e) => {
    if (e.target.closest('a')) {
      nav.classList.remove('nav--open');
      burger.classList.remove('burger--open');
      document.body.classList.remove('no-scroll');
    }
  });

  const spy = new IntersectionObserver((entries) => {
    entries.forEach((en) => {
      if (!en.isIntersecting) return;
      const id = en.target.id;
      $$('.nav a').forEach((a) => {
        a.classList.toggle('active', a.getAttribute('href') === `#${id}`);
      });
    });
  }, { rootMargin: '-45% 0px -50% 0px' });
  ['practice', 'about', 'process', 'faq', 'contact'].forEach((id) => {
    const sec = document.getElementById(id);
    if (sec) spy.observe(sec);
  });

  /* ---------- faq: close others ---------- */
  const faqs = $$('details.fitem');
  faqs.forEach((d) => d.addEventListener('toggle', () => {
    if (d.open) faqs.forEach((o) => { if (o !== d) o.open = false; });
  }));

  /* ---------- анкета ---------- */
  const form = $('#consultForm');
  const result = $('#formResult');
  const errBox = $('#formError');
  const DRAFT_KEY = 'naumov_advokat_consultation_drafts';
  const PRACTICE_TITLES = {
    criminal: 'Уголовное право и защита',
    military: 'Военное право',
    'family-civil': 'Семейные и гражданские дела',
    'real-estate': 'Недвижимость и земля',
    bankruptcy: 'Банкротство и долги',
    corporate: 'Корпоративное право и арбитраж',
  };

  let currentDraft = null;

  const formatDraft = (d) =>
    [
      'Обращение к адвокату Наумову М. М.',
      `Направление: ${d.practiceTitle}`,
      `Срочность: ${d.urgency}`,
      `Имя: ${d.name}`,
      `Контакт: ${d.contact}`,
      `Канал ответа: ${d.channel}`,
      d.message ? `Суть вопроса: ${d.message}` : '',
    ]
      .filter(Boolean)
      .join('\n');

  const showError = (text) => {
    errBox.textContent = text;
    errBox.hidden = false;
  };

  const setField = (input, message) => {
    const err = document.getElementById(`${input.id}Err`);
    const bad = Boolean(message);
    input.classList.toggle('is-invalid', bad);
    input.setAttribute('aria-invalid', String(bad));
    if (err) {
      err.textContent = message || '';
      err.hidden = !bad;
    }
  };

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    errBox.hidden = true;
    const fd = new FormData(form);
    const name = (fd.get('name') || '').toString().trim();
    const contact = (fd.get('contact') || '').toString().trim();
    const nameInput = $('#fName');
    const contactInput = $('#fContact');

    setField(nameInput, name ? '' : 'Как к вам обращаться?');
    setField(contactInput, contact ? '' : 'Телефон, @ник или почта для ответа');

    if (!name || !contact) {
      (name ? contactInput : nameInput).focus();
      return showError('Укажите имя и телефон или ник в мессенджере — поля отмечены красным.');
    }
    if (!fd.get('agreed')) return showError('Отметьте согласие на обработку сведений для обратной связи.');

    const urgencyRaw = fd.get('urgency') === 'urgent';
    currentDraft = {
      createdAt: new Date().toLocaleString('ru-RU'),
      name,
      contact,
      practiceTitle: PRACTICE_TITLES[fd.get('practice')] || PRACTICE_TITLES.criminal,
      urgency: urgencyRaw ? 'Срочная ситуация (задержание, обыск, ВВК, арест)' : 'Плановая консультация',
      channel: (fd.get('channel') || 'Telegram').toString(),
      message: (fd.get('message') || '').toString().trim(),
    };

    try {
      const raw = localStorage.getItem(DRAFT_KEY);
      const list = raw ? JSON.parse(raw) : [];
      localStorage.setItem(DRAFT_KEY, JSON.stringify([currentDraft, ...list].slice(0, 10)));
    } catch {}

    const text = formatDraft(currentDraft);
    const encoded = encodeURIComponent(text);
    $('#draftText').textContent = text;
    $('#sendTelegram').href = `https://t.me/advokat_naumov?text=${encoded}`;
    $('#sendWhatsapp').href = `https://wa.me/79095372622?text=${encoded}`;
    $('#sendMailto').href = `mailto:advokatnaumov55@gmail.com?subject=${encodeURIComponent('Обращение с сайта advokat.cv')}&body=${encoded}`;
    result.hidden = false;
    form.hidden = true;
    result.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });

  $('#copyDraft').addEventListener('click', async (e) => {
    if (!currentDraft) return;
    const btn = e.currentTarget;
    try {
      await navigator.clipboard.writeText(formatDraft(currentDraft));
      btn.textContent = 'Скопировано ✓';
    } catch {
      btn.textContent = 'Не удалось скопировать';
    }
    setTimeout(() => (btn.textContent = 'Скопировать текст'), 2200);
  });

  $('#againBtn').addEventListener('click', () => {
    result.hidden = true;
    form.hidden = false;
    form.reset();
    setField($('#fName'), '');
    setField($('#fContact'), '');
    errBox.hidden = true;
    currentDraft = null;
    form.scrollIntoView({ behavior: reduceMotion ? 'auto' : 'smooth', block: 'center' });
  });

  /* ---------- misc ---------- */
  $('#year').textContent = new Date().getFullYear();
})();
