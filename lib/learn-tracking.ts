"use client";

import { useSyncExternalStore } from "react";

export const COMPLETED_STORAGE_KEY = "ir_learn_completed_v1";
export const QUIZ_STORAGE_KEY = "ir_learn_quiz_v1";
export const SOUND_STORAGE_KEY = "ir_learn_sound_v1";
export const PROGRESS_EVENT = "ir-learn-progress";

export interface StoredQuizAttempt {
  answers: Record<number, number>;
  correct: number;
  answered: number;
  total: number;
  updatedAt: number;
}

export type QuizStatsMap = Record<string, StoredQuizAttempt>;

const EMPTY_QUIZ_MAP: QuizStatsMap = {};
let lastQuizRaw: string | null = null;
let lastQuizParsed: QuizStatsMap = EMPTY_QUIZ_MAP;

function getQuizSnapshot(): QuizStatsMap {
  if (typeof window === "undefined") return EMPTY_QUIZ_MAP;
  try {
    const raw = window.localStorage.getItem(QUIZ_STORAGE_KEY);
    if (raw === lastQuizRaw) return lastQuizParsed;
    lastQuizRaw = raw;
    if (!raw) {
      lastQuizParsed = EMPTY_QUIZ_MAP;
      return lastQuizParsed;
    }
    const parsed = JSON.parse(raw);
    lastQuizParsed =
      parsed && typeof parsed === "object" && !Array.isArray(parsed)
        ? (parsed as QuizStatsMap)
        : EMPTY_QUIZ_MAP;
    return lastQuizParsed;
  } catch {
    return EMPTY_QUIZ_MAP;
  }
}

function subscribeProgress(cb: () => void): () => void {
  if (typeof window === "undefined") return () => {};
  const handler = () => cb();
  window.addEventListener(PROGRESS_EVENT, handler);
  window.addEventListener("storage", handler);
  return () => {
    window.removeEventListener(PROGRESS_EVENT, handler);
    window.removeEventListener("storage", handler);
  };
}

export function readLearnQuizStats(): QuizStatsMap {
  return getQuizSnapshot();
}

export function useLearnQuizStats(): QuizStatsMap {
  return useSyncExternalStore(
    subscribeProgress,
    getQuizSnapshot,
    () => EMPTY_QUIZ_MAP
  );
}

export function readLearnCompletedIds(): string[] {
  if (typeof window === "undefined") return [];
  try {
    const raw = window.localStorage.getItem(COMPLETED_STORAGE_KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed)
      ? parsed.filter((x): x is string => typeof x === "string")
      : [];
  } catch {
    return [];
  }
}

export function notifyProgressChange(): void {
  if (typeof window === "undefined") return;
  window.dispatchEvent(new Event(PROGRESS_EVENT));
}

function postProgressSync(payload: Record<string, unknown>): void {
  if (typeof window === "undefined") return;
  void fetch("/api/learn/progress", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
    keepalive: true,
  }).catch(() => {
    // Silent background sync — never interrupt user reading or quiz
  });
}

export function setLearnChapterComplete(
  chapterId: string,
  completed: boolean,
  syncRemote = true
): void {
  if (typeof window === "undefined" || !chapterId) return;
  const current = readLearnCompletedIds();
  const has = current.includes(chapterId);
  if (completed === has) return;

  const next = completed
    ? [...current, chapterId]
    : current.filter((id) => id !== chapterId);

  try {
    window.localStorage.setItem(COMPLETED_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  notifyProgressChange();

  if (syncRemote) {
    postProgressSync({ action: "complete", chapterId, completed });
  }
}

export function markLearnChapterComplete(chapterId: string): void {
  setLearnChapterComplete(chapterId, true, true);
}

export function saveLearnQuizAttempt(
  chapterId: string,
  attempt: StoredQuizAttempt,
  syncRemote = true
): void {
  if (typeof window === "undefined" || !chapterId) return;
  const current = readLearnQuizStats();
  const next: QuizStatsMap = { ...current, [chapterId]: attempt };
  try {
    window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  notifyProgressChange();

  if (syncRemote) {
    postProgressSync({ action: "quiz", chapterId, attempt });
  }
}

export function resetLearnQuizAttempt(
  chapterId: string,
  syncRemote = true
): void {
  if (typeof window === "undefined" || !chapterId) return;
  const current = readLearnQuizStats();
  if (!current[chapterId]) return;
  const next: QuizStatsMap = { ...current };
  delete next[chapterId];
  try {
    window.localStorage.setItem(QUIZ_STORAGE_KEY, JSON.stringify(next));
  } catch {
    // Ignore storage quota errors
  }
  notifyProgressChange();

  if (syncRemote) {
    postProgressSync({ action: "quiz_reset", chapterId });
  }
}

export async function mergeLocalProgressWithServer(): Promise<void> {
  if (typeof window === "undefined") return;
  const localCompleted = readLearnCompletedIds();
  const localQuizStats = readLearnQuizStats();

  try {
    const res = await fetch("/api/learn/progress", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        action: "merge",
        completed: localCompleted,
        quizStats: localQuizStats,
      }),
    });
    if (!res.ok) return;
    const merged = (await res.json()) as {
      completed?: string[];
      quizStats?: QuizStatsMap;
    };
    if (Array.isArray(merged.completed)) {
      window.localStorage.setItem(
        COMPLETED_STORAGE_KEY,
        JSON.stringify(merged.completed)
      );
    }
    if (merged.quizStats && typeof merged.quizStats === "object") {
      window.localStorage.setItem(
        QUIZ_STORAGE_KEY,
        JSON.stringify(merged.quizStats)
      );
    }
    notifyProgressChange();
  } catch {
    // Ignore offline / unauthenticated
  }
}

