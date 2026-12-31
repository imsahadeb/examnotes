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
      // Pleasant ascending two-note chime
      const notes = [523.25, 659.25]; // C5 -> E5
      notes.forEach((freq, i) => {
        const osc = ctx.createOscillator();
        const gain = ctx.createGain();
        osc.type = "sine";
        osc.frequency.setValueAtTime(freq, now + i * 0.085);
        gain.gain.setValueAtTime(0.0001, now + i * 0.085);
        gain.gain.exponentialRampToValueAtTime(0.11, now + i * 0.085 + 0.015);
        gain.gain.exponentialRampToValueAtTime(0.0001, now + i * 0.085 + 0.22);
        osc.connect(gain);
        gain.connect(ctx.destination);
        osc.start(now + i * 0.085);
        osc.stop(now + i * 0.085 + 0.24);
      });
    } else {
      // Soft low descending tone
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.setValueAtTime(240, now);
      osc.frequency.exponentialRampToValueAtTime(165, now + 0.18);
      gain.gain.setValueAtTime(0.0001, now);
      gain.gain.exponentialRampToValueAtTime(0.1, now + 0.015);
      gain.gain.exponentialRampToValueAtTime(0.0001, now + 0.22);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(now);
      osc.stop(now + 0.24);
    }
  } catch {
    // Ignore audio errors on restricted devices
  }
}
