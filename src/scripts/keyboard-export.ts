/**
 * Keyboard session export and reporting
 */

import type { KeyboardState } from './keyboard-state';

export interface TestReport {
  product: string;
  layout: string;
  keysPressed: number;
  keysTested: number;
  coverage: string;
  maxRollover: number;
  inputLatencyMs: number | null;
  stuckOrChatterEvents: number;
  unexpectedKeyEvents: number;
  generatedAt: string;
}

export function getReport(
  state: KeyboardState,
  layoutName: string,
  keyboardLayouts: Record<string, string[][]>
): TestReport {
  const tested = state.tested.size;
  const total = keyboardLayouts[state.layout].flat().length;
  return {
    product: 'Real Keyboard Tester',
    layout: layoutName,
    keysPressed: state.keysPressed,
    keysTested: tested,
    coverage: `${Math.round((tested / total) * 100)}%`,
    maxRollover: state.maxSimultaneous,
    inputLatencyMs: state.latencySamples.length
      ? Math.round(state.latencySamples.reduce((sum, sample) => sum + sample, 0) / state.latencySamples.length)
      : null,
    stuckOrChatterEvents: state.stuck,
    unexpectedKeyEvents: state.unexpected,
    generatedAt: new Date().toISOString(),
  };
}

export function downloadJSON(report: TestReport): void {
  const blob = new Blob([JSON.stringify(report, null, 2)], { type: 'application/json' });
  const link = document.createElement('a');
  link.href = URL.createObjectURL(blob);
  link.download = 'real-keyboard-tester-report.json';
  link.click();
  URL.revokeObjectURL(link.href);
}

export async function copyToClipboard(report: TestReport): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(JSON.stringify(report, null, 2));
    return true;
  } catch {
    return false;
  }
}
