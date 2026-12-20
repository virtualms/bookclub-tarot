import { TAROT_DECK, getCardById } from '../data/deck';
import { getUiCopy } from '../data/i18n';
import { NARRATIVE_MODIFIERS, getModifierById } from '../data/positions';
import { formatDiscussionGuide } from '../domain/discussion-guide';
import {
  MAX_SPREAD_CARDS,
  closeCardDetail,
  createInitialReadingState,
  dealQuickSpread,
  drawNextCard,
  openCardDetail,
  randomizeCardModifier,
  resetReading,
  setCardModifier,
  setCopyStatus,
  setLocale,
  stepCardDetail,
} from '../domain/reading';
import type { RandomGenerator } from '../domain/shuffle';
import type { Locale, ModifierId, ReadingState, SlotNumber } from '../domain/types';
import { loadReadingSession, saveReadingSession } from '../storage/session-storage';
import { copyTextToClipboard, renderCopyFallbackContent } from './clipboard';
import { renderCardDetailContent } from './render-detail-dialog';
import { renderReadingTable } from './render-table';

export interface AppControllerOptions {
  readonly root: HTMLElement;
  readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  readonly rng?: RandomGenerator;
  readonly copyFn?: (text: string) => Promise<boolean>;
}

function showModalSafe(dialog: HTMLDialogElement): void {
  if (typeof dialog.showModal === 'function') {
    if (!dialog.open) {
      dialog.showModal();
    }
  } else {
    dialog.setAttribute('open', '');
  }
}

function closeModalSafe(dialog: HTMLDialogElement): void {
  if (typeof dialog.close === 'function') {
    if (dialog.open) {
      dialog.close();
    }
  } else {
    dialog.removeAttribute('open');
  }
}

export class BookclubTarotApp {
  private readonly root: HTMLElement;
  private readonly storage?: Pick<Storage, 'getItem' | 'setItem'>;
  private readonly rng?: RandomGenerator;
  private readonly copyFn: (text: string) => Promise<boolean>;

  private state: ReadingState;
  private tableContainer: HTMLDivElement;
  private liveRegion: HTMLDivElement;
  private detailDialog: HTMLDialogElement;
  private fallbackDialog: HTMLDialogElement;
  private lastTriggerCardIndex: number | null = null;
  private lastCopyTriggerEl: HTMLElement | null = null;
  private fallbackGuideText = '';

  constructor(options: AppControllerOptions) {
    this.root = options.root;
    this.storage = options.storage;
    this.rng = options.rng;
    this.copyFn = options.copyFn ?? copyTextToClipboard;

    const restored = loadReadingSession(this.storage);
    this.state = createInitialReadingState(restored, this.rng);

    this.root.innerHTML = '';

    this.tableContainer = document.createElement('div');
    this.liveRegion = document.createElement('div');
    this.liveRegion.className = 'sr-only';
    this.liveRegion.setAttribute('aria-live', 'polite');
    this.liveRegion.setAttribute('aria-atomic', 'true');

    this.detailDialog = document.createElement('dialog');
    this.detailDialog.className = 'tarot-dialog';
    this.detailDialog.setAttribute('aria-modal', 'true');
    this.detailDialog.setAttribute('aria-labelledby', 'card-detail-title');

    this.fallbackDialog = document.createElement('dialog');
    this.fallbackDialog.className = 'tarot-dialog tarot-dialog--compact';
    this.fallbackDialog.setAttribute('aria-modal', 'true');
    this.fallbackDialog.setAttribute('aria-labelledby', 'copy-fallback-title');

    this.root.append(
      this.tableContainer,
      this.liveRegion,
      this.detailDialog,
      this.fallbackDialog,
    );

    this.bindEvents();
    this.syncDocumentMeta();
    this.renderTable(new Set());
  }

  public getState(): ReadingState {
    return this.state;
  }

