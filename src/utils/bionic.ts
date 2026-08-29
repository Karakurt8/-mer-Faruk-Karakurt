/**
 * Text utility helper for uniform-weight dyslexic reader displays,
 * sentence splitting, and high-quality Turkish Speech Synthesis.
 *
 * All characters are rendered in uniform thickness (no bold prefixes,
 * no separate syllable methods/borders) as requested.
 */

export interface FormattedWordPart {
  fullText: string;
  isPunctuationOrSpace: boolean;
}

export function formatWordUniform(word: string): FormattedWordPart {
  if (!word || word.trim().length === 0) {
    return { fullText: word, isPunctuationOrSpace: true };
  }

  // Check if token contains readable letters/digits
  const match = word.match(/[a-zA-ZçÇğĞıIİöÖşŞüÜ0-9]/);
  if (!match) {
    return { fullText: word, isPunctuationOrSpace: true };
  }

  return {
    fullText: word,
    isPunctuationOrSpace: false,
  };
}

/**
 * Breaks a sentence into an array of words and whitespace tokens
 */
export function splitSentenceForBionic(sentence: string): Array<{
  raw: string;
  bionic: { boldPart: string; normalPart: string; isPunctuationOrSpace: boolean };
  cleanWord: string;
}> {
  const tokens = sentence.split(/(\s+)/);
  return tokens.map((token) => {
    const cleanWord = token.replace(/[^a-zA-ZçÇğĞıIİöÖşŞüÜ0-9]/g, '');
    const isPunct = !cleanWord;
    return {
      raw: token,
      bionic: {
        boldPart: '', // Kept empty to guarantee uniform font weight across all characters
        normalPart: token, // Full token rendered in 100% uniform thickness
        isPunctuationOrSpace: isPunct,
      },
      cleanWord,
    };
  });
}

/**
 * Clean Turkish word helper
 */
export function getCleanTurkishWord(word: string): string {
  return word.replace(/[^a-zA-ZçÇğĞıIİöÖşŞüÜ0-9]/g, '').trim();
}

/**
 * Text-to-speech helper with Turkish voice preferences and clean pronunciation
 */
export function speakText(
  text: string,
  rate = 0.85,
  onWordBoundary?: (charIndex: number) => void,
  onEnd?: () => void
): () => void {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    return () => {};
  }

  window.speechSynthesis.cancel();

  const utterance = new SpeechSynthesisUtterance(text);
  utterance.rate = rate;
  utterance.pitch = 1.05; // Friendly and warm
  utterance.lang = 'tr-TR';

  // Find Turkish voice if available
  const voices = window.speechSynthesis.getVoices();
  const trVoice = voices.find(
    (v) => v.lang.toLowerCase().includes('tr') || v.name.toLowerCase().includes('turkish')
  );
  if (trVoice) {
    utterance.voice = trVoice;
  }

  if (onWordBoundary) {
    utterance.onboundary = (e) => {
      if (e.name === 'word') {
        onWordBoundary(e.charIndex);
      }
    };
  }

  if (onEnd) {
    utterance.onend = onEnd;
    utterance.onerror = () => onEnd();
  }

  window.speechSynthesis.speak(utterance);

  return () => {
    window.speechSynthesis.cancel();
  };
}
