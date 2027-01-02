export function refUrl(examTag, question) {
  return `https://www.google.com/search?q=${encodeURIComponent(`${examTag} ${question} question paper`)}`;
}

export function pyq(examTag, question, options, correctIndex, explanation) {
  return {
    isPyq: true,
    examTag,
    refUrl: refUrl(examTag, question),
    question,
    options,
    correctIndex,
    explanation,
  };
}

export function prac(question, options, correctIndex, explanation) {
  return {
    isPyq: false,
    question,
    options,
    correctIndex,
    explanation,
  };
}
