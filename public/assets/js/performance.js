/**
 * Performance: lazy images/videos, defer non-critical media, passive-friendly hooks.
 */
(function () {
  'use strict';

  const LAZY_VIDEO_MARGIN = '180px';
  const LAZY_IMAGE_MARGIN = '120px';

  /** Above-the-fold: do not lazy-load */
  function isPriorityImage(img) {
    if (img.closest('nav, .nav-logo')) return true;
    if (img.closest('.hero')) return true;
    if (img.closest('.page-hero .hero-img, .page-hero .video-placeholder')) return true;
    if (img.closest('.page-hero.video-hero')) return true;
    if (img.dataset.eager === 'true') return true;
    return false;
  }

  function isPriorityVideo(video) {
    if (video.classList.contains('hero-video')) return true;
    if (video.classList.contains('eager-video')) return true;
    if (video.closest('.hero')) return true;
    if (video.closest('.page-hero .hero-img')) return true;
    if (video.dataset.eager === 'true') return true;
    return false;
  }

  function initLazyImages() {
    document.querySelectorAll('img').forEach((img) => {
      if (isPriorityImage(img)) {
        if (!img.getAttribute('loading')) img.loading = 'eager';
        if (!img.getAttribute('fetchpriority') && img.closest('.hero, .page-hero .hero-img')) {
          img.fetchPriority = 'high';
        }
        if (!img.getAttribute('decoding')) img.decoding = 'async';
        return;
      }

      if (!img.getAttribute('loading')) img.loading = 'lazy';
      if (!img.getAttribute('decoding')) img.decoding = 'async';
    });

    if (!('IntersectionObserver' in window)) return;

    document.querySelectorAll('img[loading="lazy"]').forEach((img) => {
      if (img.dataset.lazyBound) return;
      img.dataset.lazyBound = 'true';

      const io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            const el = entry.target;
            if (el.dataset.src && !el.src) {
              el.src = el.dataset.src;
            }
            observer.unobserve(el);
          });
        },
        { rootMargin: LAZY_IMAGE_MARGIN }
      );

      io.observe(img);
    });
  }

  function stashVideoSources(video) {
    const sources = [...video.querySelectorAll('source')];
    const stash = sources.map((s) => {
      const src = s.getAttribute('src');
      if (src) s.removeAttribute('src');
      return src;
    });
    video.preload = 'none';
    return () => {
      sources.forEach((s, i) => {
        if (stash[i]) s.setAttribute('src', stash[i]);
      });
      video.load();
      if (video.autoplay) {
        video.play().catch(() => {});
      }
    };
  }

  function initLazyVideos() {
    document.querySelectorAll('video').forEach((video) => {
      if (isPriorityVideo(video)) {
        if (!video.getAttribute('preload')) {
          video.preload =
            video.classList.contains('hero-video') || video.closest('.hero')
              ? 'auto'
              : 'metadata';
        }
        return;
      }

      if (video.dataset.lazyVideoBound) return;
      video.dataset.lazyVideoBound = 'true';

      const restore = stashVideoSources(video);

      if (!('IntersectionObserver' in window)) {
        restore();
        return;
      }

      const io = new IntersectionObserver(
        (entries, observer) => {
          entries.forEach((entry) => {
            if (!entry.isIntersecting) return;
            restore();
            observer.unobserve(entry.target);
          });
        },
        { rootMargin: LAZY_VIDEO_MARGIN }
      );

      io.observe(video);
    });
  }

  function initContentVisibility() {
    document.querySelectorAll('main section, .cta-section, footer').forEach((el, i) => {
      if (i > 0 && !el.style.contentVisibility) {
        el.style.contentVisibility = 'auto';
        el.style.containIntrinsicSize = 'auto 600px';
      }
    });
  }

  function run() {
    initLazyImages();
    initLazyVideos();
    initContentVisibility();
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', run);
  } else {
    run();
  }

  document.addEventListener('site-fragments-loaded', run);
})();