  private bindEvents(): void {
    this.tableContainer.addEventListener('click', (event) => {
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-action]',
      );
      if (!target) return;

      const action = target.dataset.action;
      if (action === 'draw-one') {
        this.handleDrawOne();
      } else if (action === 'quick-deal') {
        const count = Number(target.dataset.count) as SlotNumber;
        this.handleQuickDeal(count);
      } else if (action === 'open-card') {
        const idx = Number(target.dataset.cardIndex);
        this.handleOpenCard(idx);
      } else if (action === 'random-modifier') {
        const idx = Number(target.dataset.cardIndex);
        this.handleRandomModifier(idx);
      } else if (action === 'reset-reading') {
        this.handleReset();
      } else if (action === 'set-locale') {
        const locale = target.dataset.locale as Locale;
        this.handleSetLocale(locale);
      } else if (action === 'copy-guide') {
        this.lastCopyTriggerEl = target;
        void this.handleCopyGuide();
      }
    });

    this.tableContainer.addEventListener('change', (event) => {
      const target = event.target;
      if (
        target instanceof HTMLSelectElement &&
        target.dataset.action === 'select-modifier'
      ) {
        const idx = Number(target.dataset.cardIndex);
        const rawValue = target.value;
        this.handleSetModifier(idx, rawValue ? (rawValue as ModifierId) : null);
      }
    });

    this.detailDialog.addEventListener('click', (event) => {
      if (event.target === this.detailDialog) {
        this.handleCloseDetail();
        return;
      }

      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-action]',
      );
      if (!target) return;

      const action = target.dataset.action;
      if (action === 'close-dialog') {
        this.handleCloseDetail();
      } else if (action === 'prev-card') {
        this.handleStepDetail(-1);
      } else if (action === 'next-card') {
        this.handleStepDetail(1);
      } else if (action === 'toggle-modifier') {
        const idx = Number(target.dataset.cardIndex);
        const modId = target.dataset.modifierId as ModifierId;
        const currentMod = this.state.drawn[idx]?.modifierId ?? null;
        this.handleSetModifier(idx, currentMod === modId ? null : modId);
      } else if (action === 'random-modifier') {
        const idx = Number(target.dataset.cardIndex);
        this.handleRandomModifier(idx);
      }
    });

    this.detailDialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.handleCloseDetail();
    });

    this.detailDialog.addEventListener('keydown', (event) => {
      if (this.state.activeCardIndex === null) return;
      if (event.key === 'ArrowLeft') {
        event.preventDefault();
        this.handleStepDetail(-1);
      } else if (event.key === 'ArrowRight') {
        event.preventDefault();
        this.handleStepDetail(1);
      } else if (event.key === 'Escape') {
        event.preventDefault();
        this.handleCloseDetail();
      }
    });

    this.fallbackDialog.addEventListener('click', (event) => {
      if (event.target === this.fallbackDialog) {
        this.closeFallbackDialog();
        return;
      }
      const target = (event.target as HTMLElement | null)?.closest<HTMLElement>(
        '[data-action]',
      );
      if (!target) return;

      if (target.dataset.action === 'close-fallback') {
        this.closeFallbackDialog();
      } else if (target.dataset.action === 'select-fallback-text') {
        const textarea =
          this.fallbackDialog.querySelector<HTMLTextAreaElement>('.fallback-textarea');
        textarea?.focus();
        textarea?.select();
      }
    });

    this.fallbackDialog.addEventListener('cancel', (event) => {
      event.preventDefault();
      this.closeFallbackDialog();
    });

    this.fallbackDialog.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        event.preventDefault();
        this.closeFallbackDialog();
      }
    });

    // Graceful broken-image fallback without console noise
    this.root.addEventListener(
      'error',
      (event) => {
        const img = event.target;
        if (img instanceof HTMLImageElement) {
          img.classList.add('tarot-card-img--broken');
        }
      },
      true,
    );
  }

  private handleDrawOne(): void {
    const prevLength = this.state.drawn.length;
    const next = drawNextCard(this.state);
    const copy = getUiCopy(this.state.locale);

    if (next === this.state) {
      this.announce(copy.announceLimitReached);
      return;
    }

    this.state = next;
    saveReadingSession(this.state, this.storage);
    this.renderTable(new Set([prevLength]));

    const drawnSlot = this.state.drawn[prevLength];
    if (drawnSlot) {
      const card = getCardById(drawnSlot.cardId);
      const message =
        this.state.drawn.length >= MAX_SPREAD_CARDS
          ? `${copy.announceDrawn(card.title[this.state.locale], this.state.drawn.length, MAX_SPREAD_CARDS)} ${copy.announceLimitReached}`
          : copy.announceDrawn(
              card.title[this.state.locale],
              this.state.drawn.length,
              MAX_SPREAD_CARDS,
            );
      this.announce(message);
    }
  }

  private handleQuickDeal(count: SlotNumber): void {
    const next = dealQuickSpread(this.state, count);
    if (next === this.state) return;

    this.state = next;
    saveReadingSession(this.state, this.storage);
    const newlyDrawn = new Set(this.state.drawn.map((_, idx) => idx));
    this.renderTable(newlyDrawn);

    const copy = getUiCopy(this.state.locale);
    this.announce(copy.announceDealt(this.state.drawn.length, MAX_SPREAD_CARDS));
  }

  private handleSetModifier(index: number, modifierId: ModifierId | null): void {
    const next = setCardModifier(this.state, index, modifierId);
    if (next === this.state) return;

    this.state = next;
    saveReadingSession(this.state, this.storage);
    this.renderTable(new Set());
    if (this.state.activeCardIndex !== null) {
      this.renderDetailDialog();
    }

    const slot = this.state.drawn[index];
    if (slot) {
      const card = getCardById(slot.cardId);
      const copy = getUiCopy(this.state.locale);
      if (slot.modifierId) {
        const mod = getModifierById(slot.modifierId);
        this.announce(
          copy.announceModifierApplied(
            card.title[this.state.locale],
            mod.label[this.state.locale],
          ),
        );
      } else {
        this.announce(copy.announceModifierCleared(card.title[this.state.locale]));
      }
    }
  }

  private handleRandomModifier(index: number): void {
    const next = randomizeCardModifier(this.state, index, this.rng);
    if (next === this.state) return;

    this.state = next;
    saveReadingSession(this.state, this.storage);
    this.renderTable(new Set());
    if (this.state.activeCardIndex !== null) {
      this.renderDetailDialog();
    }

    const slot = this.state.drawn[index];
    if (slot?.modifierId) {
      const card = getCardById(slot.cardId);
      const mod = getModifierById(slot.modifierId);
      const copy = getUiCopy(this.state.locale);
      this.announce(
        copy.announceModifierApplied(
          card.title[this.state.locale],
          mod.label[this.state.locale],
        ),
      );
    }
  }

  private handleOpenCard(index: number): void {
    const next = openCardDetail(this.state, index);
    if (next.activeCardIndex === null) return;

    this.lastTriggerCardIndex = index;
    this.state = next;
    this.renderDetailDialog();
    showModalSafe(this.detailDialog);

    const closeBtn = this.detailDialog.querySelector<HTMLButtonElement>(
      '[data-action="close-dialog"]',
    );
    closeBtn?.focus();
  }

  private handleStepDetail(delta: -1 | 1): void {
    const next = stepCardDetail(this.state, delta);
    if (next === this.state) return;

    this.state = next;
    this.lastTriggerCardIndex = next.activeCardIndex;
    this.renderDetailDialog();

    const slot =
      next.activeCardIndex !== null ? next.drawn[next.activeCardIndex] : undefined;
    if (slot) {
      const card = getCardById(slot.cardId);
      const copy = getUiCopy(this.state.locale);
      this.announce(
        `${copy.dialogPositionBadge((next.activeCardIndex ?? 0) + 1, next.drawn.length)}: ${card.title[this.state.locale]}`,
      );
    }
  }

  private handleCloseDetail(): void {
    const restoreIndex = this.lastTriggerCardIndex ?? this.state.activeCardIndex;
    this.state = closeCardDetail(this.state);
    closeModalSafe(this.detailDialog);

    if (restoreIndex !== null) {
      const triggerBtn = this.tableContainer.querySelector<HTMLButtonElement>(
        `[data-action="open-card"][data-card-index="${restoreIndex}"]`,
      );
      triggerBtn?.focus();
    }
  }

  private handleReset(): void {
    this.state = resetReading(this.state, this.rng);
    this.lastTriggerCardIndex = null;
    closeModalSafe(this.detailDialog);
    closeModalSafe(this.fallbackDialog);
    saveReadingSession(this.state, this.storage);
    this.renderTable(new Set());

    const copy = getUiCopy(this.state.locale);
    this.announce(copy.announceReset);
  }

  private handleSetLocale(locale: Locale): void {
    const next = setLocale(this.state, locale);
    if (next === this.state) return;

    this.state = next;
    saveReadingSession(this.state, this.storage);
    this.syncDocumentMeta();
    this.renderTable(new Set());

    if (this.state.activeCardIndex !== null) {
      this.renderDetailDialog();
    }
    if (this.fallbackDialog.open && this.state.drawn.length > 0) {
      this.fallbackGuideText = formatDiscussionGuide(
        this.state,
        TAROT_DECK,
        NARRATIVE_MODIFIERS,
      );
      this.fallbackDialog.innerHTML = renderCopyFallbackContent(
        this.fallbackGuideText,
        this.state.locale,
      );
    }
  }

  private async handleCopyGuide(): Promise<void> {
    if (this.state.drawn.length === 0) return;

    const formatted = formatDiscussionGuide(this.state, TAROT_DECK, NARRATIVE_MODIFIERS);
    const ok = await this.copyFn(formatted);
    const copy = getUiCopy(this.state.locale);

    if (ok) {
      this.state = setCopyStatus(this.state, 'copied');
      this.renderTable(new Set());
      this.announce(copy.copySuccessToast);
      return;
    }

    this.state = setCopyStatus(this.state, 'fallback');
    this.fallbackGuideText = formatted;
    this.fallbackDialog.innerHTML = renderCopyFallbackContent(
      formatted,
      this.state.locale,
    );
    showModalSafe(this.fallbackDialog);
    const textarea =
      this.fallbackDialog.querySelector<HTMLTextAreaElement>('.fallback-textarea');
    textarea?.focus();
    textarea?.select();
    this.announce(copy.copyFallbackHint);
  }

  private closeFallbackDialog(): void {
    closeModalSafe(this.fallbackDialog);
    this.state = setCopyStatus(this.state, 'idle');
    this.lastCopyTriggerEl?.focus();
  }

  private syncDocumentMeta(): void {
    if (typeof document !== 'undefined') {
      document.documentElement.lang = this.state.locale;
      document.title = getUiCopy(this.state.locale).appTitle;
    }
  }

  private renderTable(newlyDrawnIndices: ReadonlySet<number>): void {
    this.tableContainer.innerHTML = renderReadingTable({
      state: this.state,
      newlyDrawnIndices,
    });
  }

  private renderDetailDialog(): void {
    this.detailDialog.innerHTML = renderCardDetailContent(this.state);
  }

  private announce(message: string): void {
    this.liveRegion.textContent = '';
    this.liveRegion.textContent = message;
  }
}

export function mountBookclubTarotApp(options: AppControllerOptions): BookclubTarotApp {
  return new BookclubTarotApp(options);
}
