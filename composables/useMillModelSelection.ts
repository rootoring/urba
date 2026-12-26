import { nextTick } from 'vue';
import type { MillModelId } from '~/types/content';

/**
 * Общее состояние выбранной модели для карточек (#models)
 * и блока характеристик (#specs).
 */
export function useMillModelSelection() {
  const selectedId = useState<MillModelId>('mill-model-selected', () => 'large');

  /** Выбрать модель, плавно прокрутить к характеристикам и перевести фокус на их заголовок. */
  async function showModelSpecs(id: MillModelId) {
    selectedId.value = id;
    if (!import.meta.client) return;

    const target = document.getElementById('specs');
    if (!target) return;

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    target.scrollIntoView({
      behavior: reduceMotion ? 'auto' : 'smooth',
      block: 'start',
    });

    if (window.location.hash !== '#specs') {
      window.history.replaceState(null, '', '#specs');
    }

    await nextTick();
    target.querySelector<HTMLElement>('[data-specs-model]')?.focus({ preventScroll: true });
  }

  return { selectedId, showModelSpecs };
}
