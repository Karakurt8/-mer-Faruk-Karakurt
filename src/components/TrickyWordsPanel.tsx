import React, { useState } from 'react';
import { TrickyWord } from '../types';
import { Volume2, BookmarkCheck, Sparkles, BookOpen } from 'lucide-react';
import { speakText } from '../utils/bionic';

interface TrickyWordsPanelProps {
  trickyWords: TrickyWord[];
  onWordSelect: (word: string) => void;
}

export const TrickyWordsPanel: React.FC<TrickyWordsPanelProps> = ({
  trickyWords,
  onWordSelect,
}) => {
  const [playingWord, setPlayingWord] = useState<string | null>(null);

  if (!trickyWords || trickyWords.length === 0) return null;

  const handlePronounce = (word: string) => {
    setPlayingWord(word);
    speakText(word, 0.8, undefined, () => {
      setPlayingWord(null);
    });
  };

  return (
    <div
      id="tricky-words-panel"
      className="bg-white/90 backdrop-blur-xs rounded-3xl p-6 shadow-md border-2 border-amber-200/80 space-y-4"
    >
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="p-2 bg-amber-400/20 text-amber-800 rounded-2xl">
            <BookmarkCheck className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Önemli Kelimeler & Anlam Rehberi ({trickyWords.length})
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Metinde geçen sözcükleri tek tip kalınlıkta ve sade anlamlarıyla incele
            </p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {trickyWords.map((item, idx) => {
          const isPlaying = playingWord === item.word;

          return (
            <div
              key={idx}
              id={`tricky-word-card-${idx}`}
              className="bg-gradient-to-br from-amber-50/60 to-white rounded-2xl p-4 border border-amber-200/90 shadow-xs hover:border-amber-400 hover:shadow-md transition-all flex flex-col justify-between"
            >
              <div>
                {/* Word Header in 100% Uniform Weight */}
                <div className="flex items-center justify-between gap-2 mb-2.5">
                  <span className="text-lg font-normal text-black capitalize">
                    {item.word}
                  </span>

                  <button
                    id={`pronounce-tricky-btn-${idx}`}
                    onClick={() => handlePronounce(item.word)}
                    disabled={isPlaying}
                    className="p-2 bg-amber-100 hover:bg-amber-200 text-amber-900 rounded-xl transition-colors shrink-0"
                    title="Sesli Dinle"
                  >
                    <Volume2 className={`w-4 h-4 ${isPlaying ? 'text-amber-600 animate-pulse' : ''}`} />
                  </button>
                </div>

                {/* Definition */}
                <p className="text-xs text-black font-normal leading-relaxed mb-2 bg-white/80 p-2.5 rounded-xl border border-slate-100">
                  {item.simpleDefinition}
                </p>

                {/* Example */}
                {item.exampleSentence && (
                  <p className="text-[11px] text-black font-normal bg-emerald-50/60 p-2 rounded-lg border border-emerald-100">
                    "{item.exampleSentence}"
                  </p>
                )}
              </div>

              {/* Action Button */}
              <div className="mt-3 pt-2 border-t border-amber-100 flex items-center justify-between">
                <button
                  onClick={() => onWordSelect(item.word)}
                  className="text-xs text-amber-900 font-semibold hover:underline flex items-center gap-1"
                >
                  <Sparkles className="w-3 h-3 text-amber-600" />
                  <span>Detaylı İncele</span>
                </button>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
};
