/**
 * Keyboard event handling and key mapping
 */

import type { KeyboardState, KeyEventInfo } from './keyboard-state';
import { CODE_MAP, KEY_MAP, SIDE_INDEX_MAP, LABEL_MAP } from './keyboard-state';

export function getEventKey(event: KeyboardEvent): KeyEventInfo {
  const label = CODE_MAP[event.code] || KEY_MAP[event.key] || (event.key.length === 1 ? event.key.toUpperCase() : event.key || event.code || 'Key');
  const sideIndex = SIDE_INDEX_MAP[event.code];
  return {
    id: `${label}:${sideIndex === undefined ? 0 : sideIndex}`,
    label,
  };
}

export interface KeyboardEventHandlers {
  onStateChange?: () => void;
  onRender?: () => void;
}

export function initKeyboardListeners(
  state: KeyboardState,
  keyboardLayouts: Record<string, string[][]>,
  handlers: KeyboardEventHandlers = {}
): () => void {
  function isTestingTarget(event: Event): boolean {
    const target = event.target;
    if (!(target instanceof Element)) return true;
    return !target.matches('input, select, textarea, a, button:not(.keycap)');
  }

  function handleKeyDown(event: KeyboardEvent): void {
    if (state.paused || !isTestingTarget(event)) return;
    event.preventDefault?.();

    if (event.code === 'ControlLeft' && event.getModifierState?.('AltGraph') && !state.active.has('Ctrl:0')) {
      state.suppressedAltGraphCtrl = true;
      return;
    }

    const { id, label: displayKey } = getEventKey(event);
    const wasActive = state.active.has(id);

    if (event.repeat && wasActive) {
      return;
    }

    if (state.lastEventAt && event.timeStamp > state.lastEventAt) {
      const interval = event.timeStamp - state.lastEventAt;
      if (interval < 2000) state.latencySamples.push(interval);
      state.latencySamples = state.latencySamples.slice(-32);
    }
    state.lastEventAt = event.timeStamp;

    state.keysPressed += 1;
    state.active.add(id);
    state.tested.add(id);
    state.maxSimultaneous = Math.max(state.maxSimultaneous, state.active.size);

    if (event.repeat || wasActive) {
      state.stuck += 1;
    }

    if (!keyboardLayouts[state.layout].flat().includes(displayKey)) {
      state.unexpected += 1;
    }

    handlers.onStateChange?.();
    handlers.onRender?.();
  }

  function handleKeyUp(event: KeyboardEvent): void {
    if (!isTestingTarget(event)) return;
    event.preventDefault?.();

    const { id } = getEventKey(event);
    if (id === 'Ctrl:0' && state.suppressedAltGraphCtrl) {
      state.suppressedAltGraphCtrl = false;
      return;
    }

    state.active.delete(id);
    handlers.onStateChange?.();
    handlers.onRender?.();
  }

  window.addEventListener('keydown', handleKeyDown as EventListener, { capture: true });
  window.addEventListener('keyup', handleKeyUp as EventListener, { capture: true });

  // Return cleanup function
  return () => {
    window.removeEventListener('keydown', handleKeyDown as EventListener, { capture: true });
    window.removeEventListener('keyup', handleKeyUp as EventListener, { capture: true });
  };
}