export function isQuizSoundEnabled(): boolean {
  if (typeof window === "undefined") return true;
  try {
    return window.localStorage.getItem(SOUND_STORAGE_KEY) !== "off";
  } catch {
    return true;
  }
}

export function setQuizSoundEnabled(enabled: boolean): void {
  if (typeof window === "undefined") return;
  try {
    window.localStorage.setItem(SOUND_STORAGE_KEY, enabled ? "on" : "off");
  } catch {
    // Ignore storage quota errors
  }
  notifyProgressChange();
}

let sharedAudioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === "undefined") return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext })
      .webkitAudioContext;
  if (!Ctx) return null;
  if (!sharedAudioCtx) {
    sharedAudioCtx = new Ctx();
  }
  if (sharedAudioCtx.state === "suspended") {
    void sharedAudioCtx.resume().catch(() => {});
  }
  return sharedAudioCtx;
}

export function playQuizSound(kind: "correct" | "wrong"): void {
  if (!isQuizSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;

    if (kind === "correct") {
      // Clear ascending two-note chime (audible on laptop & mobile speakers)
      const notes = [523.25, 659.25]; // C5 -> E5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.09);
        gain.gain.setValueAtTime(0.0001, now + i * 0.09);
        gain.gain.exponentialRampToValueAtTime(0.52, now + i * 0.09 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.09 + 0.3);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.09);
        osc.stop(now + i * 0.09 + 0.32);
      });
    } else {
      // Crisp two-pulse low-mid descending buzz (380 Hz -> 260 Hz, cuts through small speakers)
      const pulses = [
        { start: 0, from: 380, to: 320, dur: 0.12 },
        { start: 0.13, from: 310, to: 255, dur: 0.18 },
      ];
      pulses.forEach((p) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sawtooth";
        osc.frequency.setValueAtTime(p.from, now + p.start);
        osc.frequency.exponentialRampToValueAtTime(p.to, now + p.start + p.dur);

        const filter = ctx.createBiquadFilter();
        filter.type = "lowpass";
        filter.frequency.setValueAtTime(1400, now + p.start);

        gain.gain.setValueAtTime(0.0001, now + p.start);
        gain.gain.exponentialRampToValueAtTime(0.45, now + p.start + 0.012);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + p.start + p.dur);

        osc.connect(filter);
        filter.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + p.start);
        osc.stop(now + p.start + p.dur + 0.02);
      });
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}

export function playWarningSound(): void {
  if (!isQuizSoundEnabled()) return;
  try {
    const ctx = getAudioContext();
    if (!ctx) return;
    const now = ctx.currentTime;
    // Crisp two-tone caution chime (D5 -> A4) before destructive actions
    const notes = [
      { freq: 587.33, start: 0, dur: 0.14 },
      { freq: 440.0, start: 0.11, dur: 0.2 },
    ];
    notes.forEach((n) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(n.freq, now + n.start);
      gain.gain.setValueAtTime(0.0001, now + n.start);
      gain.gain.exponentialRampToValueAtTime(0.32, now + n.start + 0.014);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + n.start + n.dur);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now + n.start);
      osc.stop(now + n.start + n.dur + 0.02);
    });
  } catch {
    // Ignore audio errors on restricted devices
  }
}
