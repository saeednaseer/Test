/* =========================================================
   منطق الموقع — لا تحتاج تعديل هذا الملف عادةً
   كل التخصيص بيتم من js/content.js
   Site logic — you normally don't need to edit this file.
   All customization happens in js/content.js
========================================================= */

/* ---------- اللغة الحالية / Current language ---------- */
// ملاحظة: اتجاه الصفحة (dir) ولغتها (lang) يُضبطان فورًا في <head> كل صفحة
// (قبل تحميل هذا الملف) لتفادي "ومضة" اتجاه خاطئ عند التحميل
function getCurrentLang() {
  return localStorage.getItem('siteLang') || 'ar';
}
// دالة الترجمة: تُرجع النص بلغة الموقع الحالية، وتتعامل مع القيم غير المترجمة (روابط، أرقام) كما هي
function t(field) {
  if (field == null) return '';
  if (typeof field === 'string' || typeof field === 'number') return field;
  const lang = getCurrentLang();
  return field[lang] ?? field.ar ?? field.en ?? '';
}

/* ---------- نصوص الواجهة الثابتة (تنقّل، عناوين أقسام، أزرار) — لا تُعدَّل من content.js لأنها جزء من القالب ---------- */
const uiStrings = {
  navHome:        { ar: "الرئيسية",              en: "Home" },
  navAbout:       { ar: "نبذة",                   en: "About" },
  navServices:    { ar: "الخدمات",                en: "Services" },
  navWork:        { ar: "الأعمال",                en: "Work" },
  navClients:     { ar: "العملاء",                en: "Clients" },
  navContact:     { ar: "تواصل معي",              en: "Contact Me" },
  navMenuAria:    { ar: "القائمة",                en: "Menu" },
  viewWork:       { ar: "شاهد أعمالي",            en: "View My Work" },
  marketsLabel:   { ar: "أسواق اشتغلت فيها",       en: "Markets I've Worked In" },
  aboutEyebrow:   { ar: "من أنا",                  en: "About Me" },
  aboutHeading:   { ar: "نبذة عني",                en: "About" },
  servicesEyebrow:{ ar: "ماذا أقدم؟",              en: "What I Offer" },
  servicesHeading:{ ar: "الخدمات",                 en: "Services" },
  workEyebrow:    { ar: "أعمال مميزة",             en: "Featured Work" },
  workViewAll:    { ar: "شاهد كل الأعمال ←",        en: "View All Work →" },
  serviceViewWork:{ ar: "شاهد أعمال هذا القسم ←",   en: "View this section's work →" },
  videoPlayerAria:{ ar: "مشغّل الفيديو",           en: "Video player" },
  videoCloseAria: { ar: "إغلاق",                   en: "Close" },
  clientsEyebrow: { ar: "شركاء النجاح",            en: "Trusted By" },
  clientsHeading: { ar: "تثق بنا كبرى الجهات",      en: "Leading Organizations Trust Us" },
  contactEyebrow: { ar: "لنبدأ",                   en: "Let's Start" },
  contactWhatsapp:{ ar: "تواصل عبر واتساب",        en: "Message on WhatsApp" },
  contactEmail:   { ar: "راسلني عبر الإيميل",       en: "Email Me" },
  footerPages:    { ar: "الصفحات",                 en: "Pages" },
  footerContact:  { ar: "تواصل معي",               en: "Contact Me" },
  footerPortfolio:{ ar: "معرض الأعمال",            en: "Portfolio" },
  backHome:       { ar: "→ الرئيسية",              en: "← Home" },
  worksEyebrow:   { ar: "معرض الأعمال",            en: "Portfolio" },
  gdFragments:    { ar: "شذرات",                   en: "Fragments" },
  gdQuickShots:   { ar: "لقطات سريعة",             en: "Quick Shots" },
  allWork:        { ar: "🗂️ كل الأعمال",            en: "🗂️ All Work" },
  categoryEmpty:  { ar: "لا توجد أعمال مضافة في هذا القسم بعد.", en: "No work has been added to this section yet." },
  categoryAllTitle: { ar: "كل الأعمال",             en: "All Work" },
  categoryAllDesc: { ar: "كل المشاريع المعروضة في المعرض، من كل الأقسام.", en: "Every project in the portfolio, across all sections." }
};

