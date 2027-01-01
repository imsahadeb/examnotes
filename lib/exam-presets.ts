export interface ExamPreset {
  id: string;
  match: RegExp;
  label: string;
  totalQuestions: number;
  totalMinutes: number;
  positiveMark: number;
  negativeMark: number;
}

export const DEFAULT_EXAM_PRESET: Omit<ExamPreset, "id" | "match"> = {
  label: "Standard Pattern",
  totalQuestions: 100,
  totalMinutes: 80,
  positiveMark: 1,
  negativeMark: 0.25,
};

export const EXAM_PRESETS: ExamPreset[] = [
  {
    id: "ssc-cgl-tier1",
    match: /\bssc\s*(cgl|chsl|cpo|gd)\b/i,
    label: "SSC CGL / CHSL / CPO / GD",
    totalQuestions: 100,
    totalMinutes: 60,
    positiveMark: 2,
    negativeMark: 0.5,
  },
  {
    id: "ssc-mts",
    match: /\bssc\s*mts\b/i,
    label: "SSC MTS",
    totalQuestions: 90,
    totalMinutes: 90,
    positiveMark: 3,
    negativeMark: 1,
  },
  {
    id: "ssc-je",
    match: /\bssc\s*je\b/i,
    label: "SSC JE",
    totalQuestions: 200,
    totalMinutes: 120,
    positiveMark: 1,
    negativeMark: 0.25,
  },
  {
    id: "rrb-ntpc-groupd",
    match: /\brrb\s*(ntpc|group\s*d)\b/i,
    label: "RRB NTPC / Group D",
    totalQuestions: 100,
    totalMinutes: 90,
    positiveMark: 1,
    negativeMark: 0.33,
  },
  {
    id: "rrb-alp-je",
    match: /\brrb\s*(alp|je)\b/i,
    label: "RRB ALP / JE",
    totalQuestions: 75,
    totalMinutes: 60,
    positiveMark: 1,
    negativeMark: 0.33,
  },
  {
    id: "isro-icrb",
    match: /\b(isro|icrb)\b/i,
    label: "ISRO ICRB",
    totalQuestions: 80,
    totalMinutes: 90,
    positiveMark: 1,
    negativeMark: 0.33,
  },
  {
    id: "ib-acio-sa",
    match: /\bib\s*(acio|security\s*assistant|sa)\b/i,
    label: "IB ACIO / Security Assistant",
    totalQuestions: 100,
    totalMinutes: 60,
    positiveMark: 1,
    negativeMark: 0.25,
  },
  {
    id: "upsc-prelims",
    match: /\bupsc\s*(prelims|cse|ias)\b/i,
    label: "UPSC Prelims",
    totalQuestions: 100,
    totalMinutes: 120,
    positiveMark: 2,
    negativeMark: 0.66,
  },
  {
    id: "upsc-cds-capf",
    match: /\b(cds|capf|epfo)\b/i,
    label: "UPSC CDS / CAPF / EPFO",
    totalQuestions: 120,
    totalMinutes: 120,
    positiveMark: 1,
    negativeMark: 0.33,
  },
  {
    id: "wbcs-psc",
    match: /\b(wbcs|wbpsc|state\s*psc|bpsc|uppsc|wbp|kp)\b/i,
    label: "WBCS / State PSC",
    totalQuestions: 200,
    totalMinutes: 150,
    positiveMark: 1,
    negativeMark: 0.33,
  },
  {
    id: "banking",
    match: /\b(sbi|ibps)\b/i,
    label: "SBI / IBPS PO & Clerk",
    totalQuestions: 100,
    totalMinutes: 60,
    positiveMark: 1,
    negativeMark: 0.25,
  },
];

export interface ResolvedExamTiming {
  label: string;
  totalQuestions: number;
  totalMinutes: number;
  minutesPerQuestion: number;
  durationMinutes: number;
  positiveMark: number;
  negativeMark: number;
  isMatched: boolean;
}

export function getExamPreset(examNameOrTag?: string | null): Omit<ExamPreset, "id" | "match"> & { isMatched: boolean } {
  const clean = (examNameOrTag || "").trim();
  if (clean && !/^all/i.test(clean) && !/^custom$/i.test(clean)) {
    for (const preset of EXAM_PRESETS) {
      if (preset.match.test(clean)) {
        return {
          label: preset.label,
          totalQuestions: preset.totalQuestions,
          totalMinutes: preset.totalMinutes,
          positiveMark: preset.positiveMark,
          negativeMark: preset.negativeMark,
          isMatched: true,
        };
      }
    }
  }
  return { ...DEFAULT_EXAM_PRESET, isMatched: false };
}

export function computeExamTiming(
  examNameOrTag: string | null | undefined,
  questionCount: number
): ResolvedExamTiming {
  const preset = getExamPreset(examNameOrTag);
  const safeCount = Math.max(1, Math.round(questionCount));
  const minutesPerQuestion = preset.totalMinutes / preset.totalQuestions;
  const durationMinutes = Math.max(5, Math.round(safeCount * minutesPerQuestion));
  return {
    label: preset.label,
    totalQuestions: preset.totalQuestions,
    totalMinutes: preset.totalMinutes,
    minutesPerQuestion: Number(minutesPerQuestion.toFixed(3)),
    durationMinutes,
    positiveMark: preset.positiveMark,
    negativeMark: preset.negativeMark,
    isMatched: preset.isMatched,
  };
}

export function formatMark(val: number): string {
  const n = Number(val);
  if (!Number.isFinite(n)) return "0";
  return Number.isInteger(n) ? String(n) : String(Number(n.toFixed(2)));
}
