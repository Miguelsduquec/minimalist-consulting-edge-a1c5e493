const WORDS_PER_MINUTE = 190;

export const countWords = (text: string) =>
  text
    .trim()
    .split(/\s+/)
    .filter(Boolean).length;

export const estimateReadingTime = (text: string) =>
  Math.max(1, Math.ceil(countWords(text) / WORDS_PER_MINUTE));
