// Magic Tools 官网交互: 语言切换 / 主题切换 / 截图轮播 / 复制命令 / 入场动画
// 无构建步骤、无第三方依赖，直接由静态服务器或 GitHub Pages 托管。
(function () {
  'use strict';

  var I18N = window.MT_DOCS_I18N || {};
  var LOCALES = ['zh-CN', 'zh-TW', 'en', 'ja', 'es'];
  var LOCALE_KEY = 'mt-docs-locale';
  var THEME_KEY = 'mt-docs-theme';
  var root = document.documentElement;
  var currentLocale = 'zh-CN';

  var copyTimers = new WeakMap();

  /* ---------------- 语言 ---------------- */

  function detectLocale() {
    var saved = null;
    try { saved = localStorage.getItem(LOCALE_KEY); } catch (e) {}
    if (saved && LOCALES.indexOf(saved) !== -1) return saved;

    var langs = navigator.languages && navigator.languages.length ? navigator.languages : [navigator.language || ''];
    for (var i = 0; i < langs.length; i++) {
      var raw = String(langs[i] || '').toLowerCase();
      if (!raw) continue;
      if (raw.indexOf('zh') === 0) {
        return /hant|tw|hk|mo/.test(raw) ? 'zh-TW' : 'zh-CN';
      }
      if (raw.indexOf('ja') === 0) return 'ja';
      if (raw.indexOf('es') === 0) return 'es';
      if (raw.indexOf('en') === 0) return 'en';
    }
    return 'zh-CN';
  }

  function translate(locale, key) {
    var pack = I18N[locale] || {};
    if (Object.prototype.hasOwnProperty.call(pack, key)) return pack[key];
    var fallback = I18N.en || {};
    if (Object.prototype.hasOwnProperty.call(fallback, key)) return fallback[key];
    var base = I18N['zh-CN'] || {};
    if (Object.prototype.hasOwnProperty.call(base, key)) return base[key];
    return key;
  }

  function t(key) {
    return translate(currentLocale, key);
  }

  function resetCopyButtons() {
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
      var timer = copyTimers.get(btn);
      if (timer) clearTimeout(timer);
      btn.classList.remove('copied');
      btn.textContent = t('copy');
    });
  }

  function applyLocale(locale) {
    if (LOCALES.indexOf(locale) === -1) locale = 'zh-CN';
    currentLocale = locale;
    root.setAttribute('lang', locale);

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      el.textContent = t(el.getAttribute('data-i18n'));
    });
    document.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      el.setAttribute('alt', t(el.getAttribute('data-i18n-alt')));
    });
    document.querySelectorAll('[data-i18n-aria]').forEach(function (el) {
      el.setAttribute('aria-label', t(el.getAttribute('data-i18n-aria')));
    });

    document.title = t('meta.title');
    var desc = document.querySelector('meta[name="description"]');
    if (desc) desc.setAttribute('content', t('meta.desc'));

    var select = document.getElementById('langSelect');
    if (select) select.value = locale;

    resetCopyButtons();
    refreshDotsLabel();

    try { localStorage.setItem(LOCALE_KEY, locale); } catch (e) {}
  }

  /* ---------------- 主题 ---------------- */

  var mediaDark = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function applyTheme(theme, persist) {
    root.setAttribute('data-theme', theme);
    var meta = document.querySelector('meta[name="theme-color"]');
    if (meta) meta.setAttribute('content', theme === 'dark' ? '#0a1120' : '#f5f8fd');
    if (persist) {
      try { localStorage.setItem(THEME_KEY, theme); } catch (e) {}
    }
  }

  function initTheme() {
    var saved = null;
    try { saved = localStorage.getItem(THEME_KEY); } catch (e) {}
    if (saved === 'light' || saved === 'dark') {
      applyTheme(saved, false);
    } else if (mediaDark) {
      applyTheme(mediaDark.matches ? 'dark' : 'light', false);
      // 未手动选择过时, 跟随系统主题变化
      var onChange = function (ev) {
        var stored = null;
        try { stored = localStorage.getItem(THEME_KEY); } catch (e) {}
        if (!stored) applyTheme(ev.matches ? 'dark' : 'light', false);
      };
      if (mediaDark.addEventListener) mediaDark.addEventListener('change', onChange);
      else if (mediaDark.addListener) mediaDark.addListener(onChange);
    }

    var btn = document.getElementById('themeToggle');
    if (btn) {
      btn.addEventListener('click', function () {
        var next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        applyTheme(next, true);
      });
    }
  }

  /* ---------------- 截图轮播 ---------------- */

  var carousel = {
    el: null,
    track: null,
    dots: null,
    slides: [],
    index: 0,
    timer: null,
    paused: false,
    reduced: false,
  };

  function refreshDotsLabel() {
    if (!carousel.dots) return;
    var dots = carousel.dots.querySelectorAll('.carousel-dot');
    dots.forEach(function (dot, i) {
      dot.setAttribute('aria-label', t('shots.title') + ' ' + (i + 1));
      dot.setAttribute('title', t('shots.title') + ' ' + (i + 1));
    });
  }

  function goToSlide(i, restartTimer) {
    var n = carousel.slides.length;
    if (!n) return;
    carousel.index = ((i % n) + n) % n;
    carousel.track.style.transform = 'translateX(' + -carousel.index * 100 + '%)';
    var dots = carousel.dots.querySelectorAll('.carousel-dot');
    dots.forEach(function (dot, idx) {
      var active = idx === carousel.index;
      dot.setAttribute('aria-selected', active ? 'true' : 'false');
      dot.tabIndex = active ? 0 : -1;
    });
    // 切换后预加载相邻图片, 避免翻页白屏
    var nextImg = carousel.slides[(carousel.index + 1) % n].querySelector('img');
    if (nextImg && nextImg.loading === 'lazy') nextImg.loading = 'eager';
    if (restartTimer) scheduleAutoplay();
  }

  function scheduleAutoplay() {
    if (carousel.timer) clearInterval(carousel.timer);
    if (carousel.reduced || carousel.paused || carousel.slides.length < 2) return;
    carousel.timer = setInterval(function () {
      if (!document.hidden && !carousel.paused) goToSlide(carousel.index + 1, false);
    }, 5200);
  }

  function initCarousel() {
    carousel.el = document.getElementById('carousel');
    if (!carousel.el) return;
    carousel.track = document.getElementById('carouselTrack');
    carousel.dots = document.getElementById('carouselDots');
    carousel.slides = Array.prototype.slice.call(carousel.track.querySelectorAll('.slide'));
    carousel.reduced = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);

    // 生成指示点
    carousel.slides.forEach(function (_, i) {
      var dot = document.createElement('button');
      dot.type = 'button';
      dot.className = 'carousel-dot';
      dot.setAttribute('role', 'tab');
      dot.addEventListener('click', function () { goToSlide(i, true); });
      carousel.dots.appendChild(dot);
    });

    var prev = document.getElementById('carouselPrev');
    var next = document.getElementById('carouselNext');
    if (prev) prev.addEventListener('click', function () { goToSlide(carousel.index - 1, true); });
    if (next) next.addEventListener('click', function () { goToSlide(carousel.index + 1, true); });

    // 键盘左右键切换
    carousel.el.addEventListener('keydown', function (ev) {
      if (ev.key === 'ArrowLeft') { ev.preventDefault(); goToSlide(carousel.index - 1, true); }
      else if (ev.key === 'ArrowRight') { ev.preventDefault(); goToSlide(carousel.index + 1, true); }
    });

    // 悬停 / 聚焦时暂停自动播放
    function pause() { carousel.paused = true; if (carousel.timer) clearInterval(carousel.timer); }
    function resume() { carousel.paused = false; scheduleAutoplay(); }
    carousel.el.addEventListener('mouseenter', pause);
    carousel.el.addEventListener('mouseleave', resume);
    carousel.el.addEventListener('focusin', pause);
    carousel.el.addEventListener('focusout', function (ev) {
      if (!carousel.el.contains(ev.relatedTarget)) resume();
    });

    // 触摸 / 指针滑动切换
    var startX = null;
    var startY = null;
    carousel.el.addEventListener('pointerdown', function (ev) {
      if (ev.target.closest('button')) return;
      startX = ev.clientX;
      startY = ev.clientY;
    });
    carousel.el.addEventListener('pointerup', function (ev) {
      if (startX === null) return;
      var dx = ev.clientX - startX;
      var dy = ev.clientY - startY;
      startX = null;
      startY = null;
      if (Math.abs(dx) > 40 && Math.abs(dx) > Math.abs(dy) * 1.4) {
        goToSlide(carousel.index + (dx < 0 ? 1 : -1), true);
      }
    });
    carousel.el.addEventListener('pointercancel', function () { startX = null; startY = null; });

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) { if (carousel.timer) clearInterval(carousel.timer); }
      else scheduleAutoplay();
    });

    refreshDotsLabel();
    goToSlide(0, false);
    scheduleAutoplay();
  }

  /* ---------------- 复制命令 ---------------- */

  function fallbackCopy(text) {
    var ta = document.createElement('textarea');
    ta.value = text;
    ta.setAttribute('readonly', '');
    ta.style.position = 'fixed';
    ta.style.opacity = '0';
    document.body.appendChild(ta);
    ta.select();
    var ok = false;
    try { ok = document.execCommand('copy'); } catch (e) {}
    document.body.removeChild(ta);
    return ok;
  }

  function initCopy() {
    document.querySelectorAll('.copy-btn').forEach(function (btn) {
      btn.addEventListener('click', function () {
        var target = document.getElementById(btn.getAttribute('data-copy'));
        if (!target) return;
        var text = target.textContent;
        var done = function () {
          btn.classList.add('copied');
          btn.textContent = t('copied');
          var timer = copyTimers.get(btn);
          if (timer) clearTimeout(timer);
          copyTimers.set(btn, setTimeout(function () {
            btn.classList.remove('copied');
            btn.textContent = t('copy');
          }, 1800));
        };
        if (navigator.clipboard && navigator.clipboard.writeText) {
          navigator.clipboard.writeText(text).then(done, function () {
            if (fallbackCopy(text)) done();
          });
        } else if (fallbackCopy(text)) {
          done();
        }
      });
    });
  }

  /* ---------------- 入场动画 ---------------- */

  function initReveal() {
    var reduced = window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) return;

    var targets = document.querySelectorAll(
      '.section-head, .carousel, .feature-card, .cat-card, .step, .install-aside'
    );
    if (!targets.length) return;

    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('in');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08, rootMargin: '0px 0px -30px 0px' });

    targets.forEach(function (el, i) {
      el.classList.add('reveal');
      // 同组卡片按顺序轻微错开
      var delay = (i % 6) * 45;
      if (delay) el.style.transitionDelay = delay + 'ms';
      io.observe(el);
    });
  }

  /* ---------------- 启动 ---------------- */

  function init() {
    initTheme();
    currentLocale = detectLocale();
    applyLocale(currentLocale);

    var select = document.getElementById('langSelect');
    if (select) {
      select.addEventListener('change', function () {
        applyLocale(select.value);
      });
    }

    initCarousel();
    initCopy();
    initReveal();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();
