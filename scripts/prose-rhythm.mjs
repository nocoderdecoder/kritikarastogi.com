const sentences = new Intl.Segmenter('en', { granularity: 'sentence' });
const words = new Intl.Segmenter('en', { granularity: 'word' });

export function hasStaccatoParagraph(body) {
  const paragraphs = String(body)
    .replace(/\[([^\]\n]+)\]\((?:[^()\s]|\([^()\s]*\))+\)/g, '$1')
    .replace(/^[ \t]{0,3}#{1,6}[ \t]+.*$/gm, '\n')
    .replace(/^[ \t]*(?:[-+*]|\d{1,9}[.)])[ \t]+/gm, '\n')
    .split(/\n\s*\n/);

  return paragraphs.some((paragraph) => {
    const prose = paragraph.replace(/\s+/g, ' ').trim();
    let shortRun = 0;
    for (const { segment } of sentences.segment(prose)) {
      if (!/[.!?][.!?"'”’\)\]]*\s*$/.test(segment)) continue;
      const wordCount = [...words.segment(segment)].filter((word) => word.isWordLike).length;
      shortRun = wordCount > 0 && wordCount <= 7 ? shortRun + 1 : 0;
      if (shortRun === 3) return true;
    }
    return false;
  });
}
