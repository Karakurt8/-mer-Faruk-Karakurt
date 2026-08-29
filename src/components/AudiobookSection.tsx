import React, { useState, useEffect, useRef } from 'react';
import { SimplifiedReadingData, ReadingPreferences } from '../types';
import { speakText, splitSentenceForBionic } from '../utils/bionic';
import { ComprehensionQuizCard } from './ComprehensionQuizCard';
import {
  Play,
  Pause,
  RotateCcw,
  Sparkles,
  CheckCircle2,
  Volume2,
  Rewind,
  FastForward,
  Lightbulb,
  ExternalLink,
  Headphones,
  Maximize2,
  Minimize2,
} from 'lucide-react';

interface AudiobookSectionProps {
  readingData: SimplifiedReadingData;
  preferences: ReadingPreferences;
  onInspectWord: (word: string) => void;
  onSpeedChange: (speed: number) => void;
}

const EXTERNAL_AUDIOBOOK_URL = 'https://ai.studio/apps/1f2ea581-d93c-4c85-9161-b6899a1c0b11?fullscreenApplet=true';

export const AudiobookSection: React.FC<AudiobookSectionProps> = ({
  readingData,
  preferences,
  onInspectWord,
  onSpeedChange,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [currentSentenceIndex, setCurrentSentenceIndex] = useState<number>(0);
  const [showEmbeddedApp, setShowEmbeddedApp] = useState<boolean>(false);
  const stopAudioRef = useRef<(() => void) | null>(null);

  const sentences = readingData.simplifiedSentences || [];
  const checkpoints = readingData.listeningCheckpoints || [
    {
      sentenceIndex: 0,
      title: 'Hikayeye Giriş & Karakterle Tanışma 🌟',
      description: 'Anlatıcının tonlamasına ve hikayenin ana kahramanına dikkat et.',
      category: 'anahtar-olay',
    },
    {
      sentenceIndex: Math.floor(sentences.length / 2),
      title: 'Olayların Gelişimi & Sürpriz An 🌿',
      description: 'Hikayedeki merak uyandıran gelişmeleri ve kilit duyguyu yakala.',
      category: 'duygu-tonlama',
    },
    {
      sentenceIndex: Math.max(0, sentences.length - 1),
      title: 'Mutlu Kapanış & Çıkarılan Ders ✨',
      description: 'Hikayenin nasıl sonlandığına ve verdiği mesaja odaklan.',
      category: 'onemli-kelime',
    },
  ];

  // Stop audio on unmount
  useEffect(() => {
    return () => {
      if (stopAudioRef.current) {
        stopAudioRef.current();
      }
    };
  }, []);

  const playSentenceAtIndex = (index: number) => {
    if (index >= sentences.length) {
      setIsPlaying(false);
      setCurrentSentenceIndex(0);
      return;
    }

    setCurrentSentenceIndex(index);
    setIsPlaying(true);

    if (stopAudioRef.current) {
      stopAudioRef.current();
    }

    const cancel = speakText(
      sentences[index],
      preferences.speechRate,
      undefined,
      () => {
        // When current sentence finishes, auto advance to next
        if (index + 1 < sentences.length) {
          playSentenceAtIndex(index + 1);
        } else {
          setIsPlaying(false);
          setCurrentSentenceIndex(0);
        }
      }
    );

    stopAudioRef.current = cancel;
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      if (stopAudioRef.current) {
        stopAudioRef.current();
      }
      setIsPlaying(false);
    } else {
      playSentenceAtIndex(currentSentenceIndex);
    }
  };

  const handleRestart = () => {
    if (stopAudioRef.current) {
      stopAudioRef.current();
    }
    setCurrentSentenceIndex(0);
    playSentenceAtIndex(0);
  };

  const handleSelectSentence = (idx: number) => {
    if (stopAudioRef.current) {
      stopAudioRef.current();
    }
    playSentenceAtIndex(idx);
  };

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

  return (
    <div id="audiobook-section" className="space-y-6">
      {/* External Dedicated Audiobook App Card */}
      <div className="bg-gradient-to-r from-indigo-900 via-purple-900 to-slate-900 rounded-3xl p-5 sm:p-6 text-white border-2 border-indigo-500/30 shadow-xl relative overflow-hidden">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full blur-3xl pointer-events-none" />
        
        <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <div className="flex items-start gap-3.5">
            <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white flex items-center justify-center shadow-lg shrink-0 border border-white/20">
              <Headphones className="w-6 h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2 flex-wrap">
                <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-500/30 text-indigo-200 border border-indigo-400/30">
                  Özel Sesli Kitap Uygulaması
                </span>
                <span className="text-[11px] font-bold text-amber-300 flex items-center gap-1">
                  <Sparkles className="w-3.5 h-3.5" /> AI Studio Entegrasyonu
                </span>
              </div>
              <h3 className="text-base sm:text-lg font-extrabold text-white mt-1">
                İnteraktif Sesli Kitap & Dinleme Stüdyosu
              </h3>
              <p className="text-xs text-slate-300 max-w-xl mt-1 leading-relaxed">
                Yapay zeka seslendirmeli gelişmiş sesli kitap deneyimi için harici uygulamayı yeni sekmede açabilir veya doğrudan aşağıda görüntüleyebilirsiniz.
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2.5 w-full md:w-auto shrink-0 flex-wrap sm:flex-nowrap">
            <button
              onClick={() => setShowEmbeddedApp(!showEmbeddedApp)}
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-white/10 hover:bg-white/20 text-white text-xs font-bold transition-all border border-white/20 flex items-center justify-center gap-1.5 active:scale-95"
            >
              {showEmbeddedApp ? (
                <>
                  <Minimize2 className="w-4 h-4 text-slate-300" />
                  <span>Pencereyi Gizle</span>
                </>
              ) : (
                <>
                  <Maximize2 className="w-4 h-4 text-indigo-300" />
                  <span>Burada Görüntüle</span>
                </>
              )}
            </button>

            <a
              href={EXTERNAL_AUDIOBOOK_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="flex-1 sm:flex-none px-4 py-2.5 rounded-xl bg-gradient-to-r from-amber-400 to-orange-500 hover:from-amber-300 hover:to-orange-400 text-slate-950 text-xs font-extrabold shadow-lg transition-all flex items-center justify-center gap-2 active:scale-95 group"
            >
              <span>Uygulamayı Aç</span>
              <ExternalLink className="w-4 h-4 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
            </a>
          </div>
        </div>

        {/* Embedded Iframe Option */}
        {showEmbeddedApp && (
          <div className="mt-5 pt-4 border-t border-white/15 animate-in fade-in duration-200">
            <div className="bg-slate-950 rounded-2xl overflow-hidden border border-white/20 shadow-2xl relative">
              <div className="p-2.5 bg-slate-900/90 border-b border-white/10 flex items-center justify-between text-xs text-slate-300 px-4">
                <span className="font-mono text-[11px] truncate max-w-sm text-indigo-300">
                  {EXTERNAL_AUDIOBOOK_URL}
                </span>
                <a
                  href={EXTERNAL_AUDIOBOOK_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-amber-400 hover:text-amber-300 font-bold flex items-center gap-1 text-[11px]"
                >
                  <span>Tam Ekran Aç</span>
                  <ExternalLink className="w-3 h-3" />
                </a>
              </div>
              <iframe
                src={EXTERNAL_AUDIOBOOK_URL}
                title="AI Studio Sesli Kitap Uygulaması"
                className="w-full h-[600px] border-0 bg-white"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                sandbox="allow-scripts allow-same-origin allow-popups allow-forms allow-modals"
              />
            </div>
          </div>
        )}
      </div>

      {/* Top Banner */}
      <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center text-2xl shadow-sm shrink-0">
            🎧
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-800">Sesli Kitap & Dinleme Odakları</h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                Dikkat Noktaları
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Metni sesli dinlerken anlatıcının tonlamalarına, anahtar olaylara ve önemli sözcüklere dikkat et.
            </p>
          </div>
        </div>

        {/* Speed Controls */}
        <div className="flex items-center gap-2">
          <span className="text-xs font-bold text-slate-600">Hız:</span>
          {[0.7, 0.85, 1.0, 1.15].map((speed) => (
            <button
              key={speed}
              id={`audiobook-speed-btn-${speed}`}
              onClick={() => onSpeedChange(speed)}
              className={`px-2.5 py-1.5 rounded-xl text-xs font-bold transition-all ${
                preferences.speechRate === speed
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
            >
              {speed}x
            </button>
          ))}
        </div>
      </div>

      {/* Main Audiobook Player Bar */}
      <div className="bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 text-white rounded-3xl p-5 shadow-lg space-y-4">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <button
              id="audiobook-main-toggle-btn"
              onClick={handleTogglePlay}
              className="w-14 h-14 rounded-2xl bg-white text-amber-950 hover:bg-amber-100 shadow-md flex items-center justify-center transition-all active:scale-95 shrink-0"
              title={isPlaying ? 'Durdur' : 'Dinlemeye Başla'}
            >
              {isPlaying ? (
                <Pause className="w-6 h-6 fill-amber-950" />
              ) : (
                <Play className="w-6 h-6 fill-amber-950 ml-0.5" />
              )}
            </button>

            <div>
              <div className="flex items-center gap-2">
                <span className="text-xs uppercase font-bold tracking-wider text-amber-200">
                  {isPlaying ? 'Sesli Okunuyor...' : 'Hazır'}
                </span>
                <span className="text-xs font-semibold opacity-80">
                  (Cümle {currentSentenceIndex + 1} / {sentences.length})
                </span>
              </div>
              <p className="text-sm font-bold truncate max-w-xs sm:max-w-md mt-0.5">
                {sentences[currentSentenceIndex] || 'Dinlemek için oynat butonuna bas'}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="audiobook-prev-btn"
              onClick={() => handleSelectSentence(Math.max(0, currentSentenceIndex - 1))}
              disabled={currentSentenceIndex === 0}
              className="p-2.5 bg-white/20 hover:bg-white/30 disabled:opacity-40 text-white rounded-xl transition-colors"
              title="Önceki Cümleye Git"
            >
              <Rewind className="w-5 h-5" />
            </button>

            <button
              id="audiobook-restart-btn"
              onClick={handleRestart}
              className="p-2.5 bg-white/20 hover:bg-white/30 text-white rounded-xl transition-colors"
              title="Baştan Başlat"
            >
              <RotateCcw className="w-5 h-5" />
            </button>

            <button
              id="audiobook-next-btn"
              onClick={() =>
                handleSelectSentence(Math.min(sentences.length - 1, currentSentenceIndex + 1))
              }
              disabled={currentSentenceIndex === sentences.length - 1}
              className="p-2.5 bg-white/20 hover:bg-white/30 disabled:opacity-40 text-white rounded-xl transition-colors"
              title="Sonraki Cümleye Git"
            >
              <FastForward className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Progress bar across sentences */}
        <div className="w-full bg-white/20 h-2.5 rounded-full overflow-hidden">
          <div
            className="bg-white h-full transition-all duration-300 rounded-full"
            style={{
              width: `${((currentSentenceIndex + 1) / Math.max(1, sentences.length)) * 100}%`,
            }}
          />
        </div>
      </div>

      {/* Attention Focus Points (Dikkat Noktaları) Cards */}
      <div className="space-y-3">
        <div className="flex items-center gap-2">
          <span className="p-1.5 bg-amber-100 text-amber-900 rounded-lg">
            <Sparkles className="w-4 h-4" />
          </span>
          <h3 className="text-sm font-bold uppercase tracking-wider text-slate-700">
            Dinlerken Dikkat Edeceğin 3 Kilit Nokta
          </h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-3.5">
          {checkpoints.map((cp, cpIdx) => {
            const isMilestoneActive = currentSentenceIndex === cp.sentenceIndex;
            const isPassed = currentSentenceIndex > cp.sentenceIndex;

            let borderStyle = 'border-slate-200 bg-white text-slate-800';
            if (isMilestoneActive) {
              borderStyle = 'border-amber-500 bg-amber-50/90 ring-2 ring-amber-400 text-slate-900 shadow-md';
            } else if (isPassed) {
              borderStyle = 'border-emerald-200 bg-emerald-50/50 text-slate-700';
            }

            return (
              <div
                key={cpIdx}
                id={`listening-checkpoint-card-${cpIdx}`}
                onClick={() => handleSelectSentence(cp.sentenceIndex)}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex flex-col justify-between ${borderStyle}`}
              >
                <div>
                  <div className="flex items-center justify-between mb-2">
                    <span className="text-[11px] font-bold px-2 py-0.5 rounded-full bg-slate-100 text-slate-700 border border-slate-200">
                      Cümle {cp.sentenceIndex + 1}
                    </span>
                    {isMilestoneActive ? (
                      <span className="text-[10px] font-extrabold px-2 py-0.5 rounded-full bg-amber-500 text-white animate-pulse">
                        Şu An Dinleniyor
                      </span>
                    ) : isPassed ? (
                      <CheckCircle2 className="w-4 h-4 text-emerald-600" />
                    ) : null}
                  </div>

                  <h4 className="font-bold text-sm text-slate-800 mb-1">{cp.title}</h4>
                  <p className="text-xs text-slate-600 leading-relaxed">{cp.description}</p>
                </div>

                {cp.reflectionPrompt && (
                  <div className="mt-3 pt-2 border-t border-slate-100 text-[11px] text-amber-800 font-medium flex items-center gap-1.5">
                    <Lightbulb className="w-3.5 h-3.5 text-amber-600 shrink-0" />
                    <span>{cp.reflectionPrompt}</span>
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>

      {/* Synchronized Text View with 100% Uniform Font Weight */}
      <div
        id="audiobook-text-canvas"
        className={`bg-[#FFFDF7] rounded-3xl p-6 sm:p-10 border-2 border-amber-200/90 shadow-md ${getFontClass()} space-y-4`}
        style={{
          fontSize: `${preferences.fontSize}px`,
          lineHeight: preferences.lineHeight,
          letterSpacing: `${preferences.letterSpacing}px`,
        }}
      >
        {sentences.map((sentence, sIdx) => {
          const isActive = currentSentenceIndex === sIdx;
          const tokens = splitSentenceForBionic(sentence);
          const hasCheckpoint = checkpoints.some((cp) => cp.sentenceIndex === sIdx);

          return (
            <div
              key={sIdx}
              id={`audiobook-sentence-${sIdx}`}
              onClick={() => handleSelectSentence(sIdx)}
              className={`p-3.5 rounded-2xl transition-all cursor-pointer flex items-start gap-3 ${
                isActive
                  ? 'bg-amber-100 border-2 border-amber-400 ring-2 ring-amber-300 shadow-xs'
                  : 'hover:bg-amber-50/60 border-2 border-transparent opacity-80 hover:opacity-100'
              }`}
            >
              <button
                onClick={(e) => {
                  e.stopPropagation();
                  handleSelectSentence(sIdx);
                }}
                className={`mt-1 shrink-0 w-7 h-7 rounded-xl flex items-center justify-center transition-all ${
                  isActive ? 'bg-amber-500 text-white' : 'bg-slate-200 text-slate-700'
                }`}
                title="Bu cümleden başlat"
              >
                <Volume2 className="w-3.5 h-3.5" />
              </button>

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
                      onClick={(e) => {
                        e.stopPropagation();
                        if (token.cleanWord) {
                          onInspectWord(token.cleanWord);
                        }
                      }}
                      className="inline-block px-1 py-0.5 rounded-sm text-black font-normal hover:bg-amber-200/50 cursor-pointer transition-colors"
                      title="Kelimeyi incele"
                    >
                      <span className="text-black font-normal">{token.raw}</span>
                    </span>
                  );
                })}
              </div>

              {hasCheckpoint && (
                <span
                  className="p-1 text-amber-600 bg-amber-100 rounded-lg shrink-0 mt-1"
                  title="Önemli Dikkat Noktası!"
                >
                  <Sparkles className="w-4 h-4" />
                </span>
              )}
            </div>
          );
        })}
      </div>

      {/* Comprehension Question Card */}
      {readingData.comprehensionQuestion && (
        <div className="pt-2">
          <ComprehensionQuizCard questionData={readingData.comprehensionQuestion} />
        </div>
      )}
    </div>
  );
};
