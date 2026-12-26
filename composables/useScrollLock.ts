/**
 * Блокировка прокрутки страницы для модальных слоёв (меню, лайтбокс).
 * Счётчик позволяет вложенным слоям не разблокировать страницу раньше времени.
 */
let lockCount = 0;

export function useScrollLock() {
  function lock() {
    if (!import.meta.client) return;
    lockCount += 1;
    document.body.classList.add('is-locked');
  }

  function unlock() {
    if (!import.meta.client) return;
    lockCount = Math.max(0, lockCount - 1);
    if (lockCount === 0) document.body.classList.remove('is-locked');
  }

  return { lock, unlock };
}
