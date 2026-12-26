import { nextTick, watch } from 'vue';
import type { Ref } from 'vue';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

/**
 * Ловушка фокуса для модальных слоёв: удерживает Tab внутри контейнера,
 * запоминает активный элемент до открытия и возвращает фокус после закрытия.
 */
export function useFocusTrap(container: Ref<HTMLElement | null>, isActive: Ref<boolean>) {
  let previous: HTMLElement | null = null;

  function getFocusable(): HTMLElement[] {
    const root = container.value;
    if (!root) return [];
    return Array.from(root.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)).filter(
      (el) => !el.hasAttribute('disabled') && el.getAttribute('aria-hidden') !== 'true',
    );
  }

  function onKeydown(event: KeyboardEvent) {
    if (event.key !== 'Tab' || !isActive.value) return;
    const root = container.value;
    if (!root) return;

    const nodes = getFocusable();
    if (nodes.length === 0) {
      event.preventDefault();
      root.focus({ preventScroll: true });
      return;
    }

    const first = nodes[0]!;
    const last = nodes[nodes.length - 1]!;
    const current = document.activeElement;

    if (event.shiftKey) {
      if (current === first || !root.contains(current)) {
        event.preventDefault();
        last.focus();
      }
    } else if (current === last || !root.contains(current)) {
      event.preventDefault();
      first.focus();
    }
  }

  function activate() {
    previous = document.activeElement instanceof HTMLElement ? document.activeElement : null;
    document.addEventListener('keydown', onKeydown, true);
    nextTick(() => {
      const root = container.value;
      if (!root) return;
      const target =
        root.querySelector<HTMLElement>('[data-autofocus]') || getFocusable()[0] || root;
      target.focus({ preventScroll: true });
    });
  }

  function deactivate() {
    document.removeEventListener('keydown', onKeydown, true);
    previous?.focus({ preventScroll: true });
    previous = null;
  }

  watch(
    isActive,
    (active) => {
      if (active) activate();
      else deactivate();
    },
    { flush: 'post' },
  );
}