document.addEventListener('DOMContentLoaded', () => {
  const c = siteContent;
  const lang = getCurrentLang();

  /* ---------- تطبيق نصوص الواجهة الثابتة (data-i18n) ---------- */
  document.querySelectorAll('[data-i18n]').forEach(el => {
    const key = el.getAttribute('data-i18n');
    if (uiStrings[key]) el.textContent = t(uiStrings[key]);
  });
  document.querySelectorAll('[data-i18n-attr]').forEach(el => {
    const [key, attr] = el.getAttribute('data-i18n-attr').split(':');
    if (uiStrings[key]) el.setAttribute(attr, t(uiStrings[key]));
  });

  /* ---------- زر تبديل اللغة (يُضاف تلقائيًا داخل القائمة العلوية) ---------- */
  const nav = document.getElementById('nav');
  if (nav) {
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'lang-switch';
    btn.textContent = lang === 'ar' ? 'EN' : 'عربي';
    btn.setAttribute('aria-label', 'تبديل اللغة / Switch language');
    btn.addEventListener('click', () => {
      localStorage.setItem('siteLang', lang === 'ar' ? 'en' : 'ar');
      window.location.reload();
    });
    nav.appendChild(btn);
  }

  /* ---------- نص عام (data-content) ---------- */
  document.querySelectorAll('[data-content]').forEach(el => {
    const key = el.getAttribute('data-content');
    if (c[key] !== undefined) el.textContent = t(c[key]);
  });

  /* ---------- خصائص/روابط (data-content-attr="key:attr") ---------- */
  document.querySelectorAll('[data-content-attr]').forEach(el => {
    const [key, attr] = el.getAttribute('data-content-attr').split(':');
    if (c[key] !== undefined) el.setAttribute(attr, t(c[key]));
  });

  // عنوان الصفحة: الرئيسية تأخذ pageTitle، وصفحة الأعمال تأخذ عنوان القسم المختار (انظر الأسفل)
  if (document.querySelector('title[data-content="pageTitle"]')) document.title = t(c.pageTitle);

  /* ---------- أنيميشن كتابة العناوين الوظيفية ---------- */
  const roleEl = document.getElementById('roleTyper');
  if (roleEl && c.roles && c.roles.length) {
    let roleIndex = 0, charIndex = 0, deleting = false;
    const typeSpeed = 90, deleteSpeed = 45, holdTime = 1400;

    function tick() {
      const word = t(c.roles[roleIndex]);
      if (!deleting) {
        charIndex++;
        roleEl.textContent = word.slice(0, charIndex);
        if (charIndex === word.length) {
          deleting = true;
          setTimeout(tick, holdTime);
          return;
        }
      } else {
        charIndex--;
        roleEl.textContent = word.slice(0, charIndex);
        if (charIndex === 0) {
          deleting = false;
          roleIndex = (roleIndex + 1) % c.roles.length;
        }
      }
      setTimeout(tick, deleting ? deleteSpeed : typeSpeed);
    }
    tick();
  }

  /* ---------- الإحصائيات ---------- */
  const statsGrid = document.getElementById('statsGrid');
  if (statsGrid && c.stats) {
    statsGrid.innerHTML = c.stats.map(s => `
      <div class="stat">
        <div class="stat__num">${s.num}</div>
        <div class="stat__label">${t(s.label)}</div>
      </div>
    `).join('');
  }

  /* ---------- الأسواق ---------- */
  const marketsRow = document.getElementById('marketsRow');
  if (marketsRow && c.markets) {
    marketsRow.innerHTML = c.markets.map(m => `<span class="market-chip"><img src="${m.flag}" alt="" class="market-chip__flag">${t(m.name)}</span>`).join('');
  }

  /* ---------- الخدمات ---------- */
  const servicesGrid = document.getElementById('servicesGrid');
  const viewWorkLabel = t(uiStrings.serviceViewWork);
  if (servicesGrid && c.services) {
    servicesGrid.innerHTML = c.services.map(s => {
      // قسم "تصميم جرافيك" له صفحة عرض خاصة بأسلوب مختلف (معرض تحريري) بدل شبكة الأعمال المعتادة
      const href = s.slug === 'graphic-design' ? 'graphic-design.html' : `works.html?cat=${encodeURIComponent(s.slug)}`;
      return `
      <a href="${href}" class="service-card reveal">
        <div class="service-card__tag">${s.tag}</div>
        <div class="service-card__icon">${s.icon}</div>
        <h3>${t(s.title)}</h3>
        <p>${t(s.desc)}</p>
        <span class="service-card__more">${viewWorkLabel}</span>
      </a>
    `;
    }).join('');
  }

  /* ---------- استخراج معرّف فيديو يوتيوب (يُستخدم في الصورة المصغّرة وفي المشغّل) ---------- */
  function getYouTubeId(url) {
    if (!url) return null;
    try {
      const u = new URL(url, window.location.href);
      if (u.hostname.includes('youtu.be')) return u.pathname.slice(1) || null;
      if (u.hostname.includes('youtube.com')) {
        if (u.pathname.startsWith('/embed/')) return u.pathname.split('/').pop();
        if (u.pathname.startsWith('/shorts/')) return u.pathname.split('/')[2] || null;
        return u.searchParams.get('v') || null;
      }
    } catch (e) { /* رابط غير صالح */ }
    return null;
  }

  /* ---------- بناء كرت عمل واحد (يُستخدم في الصفحة الرئيسية وصفحة الأعمال المفلترة) ---------- */
  function renderWorkCard(w) {
    const ytId = getYouTubeId(w.videoLink);
    const title = t(w.title);
    // إن وُجد رابط يوتيوب صالح، تُستخدم الصورة المصغّرة الحقيقية للفيديو بدل التدرّج اللوني
    const thumbStyle = ytId
      ? `background-image:url('https://img.youtube.com/vi/${ytId}/mqdefault.jpg'); background-size:cover; background-position:center;`
      : `background:${w.gradient}`;
    const playLabel = lang === 'ar' ? `تشغيل فيديو: ${title}` : `Play video: ${title}`;
    return `
      <button type="button" class="work-card reveal" data-video="${w.videoLink || ''}" aria-label="${playLabel}">
        <span class="work-card__thumb" style="${thumbStyle}">
          <span class="work-card__play" aria-hidden="true">
            <svg viewBox="0 0 24 24" width="18" height="18"><path fill="currentColor" d="M20 4v16l-16-8z"/></svg>
          </span>
        </span>
        <span class="work-card__body">
          <span class="work-card__title">${title}</span>
          <span class="work-card__desc">${t(w.desc)}</span>
        </span>
      </button>
    `;
  }

  /* ---------- الأعمال (الصفحة الرئيسية) — مختارات فقط، وليس كل الأعمال ---------- */
  const workGrid = document.getElementById('workGrid');
  if (workGrid && c.work) {
    const featured = c.work.filter(w => w.featured).slice(0, 12);
    workGrid.innerHTML = (featured.length ? featured : c.work.slice(0, 12)).map(renderWorkCard).join('');
  }

  /* ---------- صفحة الأعمال المفلترة حسب القسم (works.html?cat=slug) ---------- */
  const categoryGrid = document.getElementById('categoryWorkGrid');
  if (categoryGrid && c.work && c.services) {
    const params = new URLSearchParams(window.location.search);
    const activeSlug = params.get('cat');
    const activeService = c.services.find(s => s.slug === activeSlug);

    const chipsEl = document.getElementById('categoryChips');
    const allWorkLabel = t(uiStrings.allWork);
    if (chipsEl) {
      chipsEl.innerHTML = c.services.map(s => {
        const href = s.slug === 'graphic-design' ? 'graphic-design.html' : `works.html?cat=${encodeURIComponent(s.slug)}`;
        return `<a href="${href}" class="category-chip${s.slug === activeSlug ? ' is-active' : ''}">${s.icon} ${t(s.title)}</a>`;
      }).join('') + `<a href="works.html" class="category-chip${!activeSlug ? ' is-active' : ''}">${allWorkLabel}</a>`;
    }

    const titleEl = document.getElementById('categoryTitle');
    const descEl = document.getElementById('categoryDesc');
    if (activeService) {
      if (titleEl) titleEl.textContent = t(activeService.title);
      if (descEl) descEl.textContent = t(activeService.desc);
    } else {
      if (titleEl) titleEl.textContent = t(uiStrings.categoryAllTitle);
      if (descEl) descEl.textContent = t(uiStrings.categoryAllDesc);
    }
    // عنوان خاص لكل قسم في تبويب المتصفح ونتائج البحث
    document.title = `${t(c.fullName)} | ${activeService ? t(activeService.title) : t(uiStrings.categoryAllTitle)}`;
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc && activeService) metaDesc.setAttribute('content', t(activeService.desc));

    const filtered = activeSlug ? c.work.filter(w => w.category === activeSlug) : c.work;
    const emptyLabel = t(uiStrings.categoryEmpty);
    categoryGrid.innerHTML = filtered.length
      ? filtered.map(renderWorkCard).join('')
      : `<p class="category-empty">${emptyLabel}</p>`;
  }

  /* ---------- العملاء (شبكة ثابتة بدخول متدرّج) ---------- */
  const clientsGrid = document.getElementById('clientsGrid');
  if (clientsGrid && c.clients) {
    clientsGrid.innerHTML = c.clients.map((client, i) => `
      <span class="client-chip reveal" style="animation-delay:${i * 0.06}s">
        <img src="${client.logo}" alt="${t(client.name)}" loading="lazy" decoding="async" width="480" height="320">
      </span>
    `).join('');
  }

  /* ---------- أيقونات السوشيال ميديا ---------- */
  const socialIcons = {
    linkedin: '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M6.94 8.5H3.56V20h3.38V8.5zM5.25 3a1.96 1.96 0 100 3.92 1.96 1.96 0 000-3.92zM20.44 20h-3.37v-5.6c0-1.34-.03-3.06-1.87-3.06-1.87 0-2.16 1.46-2.16 2.96V20H9.67V8.5h3.24v1.57h.05c.45-.86 1.56-1.77 3.2-1.77 3.43 0 4.06 2.26 4.06 5.2V20z"/></svg>',
    instagram: '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M12 2.2c3.2 0 3.58.01 4.85.07 1.17.05 1.8.25 2.23.41.56.22.96.48 1.38.9.42.42.68.82.9 1.38.16.42.36 1.06.41 2.23.06 1.27.07 1.65.07 4.85s-.01 3.58-.07 4.85c-.05 1.17-.25 1.8-.41 2.23-.22.56-.48.96-.9 1.38-.42.42-.82.68-1.38.9-.42.16-1.06.36-2.23.41-1.27.06-1.65.07-4.85.07s-3.58-.01-4.85-.07c-1.17-.05-1.8-.25-2.23-.41a3.7 3.7 0 01-1.38-.9 3.7 3.7 0 01-.9-1.38c-.16-.42-.36-1.06-.41-2.23-.06-1.27-.07-1.65-.07-4.85s.01-3.58.07-4.85c.05-1.17.25-1.8.41-2.23.22-.56.48-.96.9-1.38.42-.42.82-.68 1.38-.9.42-.16 1.06-.36 2.23-.41C8.42 2.2 8.8 2.2 12 2.2zm0 1.8c-3.14 0-3.5.01-4.74.07-.98.04-1.5.2-1.86.34-.47.18-.8.4-1.15.75-.35.35-.57.68-.75 1.15-.14.36-.3.88-.34 1.86-.06 1.24-.07 1.6-.07 4.74s.01 3.5.07 4.74c.04.98.2 1.5.34 1.86.18.47.4.8.75 1.15.35.35.68.57 1.15.75.36.14.88.3 1.86.34 1.24.06 1.6.07 4.74.07s3.5-.01 4.74-.07c.98-.04 1.5-.2 1.86-.34.47-.18.8-.4 1.15-.75.35-.35.57-.68.75-1.15.14-.36.3-.88.34-1.86.06-1.24.07-1.6.07-4.74s-.01-3.5-.07-4.74c-.04-.98-.2-1.5-.34-1.86a3.1 3.1 0 00-.75-1.15 3.1 3.1 0 00-1.15-.75c-.36-.14-.88-.3-1.86-.34-1.24-.06-1.6-.07-4.74-.07zm0 3.7a4.3 4.3 0 110 8.6 4.3 4.3 0 010-8.6zm0 1.8a2.5 2.5 0 100 5 2.5 2.5 0 000-5zm5.47-1.99a1 1 0 110 2 1 1 0 010-2z"/></svg>',
    tiktok: '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M16.6 2h-3.1v13.6a2.9 2.9 0 11-2.06-2.78V9.6a6.1 6.1 0 104.16 5.79V8.14a7.6 7.6 0 004.4 1.4V6.4a4.5 4.5 0 01-3.4-4.4z"/></svg>',
    youtube: '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M22 12s0-3.2-.4-4.7a2.9 2.9 0 00-2-2C17.9 5 12 5 12 5s-5.9 0-7.6.3a2.9 2.9 0 00-2 2C2 8.8 2 12 2 12s0 3.2.4 4.7c.2.7.9 1.4 2 2C6.1 19 12 19 12 19s5.9 0 7.6-.3a2.9 2.9 0 002-2c.4-1.5.4-4.7.4-4.7zM10 15.2V8.8L15.5 12 10 15.2z"/></svg>',
    behance: '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M7.8 7c1.9 0 3 1.1 3 2.7 0 1-.4 1.7-1.2 2.2 1.1.4 1.7 1.3 1.7 2.6 0 1.9-1.4 3-3.5 3H3V7h4.8zm-.4 4.2c.9 0 1.4-.4 1.4-1.2s-.5-1.2-1.4-1.2H5.4v2.4h2zm.2 4.3c1 0 1.5-.5 1.5-1.3 0-.9-.6-1.3-1.6-1.3H5.4v2.6h2.2zM17.9 9c2.2 0 3.7 1.5 3.8 3.7v.6h-5.9c.1 1.2.9 1.9 2 1.9.8 0 1.4-.3 1.7-.9h2c-.5 1.6-1.9 2.6-3.7 2.6-2.4 0-4-1.6-4-4s1.6-3.9 4.1-3.9zm-2 3.1h3.7c-.1-1-.8-1.7-1.8-1.7-1 0-1.7.6-1.9 1.7zM15.7 7.3h4.6v1.2h-4.6z"/></svg>',
    facebook: '<svg viewBox="0 0 24 24" width="17" height="17"><path fill="currentColor" d="M13.5 21v-7.5H16l.4-3H13.5V8.4c0-.87.24-1.46 1.5-1.46H16.5V4.34C16.2 4.3 15.2 4.2 14 4.2c-2.4 0-4 1.47-4 4.16V10.5H7.5v3H10V21h3.5z"/></svg>'
  };
  const socialsRow = document.getElementById('socialsRow');
  if (socialsRow && c.socials) {
    socialsRow.innerHTML = Object.entries(c.socials)
      .filter(([, url]) => url)
      .map(([key, url]) => `<a href="${url}" target="_blank" rel="noopener" aria-label="${key}">${socialIcons[key] || ''}</a>`)
      .join('');
  }

  /* ---------- سنة حقوق النشر ---------- */
  const yearEl = document.getElementById('year');
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  /* ---------- قائمة الجوال ---------- */
  const navToggle = document.getElementById('navToggle');
  if (navToggle && nav) {
    navToggle.addEventListener('click', () => {
      const isOpen = nav.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', isOpen);
    });
    nav.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
      nav.classList.remove('is-open');
      navToggle.setAttribute('aria-expanded', false);
    }));
  }

  /* ---------- نافذة تشغيل الفيديو داخل الموقع ---------- */
  function toYouTubeEmbed(url) {
    const id = getYouTubeId(url);
    if (id) return `https://www.youtube.com/embed/${id}?autoplay=1&rel=0`;
    try {
      const u = new URL(url, window.location.href);
      const list = u.searchParams.get('list');
      if (list) return `https://www.youtube.com/embed/videoseries?list=${list}&autoplay=1`;
    } catch (e) { /* رابط غير صالح */ }
    return url;
  }

  const videoModal = document.getElementById('videoModal');
  const videoModalIframe = document.getElementById('videoModalIframe');
  const videoModalBackdrop = document.getElementById('videoModalBackdrop');
  const videoModalClose = document.getElementById('videoModalClose');

  function openVideoModal(link) {
    if (!link || !videoModal || !videoModalIframe) return;
    videoModalIframe.src = toYouTubeEmbed(link);
    const isVertical = /\/shorts\//.test(link);
    videoModal.classList.toggle('video-modal--vertical', isVertical);
    videoModal.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  }
  function closeVideoModal() {
    if (!videoModal || !videoModalIframe) return;
    videoModal.classList.remove('is-open');
    videoModalIframe.src = '';
    document.body.style.overflow = '';
  }

  document.querySelectorAll('.work-card').forEach(card => {
    card.addEventListener('click', () => openVideoModal(card.getAttribute('data-video')));
  });
  if (videoModalBackdrop) videoModalBackdrop.addEventListener('click', closeVideoModal);
  if (videoModalClose) videoModalClose.addEventListener('click', closeVideoModal);
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeVideoModal();
  });

  /* ---------- ظهور تدريجي عند التمرير ---------- */
  const revealTargets = document.querySelectorAll('.reveal');
  if ('IntersectionObserver' in window && revealTargets.length) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add('in-view');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
    revealTargets.forEach(el => io.observe(el));
  } else {
    revealTargets.forEach(el => el.classList.add('in-view'));
  }

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ---------- عدّاد متحرك للإحصائيات عند ظهورها ---------- */
  if (statsGrid && !prefersReducedMotion) {
    const numEls = statsGrid.querySelectorAll('.stat__num');
    const countUp = (el) => {
      const raw = el.textContent.trim();
      const match = raw.match(/^(\D*)(\d+)(\D*)$/);
      if (!match) return;
      const [, prefix, digits, suffix] = match;
      const target = parseInt(digits, 10);
      const duration = 1200;
      const start = performance.now();
      function frame(now) {
        const progress = Math.min((now - start) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        el.textContent = `${prefix}${Math.round(target * eased)}${suffix}`;
        if (progress < 1) requestAnimationFrame(frame);
      }
      requestAnimationFrame(frame);
    };
    if ('IntersectionObserver' in window) {
      const statIo = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            countUp(entry.target);
            statIo.unobserve(entry.target);
          }
        });
      }, { threshold: 0.5 });
      numEls.forEach(el => statIo.observe(el));
    }
  }

  /* ---------- ميل خفيف للكروت عند تحريك الفأرة (تفاعل معاصر) ---------- */
  if (!prefersReducedMotion && window.matchMedia('(hover: hover)').matches) {
    document.querySelectorAll('.service-card, .work-card').forEach(card => {
      card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const px = (e.clientX - rect.left) / rect.width - 0.5;
        const py = (e.clientY - rect.top) / rect.height - 0.5;
        card.style.transform = `perspective(600px) rotateX(${py * -6}deg) rotateY(${px * 6}deg) translateY(-4px)`;
      });
      card.addEventListener('mouseleave', () => { card.style.transform = ''; });
    });
  }

  /* ---------- تمييز رابط القسم الحالي في القائمة أثناء التمرير ---------- */
  const navLinks = document.querySelectorAll('.nav a[href^="#"]');
  const sections = Array.from(navLinks)
    .map(a => document.querySelector(a.getAttribute('href')))
    .filter(Boolean);
  if ('IntersectionObserver' in window && sections.length) {
    const spyIo = new IntersectionObserver((entries) => {
      entries.forEach(entry => {
        const link = document.querySelector(`.nav a[href="#${entry.target.id}"]`);
        if (!link) return;
        if (entry.isIntersecting) {
          navLinks.forEach(a => a.classList.remove('is-active'));
          link.classList.add('is-active');
        }
      });
    }, { rootMargin: '-45% 0px -50% 0px' });
    sections.forEach(sec => spyIo.observe(sec));
  }

  const hoverCapable = window.matchMedia('(hover: hover)').matches;
