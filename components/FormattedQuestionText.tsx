"use client";

import React from "react";

interface ParsedQuestion {
  stem: string;
  statements: string[];
  tail?: string;
}

/**
 * Automatically parses multi-statement competitive exam questions
 * (e.g., "Consider the following: 1. ... 2. ... 3. ..." or "I. ... II. ..."
 * or "Assertion (A): ... Reason (R): ...") into cleanly stacked lines.
 */
function parseMultiStatement(raw: string): ParsedQuestion | null {
  const text = (raw || "").trim();
  if (!text || text.length < 40) return null;

  // Pattern A: Assertion / Reason
  const arMatch = text.match(
    /^(.*?)\s*(Assertion\s*\(A\)\s*:.*?)\s*(Reason\s*\(R\)\s*:.*)$/i
  );
  if (arMatch) {
    return {
      stem: arMatch[1].trim(),
      statements: [arMatch[2].trim(), arMatch[3].trim()],
    };
  }

  // Pattern B: Statement I / Statement II (or 1 / 2)
  if (/Statement\s*(?:I|1)\s*:/i.test(text) && /Statement\s*(?:II|2)\s*:/i.test(text)) {
    const parts = text.split(/(?=Statement\s*(?:I|II|III|IV|V|1|2|3|4|5)\s*:)/i);
    if (parts.length >= 3) {
      return {
        stem: parts[0].trim(),
        statements: parts.slice(1).map((p) => p.trim()).filter(Boolean),
      };
    }
  }

  // Pattern C: Numbered inline statements — "1. ... 2. ... 3. ..."
  const numMarker = /(?:^|\s)([1-5])\.\s+/g;
  const numMatches = Array.from(text.matchAll(numMarker));
  if (numMatches.length >= 2) {
    // Verify sequence starts at 1 and increments cleanly
    const nums = numMatches.map((m) => Number(m[1]));
    if (nums[0] === 1 && nums[1] === 2) {
      const stem = text.slice(0, numMatches[0].index ?? 0).trim();
      // Only format as stacked statements if there's an intro stem (or at least 2 clean items)
      if (stem.length >= 6 || numMatches.length >= 3) {
        const statements: string[] = [];
        let tail = "";
        for (let i = 0; i < numMatches.length; i++) {
          const start = (numMatches[i].index ?? 0) + (numMatches[i][0].startsWith(" ") ? 1 : 0);
          const end =
            i + 1 < numMatches.length
              ? numMatches[i + 1].index ?? text.length
              : text.length;
          let chunk = text.slice(start, end).trim();
          // Split trailing "Which of the above..." question line on last statement
          if (i === numMatches.length - 1) {
            const tailMatch = chunk.match(
              /^(.*?[.?।])\s*((?:Which|Choose|Select|Find|Identify|How many|উপরোক্ত|নিচের|কোনটি).*)$/i
            );
            if (tailMatch && tailMatch[1].trim().length > 4) {
              chunk = tailMatch[1].trim();
              tail = tailMatch[2].trim();
            }
          }
          statements.push(chunk);
        }
        return { stem, statements, tail: tail || undefined };
      }
    }
  }

  // Pattern D: Roman numeral inline statements — "I. ... II. ..."
  const romanParts = text.split(/(?=(?:^|\s)(?:I|II|III|IV)\.\s+)/);
  if (
    romanParts.length >= 3 &&
    /^\s*I\.\s+/.test(romanParts[1]) &&
    /^\s*II\.\s+/.test(romanParts[2])
  ) {
    return {
      stem: romanParts[0].trim(),
      statements: romanParts.slice(1).map((p) => p.trim()).filter(Boolean),
    };
  }

  return null;
}

export function FormattedQuestionText({
  text,
  prefix,
  className,
}: {
  text: string;
  prefix?: string;
  className?: string;
}) {
  const parsed = parseMultiStatement(text);

  if (!parsed) {
    return (
      <span className={className}>
        {prefix ? `${prefix} ` : ""}
        {text}
      </span>
    );
  }

  return (
    <div className={className}>
      {parsed.stem && (
        <div>
          {prefix ? `${prefix} ` : ""}
          {parsed.stem}
        </div>
      )}
      {!parsed.stem && prefix && <div className="font-bold">{prefix}</div>}
      <ul className="mt-2 space-y-1.5 pl-4 font-medium">
        {parsed.statements.map((st, i) => (
          <li key={i} className="leading-snug">
            {st}
          </li>
        ))}
      </ul>
      {parsed.tail && <div className="mt-2">{parsed.tail}</div>}
    </div>
  );
}
