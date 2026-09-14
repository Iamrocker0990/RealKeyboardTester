/**
 * Keyboard state management and types
 */

export type KeyboardLayout = 'ansi' | 'tkl' | 'compact75' | 'compact65' | 'compact60' | 'mac';

export interface KeyboardState {
  layout: KeyboardLayout;
  keysPressed: number;
  active: Set<string>;
  tested: Set<string>;
  suppressedAltGraphCtrl: boolean;
  clicked: Set<string>;
  startedAt: number;
  maxSimultaneous: number;
  stuck: number;
  paused: boolean;
  lastEventAt: number;
  latencySamples: number[];
  unexpected: number;
}

export interface KeyEventInfo {
  id: string;
  label: string;
}

export const LABEL_MAP: Record<string, string> = {
  Esc: 'Esc', F1: 'F1', F2: 'F2', F3: 'F3', F4: 'F4', F5: 'F5', F6: 'F6', F7: 'F7', F8: 'F8', F9: 'F9', F10: 'F10', F11: 'F11', F12: 'F12',
  PrtSc: 'PrtSc', ScrLk: 'ScrLk', Pause: 'Pause', '1': '1', '2': '2', '3': '3', '4': '4', '5': '5', '6': '6', '7': '7', '8': '8', '9': '9', '0': '0',
  '-': '-', '=': '=', '`': '`', '\\': '\\', '[': '[', ']': ']', ';': ';', "'": "'", ',': ',', '.': '.', '/': '/',
  Backspace: 'Backspace', Tab: 'Tab', Caps: 'Caps', Enter: 'Enter', Shift: 'Shift', Ctrl: 'Ctrl', Win: 'Win', Alt: 'Alt', Space: 'Space', Del: 'Del',
  Delete: 'Del', Return: 'Return', Fn: 'Fn', '⌘': '⌘', '↑': '↑', '↓': '↓', '←': '←', '→': '→', Q: 'Q', W: 'W', E: 'E', R: 'R', T: 'T', Y: 'Y', U: 'U', I: 'I', O: 'O', P: 'P',
  A: 'A', S: 'S', D: 'D', F: 'F', G: 'G', H: 'H', J: 'J', K: 'K', L: 'L', Z: 'Z', X: 'X', C: 'C', V: 'V', B: 'B', N: 'N', M: 'M',
};

export const CODE_MAP: Record<string, string> = {
  Escape: 'Esc', Backquote: '`', Backspace: 'Backspace', Tab: 'Tab', Delete: 'Del', CapsLock: 'Caps', Enter: 'Enter',
  ShiftLeft: 'Shift', ShiftRight: 'Shift', ControlLeft: 'Ctrl', ControlRight: 'Ctrl', MetaLeft: 'Win', MetaRight: 'Win',
  AltLeft: 'Alt', AltRight: 'Alt', Space: 'Space', ContextMenu: 'Fn', ArrowUp: '↑', ArrowDown: '↓', ArrowLeft: '←', ArrowRight: '→',
  PrintScreen: 'PrtSc', ScrollLock: 'ScrLk', Pause: 'Pause',
};

export const KEY_MAP: Record<string, string> = {
  Meta: 'Win',
  AltGraph: 'Alt',
  Fn: 'Fn',
  Function: 'Fn',
};

export const SIDE_INDEX_MAP: Record<string, number> = {
  ShiftLeft: 0, ShiftRight: 1, ControlLeft: 0, ControlRight: 1,
  AltLeft: 0, AltRight: 1, MetaLeft: 0, MetaRight: 1,
};

export function createKeyboardState(): KeyboardState {
  return {
    layout: 'ansi',
    keysPressed: 0,
    active: new Set(),
    tested: new Set(),
    suppressedAltGraphCtrl: false,
    clicked: new Set(),
    startedAt: Date.now(),
    maxSimultaneous: 0,
    stuck: 0,
    paused: false,
    lastEventAt: 0,
    latencySamples: [],
    unexpected: 0,
  };
}

export function resetKeyboardState(state: KeyboardState): void {
  state.keysPressed = 0;
  state.active = new Set();
  state.tested = new Set();
  state.clicked = new Set();
  state.suppressedAltGraphCtrl = false;
  state.startedAt = Date.now();
  state.maxSimultaneous = 0;
  state.stuck = 0;
  state.lastEventAt = 0;
  state.latencySamples = [];
  state.unexpected = 0;
}