/* فيديو خلفية الهيرو */
const heroVideo = document.getElementById('heroVideo');
const heroVideoSource = document.getElementById('heroVideoSource');
// الفيديو يُحمَّل فقط على الشاشات الكبيرة (على الجوال مخفي أصلًا من CSS) — توفير لباقة الزائر
const heroVideoAllowed = !prefersReducedMotion && window.matchMedia('(min-width: 768px)').matches;
if (heroVideo && heroVideoSource && c.heroVideoSrc && heroVideoAllowed) {
  heroVideoSource.src = c.heroVideoSrc;
  heroVideo.load();
  heroVideo.addEventListener('canplay', () => {
    heroVideo.classList.add('is-loaded');
  }, { once: true });
  if (prefersReducedMotion || !window.matchMedia('(min-width: 768px)').matches) {
    heroVideo.pause();
    heroVideo.removeAttribute('autoplay');
  }
  heroVideo.addEventListener('error', () => {
    heroVideo.style.display = 'none';
  });
}
   
  /* ---------- توهّج يتبع الفأرة داخل الهيرو ---------- */
  const heroGlow = document.getElementById('heroGlow');
  const heroSection = document.querySelector('.hero');
  if (heroGlow && heroSection && !prefersReducedMotion && hoverCapable) {
    heroSection.addEventListener('mousemove', (e) => {
      const rect = heroSection.getBoundingClientRect();
      heroGlow.style.setProperty('--gx', `${e.clientX - rect.left}px`);
      heroGlow.style.setProperty('--gy', `${e.clientY - rect.top}px`);
    });
  }

  /* ---------- أزرار "مغناطيسية" تنجذب قليلًا نحو الفأرة ---------- */
  if (!prefersReducedMotion && hoverCapable) {
    document.querySelectorAll('.btn--primary').forEach(btn => {
      btn.addEventListener('mousemove', (e) => {
        const rect = btn.getBoundingClientRect();
        const mx = (e.clientX - rect.left - rect.width / 2) * 0.25;
        const my = (e.clientY - rect.top - rect.height / 2) * 0.35;
        btn.style.transform = `translate(${mx}px, ${my}px)`;
      });
      btn.addEventListener('mouseleave', () => { btn.style.transform = ''; });
    });
  }

  /* ---------- مؤشر "تشغيل" مخصّص فوق كروت الأعمال (للأجهزة اللي فيها فأرة فقط) ---------- */
  if (!prefersReducedMotion && hoverCapable) {
    const cursor = document.createElement('div');
    cursor.className = 'play-cursor';
    cursor.setAttribute('aria-hidden', 'true');
    cursor.innerHTML = `<svg viewBox="0 0 24 24"><path fill="currentColor" d="M20 4v16l-16-8z"/></svg><span>${lang === 'ar' ? 'تشغيل' : 'Play'}</span>`;
    document.body.appendChild(cursor);
    document.documentElement.classList.add('has-play-cursor');

    let tx = -200, ty = -200, x = tx, y = ty, raf = null;
    const follow = () => {
      // حركة ناعمة: المؤشر يلحق الفأرة بتأخير بسيط بدل ما يلتصق فيها
      x += (tx - x) * 0.22; y += (ty - y) * 0.22;
      cursor.style.setProperty('--cx', `${x}px`);
      cursor.style.setProperty('--cy', `${y}px`);
      raf = (Math.abs(tx - x) > 0.3 || Math.abs(ty - y) > 0.3) ? requestAnimationFrame(follow) : null;
    };
    document.addEventListener('mousemove', (e) => {
      tx = e.clientX; ty = e.clientY;
      const overCard = e.target.closest && e.target.closest('.work-card');
      if (overCard && !cursor.classList.contains('is-active')) { x = tx; y = ty; }
      cursor.classList.toggle('is-active', !!overCard);
      if (!raf) raf = requestAnimationFrame(follow);
    }, { passive: true });
    document.addEventListener('mouseleave', () => cursor.classList.remove('is-active'));
    document.addEventListener('mousedown', (e) => { if (e.target.closest('.work-card')) cursor.classList.add('is-pressed'); });
    document.addEventListener('mouseup', () => cursor.classList.remove('is-pressed'));
    // يختفي المؤشر لما تنفتح نافذة الفيديو
    document.addEventListener('click', (e) => { if (e.target.closest('.work-card')) cursor.classList.remove('is-active'); });
  }

  /* ---------- شريط التقدّم أثناء التمرير (تُستخدم نفس مساحة شريط التايم كود العلوي) ---------- */
  const timecodeTrack = document.querySelector('.timecode-strip__track');
  if (timecodeTrack) {
    const updateScrollProgress = () => {
      const doc = document.documentElement;
      const scrollable = doc.scrollHeight - doc.clientHeight;
      const progress = scrollable > 0 ? (window.scrollY / scrollable) * 100 : 0;
      timecodeTrack.style.setProperty('--scroll-progress', `${progress}%`);
    };
    window.addEventListener('scroll', updateScrollProgress, { passive: true });
    updateScrollProgress();
  }
});
