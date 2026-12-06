import { DEFAULT_SIMULATOR_CONFIG } from '../data/simulatorPresets';
import type { SemestaMode, SetOperation, SimulatorConfig, SimulatorMode } from '../types/bayanset';

const VALID_OPS: SetOperation[] = ['union', 'inter', 'diffAB', 'diffBA', 'diffCA', 'compA', 'compB', 'compC'];

function sanitizeMembers(value: unknown, fallback: string[]): string[] {
  if (!Array.isArray(value)) return [...fallback];
  return Array.from(
    new Set(
      value
        .filter((item): item is string => typeof item === 'string')
        .map((s) => s.trim())
        .filter(Boolean)
    )
  ).slice(0, 30);
}

function sanitizeCard(value: unknown, fallback: number): number {
  const num = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(num) || num < 0) return fallback;
  return Math.floor(num);
}

export function sanitizeSimulatorConfig(raw: unknown): SimulatorConfig | null {
  if (!raw || typeof raw !== 'object') return null;
  const obj = raw as Record<string, unknown>;

  const setCount: 2 | 3 = obj.setCount === 3 ? 3 : 2;
  const mode: SimulatorMode = obj.mode === 'kardinalitas' ? 'kardinalitas' : 'anggota';
  const semestaMode: SemestaMode = obj.semestaMode === 'manual' ? 'manual' : 'auto';

  let op: SetOperation | null =
    typeof obj.op === 'string' && VALID_OPS.includes(obj.op as SetOperation) ? (obj.op as SetOperation) : null;
  if (setCount === 2 && (op === 'diffCA' || op === 'compC')) {
    op = null;
  }

  const labelA =
    typeof obj.labelA === 'string' && obj.labelA.trim() ? obj.labelA.trim() : DEFAULT_SIMULATOR_CONFIG.labelA;
  const labelB =
    typeof obj.labelB === 'string' && obj.labelB.trim() ? obj.labelB.trim() : DEFAULT_SIMULATOR_CONFIG.labelB;
  const labelC =
    typeof obj.labelC === 'string' && obj.labelC.trim() ? obj.labelC.trim() : DEFAULT_SIMULATOR_CONFIG.labelC;

  return {
    setCount,
    mode,
    semestaMode,
    op,
    setA: sanitizeMembers(obj.setA, DEFAULT_SIMULATOR_CONFIG.setA),
    setB: sanitizeMembers(obj.setB, DEFAULT_SIMULATOR_CONFIG.setB),
    setC: sanitizeMembers(obj.setC, DEFAULT_SIMULATOR_CONFIG.setC),
    setS: sanitizeMembers(obj.setS, DEFAULT_SIMULATOR_CONFIG.setS),
    labelA,
    labelB,
    labelC,
    cardNs: sanitizeCard(obj.cardNs, DEFAULT_SIMULATOR_CONFIG.cardNs),
    cardNa: sanitizeCard(obj.cardNa, DEFAULT_SIMULATOR_CONFIG.cardNa),
    cardNb: sanitizeCard(obj.cardNb, DEFAULT_SIMULATOR_CONFIG.cardNb),
    cardNc: sanitizeCard(obj.cardNc, DEFAULT_SIMULATOR_CONFIG.cardNc),
    cardNab: sanitizeCard(obj.cardNab, DEFAULT_SIMULATOR_CONFIG.cardNab),
    cardNac: sanitizeCard(obj.cardNac, DEFAULT_SIMULATOR_CONFIG.cardNac),
    cardNbc: sanitizeCard(obj.cardNbc, DEFAULT_SIMULATOR_CONFIG.cardNbc),
    cardNabc: sanitizeCard(obj.cardNabc, DEFAULT_SIMULATOR_CONFIG.cardNabc),
    activePresetId: typeof obj.activePresetId === 'string' ? obj.activePresetId : null,
  };
}

function toBase64Url(text: string): string {
  const bytes = new TextEncoder().encode(text);
  let binary = '';
  for (let i = 0; i < bytes.length; i += 1) {
    binary += String.fromCharCode(bytes[i]);
  }
  return btoa(binary).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
}

function fromBase64Url(encoded: string): string {
  const padded = encoded.replace(/-/g, '+').replace(/_/g, '/') + '==='.slice((encoded.length + 3) % 4);
  const binary = atob(padded);
  const bytes = new Uint8Array(binary.length);
  for (let i = 0; i < binary.length; i += 1) {
    bytes[i] = binary.charCodeAt(i);
  }
  return new TextDecoder().decode(bytes);
}

export function encodeSimulatorConfig(config: SimulatorConfig): string {
  return toBase64Url(JSON.stringify(config));
}

export function decodeSimulatorConfigFromHash(hash: string): SimulatorConfig | null {
  try {
    const clean = hash.replace(/^#/, '');
    const queryIdx = clean.indexOf('?');
    if (queryIdx === -1) return null;
    const page = clean.slice(0, queryIdx);
    if (page !== 'simulator') return null;

    const params = new URLSearchParams(clean.slice(queryIdx + 1));
    const encoded = params.get('cfg');
    if (!encoded) return null;

    const decodedJson = fromBase64Url(encoded);
    const parsed = JSON.parse(decodedJson);
    return sanitizeSimulatorConfig(parsed);
  } catch {
    return null;
  }
}

export function buildShareableSimulatorUrl(config: SimulatorConfig): string {
  const encoded = encodeSimulatorConfig(config);
  return `${window.location.origin}${window.location.pathname}#simulator?cfg=${encoded}`;
}

export function exportSimulatorConfigJson(config: SimulatorConfig): void {
  const payload = {
    app: 'BayanSet',
    version: 1,
    exportedAt: new Date().toISOString(),
    config,
  };
  const blob = new Blob([JSON.stringify(payload, null, 2)], { type: 'application/json;charset=utf-8' });
  const url = URL.createObjectURL(blob);
  const dateStamp = new Date().toISOString().slice(0, 10);
  const link = document.createElement('a');
  link.href = url;
  link.download = `bayanset-simulator-${dateStamp}.json`;
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  URL.revokeObjectURL(url);
}

export function parseSimulatorConfigJson(rawText: string): SimulatorConfig | null {
  try {
    const parsed = JSON.parse(rawText) as Record<string, unknown> | null;
    if (!parsed || typeof parsed !== 'object') return null;
    if ('config' in parsed && parsed.config && typeof parsed.config === 'object') {
      return sanitizeSimulatorConfig(parsed.config);
    }
    return sanitizeSimulatorConfig(parsed);
  } catch {
    return null;
  }
}
