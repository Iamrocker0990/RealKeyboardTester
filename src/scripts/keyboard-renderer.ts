/**
 * Keyboard rendering and UI updates
 */

import type { KeyboardState } from './keyboard-state';
import { LABEL_MAP } from './keyboard-state';

function escapeHtml(value: string): string {
  return value.replace(/[&<>"']/g, (char) => {
    switch (char) {
      case '&':
        return '&amp;';
      case '<':
        return '&lt;';
      case '>':
        return '&gt;';
      case '"':
        return '&quot;';
      default:
        return '&#39;';
    }
  });
}

export interface DOMElements {
  surface: HTMLElement;
  totalPresses: HTMLElement;
  issueCount: HTMLElement;
  maxRollover: HTMLElement;
  durationLabel: HTMLElement;
  inputLatency: HTMLElement;
  heldKeys: HTMLElement;
  lastKey: HTMLElement;
  layoutSelect?: HTMLSelectElement;
}

export function renderKeyboard(
  state: KeyboardState,
  keyboardLayouts: Record<string, string[][]>,
  keyWidths: Record<string, string>,
  surface: HTMLElement
): void {
  const rows = keyboardLayouts[state.layout];
  const seenKeys: Record<string, number> = {};

  surface.innerHTML = rows
    .map((row, rowIndex) => {
      const rowHtml = row
        .map((key) => {
          const widthClass = keyWidths[key] || 'w-12';
          const occurrence = seenKeys[key] || 0;
          seenKeys[key] = occurrence + 1;
          const keyId = `${key}:${occurrence}`;
          const isActive = state.active.has(keyId);
          const isTested = state.tested.has(keyId);
          const isClicked = state.clicked.has(keyId);
          const roleClass = [
            isActive && 'is-pressed',
            isClicked && 'is-clicked',
            !isActive && !isClicked && isTested && 'is-tested',
          ]
            .filter(Boolean)
            .join(' ');
          const label = LABEL_MAP[key] || key;
          const safeKey = escapeHtml(key);
          const safeKeyId = escapeHtml(keyId);
          const safeLabel = escapeHtml(label);
          return `<div class="keycap ${widthClass} ${roleClass}" data-key="${safeKey}" data-key-id="${safeKeyId}" aria-label="${safeLabel}" role="img">${safeLabel}</div>`;
        })
        .join('');
      return `<div class="keyboard-row ${rowIndex === 0 ? 'function-row' : ''}">${rowHtml}</div>`;
    })
    .join('');
}

export function updateSummary(state: KeyboardState, elements: DOMElements): void {
  const elapsed = Math.max(1, Math.floor((Date.now() - state.startedAt) / 1000));
  const minutes = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const seconds = String(elapsed % 60).padStart(2, '0');

  elements.durationLabel.textContent = `${minutes}:${seconds}`;
  elements.totalPresses.textContent = String(state.keysPressed);
  elements.issueCount.textContent = String(state.stuck);
  elements.maxRollover.textContent = String(state.maxSimultaneous);
  elements.heldKeys.textContent = state.active.size
    ? [...state.active].map((keyId) => keyId.split(':')[0]).join(', ')
    : 'None';
  elements.inputLatency.textContent = state.latencySamples.length
    ? `${Math.round(state.latencySamples.reduce((sum, sample) => sum + sample, 0) / state.latencySamples.length)} ms`
    : '—';
}

export function updateLastKey(elements: DOMElements, label: string): void {
  elements.lastKey.textContent = label;
}
