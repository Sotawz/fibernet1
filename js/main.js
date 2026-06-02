/**
 * Fiber Net — main.js
 * ヘッダー / ハンバーガー / スクロール連動リビール
 */

document.addEventListener('DOMContentLoaded', () => {

  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* ================================================
     1. ヘッダー：スクロール検知
  ================================================ */
  const header = document.querySelector('.site-header');

  if (header) {
    const onScroll = () => {
      header.classList.toggle('is-scrolled', window.scrollY > 24);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  /* ================================================
     2. ハンバーガーメニュー
  ================================================ */
  const hamburger = document.querySelector('.hamburger-btn');
  const nav       = document.querySelector('.global-nav');

  if (hamburger && nav) {
    hamburger.addEventListener('click', () => {
      const isOpen = hamburger.classList.toggle('is-open');
      nav.classList.toggle('is-open', isOpen);
      hamburger.setAttribute('aria-expanded', String(isOpen));
    });

    nav.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        hamburger.classList.remove('is-open');
        nav.classList.remove('is-open');
        hamburger.setAttribute('aria-expanded', 'false');
      });
    });
  }

  /* ================================================
     3. スクロールリビール
  ================================================ */
  const revealElement = (el, options = {}) => {
    if (!el) return;

    if (prefersReducedMotion) {
      el.classList.add('is-reveal');
      return;
    }

    const threshold = options.threshold ?? 0.12;
    const rootMargin = options.rootMargin ?? '0px 0px -8% 0px';

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            el.classList.add('is-reveal');
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold, rootMargin }
    );

    observer.observe(el);
  };

  /* トップ：主要セクション */
  revealElement(document.querySelector('.problems'),     { threshold: 0.18 });
  revealElement(document.querySelector('.comparison'), { threshold: 0.14 });
  revealElement(document.querySelector('.strengths'),    { threshold: 0.18 });
  revealElement(document.querySelector('.news-section'), { threshold: 0.14 });
  revealElement(document.querySelector('.group-links'),  { threshold: 0.18 });
  revealElement(document.querySelector('.faq-section'),  { threshold: 0.14 });
  revealElement(document.querySelector('.contact'),      { threshold: 0.12, rootMargin: '0px 0px -4% 0px' });
  revealElement(document.querySelector('.site-footer'),  { threshold: 0.06 });

  /* 下層ページ */
  document.querySelectorAll('.page-main .page-hero').forEach((el) => {
    revealElement(el, { threshold: 0.2 });
  });

  document.querySelectorAll('.page-main .page-section').forEach((el) => {
    revealElement(el, { threshold: 0.1 });
  });

  document.querySelectorAll('.page-main .page-cta').forEach((el) => {
    revealElement(el, { threshold: 0.14 });
  });

  /* ページ読み込み完了（ヒーロー演出のトリガー） */
  requestAnimationFrame(() => {
    document.body.classList.add('is-loaded');
  });

});
