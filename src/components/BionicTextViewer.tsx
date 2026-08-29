import React from 'react';
import { ReadingPreferences } from '../types';
import { splitSentenceForBionic } from '../utils/bionic';
import { Volume2 } from 'lucide-react';

interface BionicTextViewerProps {
  sentences: string[];
  preferences: ReadingPreferences;
  activeSentenceIndex: number;
  onSentenceClick: (index: number) => void;
  onWordClick: (word: string) => void;
  onPlaySingleSentence: (sentence: string, index: number) => void;
}

export const BionicTextViewer: React.FC<BionicTextViewerProps> = ({
  sentences,
  preferences,
  activeSentenceIndex,
  onSentenceClick,
  onWordClick,
  onPlaySingleSentence,
}) => {
  const getFontClass = () => {
    switch (preferences.fontFamily) {
      case 'lexend':
        return 'font-lexend';
      case 'comic':
        return 'font-comic';
      case 'atkinson':
        return 'font-atkinson';
      default:
        return 'font-sans-clean';
    }
  };

  const getThemeClass = () => {
    switch (preferences.theme) {
      case 'butter':
        return 'bg-[#FEF9C3] text-black border-yellow-300';
      case 'mint':
        return 'bg-[#F0FDF4] text-black border-emerald-200';
      case 'sky':
        return 'bg-[#F0F9FF] text-black border-sky-200';
      case 'slate':
        return 'bg-[#0F172A] text-slate-100 border-slate-700';
      case 'cream':
      default:
        return 'bg-[#FFFDF7] text-black border-amber-200';
    }
  };

  return (
    <div
      id="bionic-text-viewer-container"
      className={`rounded-3xl p-6 sm:p-8 md:p-10 shadow-lg border-2 transition-all relative overflow-hidden ${getThemeClass()} ${getFontClass()}`}
      style={{
        fontSize: `${preferences.fontSize}px`,
        lineHeight: preferences.lineHeight,
        letterSpacing: `${preferences.letterSpacing}px`,
      }}
    >
      <div className="space-y-4">
        {sentences.map((sentence, sIdx) => {
          const isActive = activeSentenceIndex === sIdx;
          const isDimmed = preferences.focusMode && !isActive;
          const tokens = splitSentenceForBionic(sentence);

          return (
            <div
              key={sIdx}
              id={`sentence-block-${sIdx}`}
              onClick={() => onSentenceClick(sIdx)}
              className={`group relative rounded-2xl p-3.5 sm:p-4 transition-all duration-200 cursor-pointer ${
                isActive
                  ? 'bg-amber-400/20 shadow-md ring-2 ring-amber-400/60 scale-[1.01]'
                  : isDimmed
                  ? 'opacity-30 hover:opacity-80'
                  : 'hover:bg-amber-400/10'
              }`}
            >
              {/* Sentence Audio Button & Clean Words */}
              <div className="flex items-start gap-3">
                <button
                  id={`sentence-audio-btn-${sIdx}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    onPlaySingleSentence(sentence, sIdx);
                  }}
                  className={`mt-1 shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                    isActive
                      ? 'bg-amber-500 text-white shadow-sm'
                      : 'bg-black/5 hover:bg-amber-400/30 text-slate-700'
                  }`}
                  title="Bu cümleyi dinle"
                >
                  <Volume2 className="w-3.5 h-3.5" />
                </button>

                {/* Words rendered in 100% uniform font weight and single cohesive color */}
                <div className="flex-1 flex flex-wrap items-baseline gap-x-1.5 gap-y-1">
                  {tokens.map((token, wIdx) => {
                    if (token.bionic.isPunctuationOrSpace) {
                      return (
                        <span key={wIdx} className="text-black select-text font-normal">
                          {token.raw}
                        </span>
                      );
                    }

                    return (
                      <span
                        key={wIdx}
                        id={`word-token-${sIdx}-${wIdx}`}
                        onClick={(e) => {
                          e.stopPropagation();
                          if (token.cleanWord) {
                            onWordClick(token.cleanWord);
                          }
                        }}
                        className="inline-block rounded-md px-1 py-0.5 hover:bg-amber-300/40 text-black font-normal cursor-pointer transition-colors active:scale-95"
                        title="Kelime anlamı ve seslendirme için tıkla"
                      >
                        <span className="text-black font-normal">{token.raw}</span>
                      </span>
                    );
                  })}
                </div>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
