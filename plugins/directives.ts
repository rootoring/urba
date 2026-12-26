import type { Directive } from 'vue';

/**
 * Директивы движения:
 *  - v-reveal="2"   — плавное появление при попадании в вьюпорт (IntersectionObserver);
 *  - v-parallax="0.18" — лёгкий параллакс фонового слоя при скролле.
 * Обе уважают prefers-reduced-motion и не прячут контент без JavaScript.
 */

// ---------------------------------------------------------------------------
// v-reveal
// ---------------------------------------------------------------------------
const revealObservers = new WeakMap<HTMLElement, IntersectionObserver>();

const reveal: Directive<HTMLElement, number | undefined> = {
  getSSRProps: () => ({}),
  mounted(el, binding) {
    const delay = typeof binding.value === 'number' ? Math.max(0, Math.min(6, Math.round(binding.value))) : 0;
    el.classList.add('reveal');
    if (delay > 0) el.dataset.revealDelay = String(delay);

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced || !('IntersectionObserver' in window)) {
      el.classList.add('is-revealed');
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            el.classList.add('is-revealed');
            observer.disconnect();
            revealObservers.delete(el);
          }
        }
      },
      { threshold: 0.08, rootMargin: '0px 0px -6% 0px' },
    );
    observer.observe(el);
    revealObservers.set(el, observer);
  },
  unmounted(el) {
    revealObservers.get(el)?.disconnect();
    revealObservers.delete(el);
  },
};

// ---------------------------------------------------------------------------
// v-parallax
// ---------------------------------------------------------------------------
interface ParallaxItem {
  el: HTMLElement;
  speed: number;
  visible: boolean;
}

const parallaxItems = new Set<ParallaxItem>();
let parallaxObserver: IntersectionObserver | null = null;
let parallaxFrame = 0;
let parallaxBound = false;

function parallaxEnabled(): boolean {
  return (
    !window.matchMedia('(prefers-reduced-motion: reduce)').matches && window.innerWidth >= 768
  );
}

function updateParallax() {
  parallaxFrame = 0;
  const enabled = parallaxEnabled();
  const viewport = window.innerHeight || 1;

  for (const item of parallaxItems) {
    if (!enabled || !item.visible) {
      item.el.style.transform = '';
      continue;
    }
    const rect = item.el.getBoundingClientRect();
    const progress = (rect.top + rect.height / 2 - viewport / 2) / viewport;
    const clamped = Math.max(-1, Math.min(1, progress));
    const offset = clamped * item.speed * 420;
    item.el.style.transform = `translate3d(0, ${offset.toFixed(2)}px, 0)`;
  }
}

function requestParallax() {
  if (parallaxFrame) return;
  parallaxFrame = window.requestAnimationFrame(updateParallax);
}

function bindParallax() {
  if (parallaxBound) return;
  parallaxBound = true;
  window.addEventListener('scroll', requestParallax, { passive: true });
  window.addEventListener('resize', requestParallax, { passive: true });
  parallaxObserver = new IntersectionObserver(
    (entries) => {
      for (const entry of entries) {
        const item = (entry.target as HTMLElement & { __parallaxItem?: ParallaxItem }).__parallaxItem;
        if (item) item.visible = entry.isIntersecting;
      }
      requestParallax();
    },
    { rootMargin: '20% 0px' },
  );
}

function unbindParallaxIfEmpty() {
  if (parallaxItems.size > 0 || !parallaxBound) return;
  window.removeEventListener('scroll', requestParallax);
  window.removeEventListener('resize', requestParallax);
  parallaxObserver?.disconnect();
  parallaxObserver = null;
  parallaxBound = false;
}

const parallax: Directive<HTMLElement, number | undefined> = {
  getSSRProps: () => ({}),
  mounted(el, binding) {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (reduced) return;

    bindParallax();
    const item: ParallaxItem = {
      el,
      speed: typeof binding.value === 'number' ? binding.value : 0.16,
      visible: true,
    };
    (el as HTMLElement & { __parallaxItem?: ParallaxItem }).__parallaxItem = item;
    parallaxItems.add(item);
    parallaxObserver?.observe(el);
    requestParallax();
  },
  unmounted(el) {
    const holder = el as HTMLElement & { __parallaxItem?: ParallaxItem };
    if (holder.__parallaxItem) {
      parallaxItems.delete(holder.__parallaxItem);
      delete holder.__parallaxItem;
    }
    parallaxObserver?.unobserve(el);
    unbindParallaxIfEmpty();
  },
};

export default defineNuxtPlugin((nuxtApp) => {
  nuxtApp.vueApp.directive('reveal', reveal);
  nuxtApp.vueApp.directive('parallax', parallax);
});
