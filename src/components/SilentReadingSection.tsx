import React, { useState, useEffect } from 'react';
import { ReadingPreferences, SimplifiedReadingData } from '../types';
import { splitSentenceForBionic } from '../utils/bionic';
import { ambientAudio } from '../utils/ambientAudio';
import { ComprehensionQuizCard } from './ComprehensionQuizCard';
import {
  Clock,
  Play,
  Pause,
  RotateCcw,
  Volume2,
  VolumeX,
  Sparkles,
  Trophy,
  ArrowRight,
  ArrowLeft,
  BookOpen,
} from 'lucide-react';

interface SilentReadingSectionProps {
  readingData: SimplifiedReadingData;
  preferences: ReadingPreferences;
  onInspectWord: (word: string) => void;
  onSwitchToInteractive: () => void;
}

export const SilentReadingSection: React.FC<SilentReadingSectionProps> = ({
  readingData,
  preferences,
  onInspectWord,
  onSwitchToInteractive,
}) => {
  // Timer states
  const [timerMode, setTimerMode] = useState<'stopwatch' | 'countdown'>('countdown');
  const [countdownMinutes, setCountdownMinutes] = useState<number>(2);
  const [secondsLeft, setSecondsLeft] = useState<number>(120);
  const [secondsElapsed, setSecondsElapsed] = useState<number>(0);
  const [isTimerRunning, setIsTimerRunning] = useState<boolean>(false);
  const [isFinished, setIsFinished] = useState<boolean>(false);

  // Focus navigation
  const [focusedIndex, setFocusedIndex] = useState<number>(0);
  const [maskMode, setMaskMode] = useState<'all' | 'focus-single' | 'reveal-progressive'>('focus-single');

  // Ambient sound
  const [ambientSound, setAmbientSound] = useState<'off' | 'rain' | 'stream' | 'waves'>('off');
  const [ambientVolume, setAmbientVolume] = useState<number>(0.25);

  const sentences = readingData.simplifiedSentences || [];
  const totalWordCount = sentences.reduce(
    (acc, s) => acc + s.trim().split(/\s+/).filter(Boolean).length,
    0
  );

  // Timer interval
  useEffect(() => {
    let interval: any = null;
    if (isTimerRunning && !isFinished) {
      interval = setInterval(() => {
        setSecondsElapsed((prev) => prev + 1);
        if (timerMode === 'countdown') {
          setSecondsLeft((prev) => {
            if (prev <= 1) {
              clearInterval(interval);
              setIsTimerRunning(false);
              setIsFinished(true);
              return 0;
            }
            return prev - 1;
          });
        }
      }, 1000);
    }
    return () => clearInterval(interval);
  }, [isTimerRunning, timerMode, isFinished]);

  // Handle ambient sound cleanup
  useEffect(() => {
    return () => {
      ambientAudio.stopSound();
    };
  }, []);

  const handleAmbientChange = (type: 'off' | 'rain' | 'stream' | 'waves') => {
    setAmbientSound(type);
    if (type === 'off') {
      ambientAudio.stopSound();
    } else {
      ambientAudio.startSound(type, ambientVolume);
    }
  };

  const handleVolumeChange = (newVol: number) => {
    setAmbientVolume(newVol);
    ambientAudio.setVolume(newVol);
  };

  const handleStartTimer = () => {
    setIsTimerRunning(true);
    setIsFinished(false);
  };

  const handlePauseTimer = () => {
    setIsTimerRunning(false);
  };

  const handleResetTimer = () => {
    setIsTimerRunning(false);
    setIsFinished(false);
    setSecondsElapsed(0);
    setSecondsLeft(countdownMinutes * 60);
    setFocusedIndex(0);
  };

  const handleFinishReading = () => {
    setIsTimerRunning(false);
    setIsFinished(true);
  };

  // Format time
  const formatTime = (secs: number) => {
    const m = Math.floor(secs / 60);
    const s = secs % 60;
    return `${m}:${s < 10 ? '0' : ''}${s}`;
  };

  // Calculate WPM (Words per minute)
  const timeInMinutes = Math.max(0.2, secondsElapsed / 60);
  const calculatedWPM = Math.round(totalWordCount / timeInMinutes);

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
    <div id="silent-reading-section" className="space-y-6">
      {/* Top Banner with Modes & Ambient Sounds */}
      <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm flex flex-col lg:flex-row items-start lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="text-2xl">🤫</span>
            <h2 className="text-lg font-bold text-slate-800">Sessiz Odaklı Okuma Alanı</h2>
            <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
              Sıfır Baskı
            </span>
          </div>
          <p className="text-xs sm:text-sm text-slate-600 mt-1">
            Kendi hızında içinden oku. Tek tip kalınlıkta net metin ve rahatlatıcı arka plan sesleri hazır.
          </p>
        </div>

        {/* Relaxing Ambient Sounds */}
        <div className="flex flex-wrap items-center gap-2 bg-amber-50/80 p-2 rounded-2xl border border-amber-200">
          <span className="text-xs font-bold text-amber-900 px-1">Dinlendirici Ses:</span>
          {(
            [
              { id: 'off', label: 'Kapalı', icon: <VolumeX className="w-3.5 h-3.5" /> },
              { id: 'rain', label: 'Yağmur', icon: '🌧️' },
              { id: 'stream', label: 'Orman', icon: '🌲' },
              { id: 'waves', label: 'Deniz', icon: '🌊' },
            ] as const
          ).map((sound) => (
            <button
              key={sound.id}
              id={`ambient-sound-btn-${sound.id}`}
              onClick={() => handleAmbientChange(sound.id)}
              className={`px-2.5 py-1 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                ambientSound === sound.id
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'bg-white text-slate-700 hover:bg-amber-100/70 border border-amber-200'
              }`}
            >
              <span>{sound.icon}</span>
              <span>{sound.label}</span>
            </button>
          ))}

          {ambientSound !== 'off' && (
            <input
              type="range"
              min="0.05"
              max="0.8"
              step="0.05"
              value={ambientVolume}
              onChange={(e) => handleVolumeChange(parseFloat(e.target.value))}
              className="w-16 h-1.5 accent-amber-500 rounded-lg cursor-pointer ml-1"
              title="Ses Seviyesi"
            />
          )}
        </div>
      </div>

      {/* Timer & Focus Control Bar */}
      <div className="bg-gradient-to-r from-amber-50 via-white to-orange-50 rounded-3xl p-5 border-2 border-amber-200 flex flex-col md:flex-row items-center justify-between gap-4 shadow-xs">
        {/* Stopwatch / Countdown Timer */}
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center shadow-sm">
            <Clock className="w-6 h-6" />
          </div>

          <div>
            <div className="flex items-center gap-2">
              <span className="text-2xl font-extrabold text-slate-800 font-mono">
                {timerMode === 'countdown' ? formatTime(secondsLeft) : formatTime(secondsElapsed)}
              </span>
              <span className="text-xs font-bold px-2 py-0.5 bg-amber-200/70 text-amber-900 rounded-full">
                {timerMode === 'countdown' ? 'Geri Sayım' : 'Kronometre'}
              </span>
            </div>

            <div className="flex items-center gap-1.5 mt-1 text-xs">
              <button
                onClick={() => {
                  setTimerMode('countdown');
                  handleResetTimer();
                }}
                className={`font-semibold ${
                  timerMode === 'countdown' ? 'text-amber-800 underline' : 'text-slate-500'
                }`}
              >
                Geri Sayım (2 Dk)
              </button>
              <span className="text-slate-300">•</span>
              <button
                onClick={() => {
                  setTimerMode('stopwatch');
                  handleResetTimer();
                }}
                className={`font-semibold ${
                  timerMode === 'stopwatch' ? 'text-amber-800 underline' : 'text-slate-500'
                }`}
              >
                Kronometre
              </button>
            </div>
          </div>
        </div>

        {/* Timer Action Buttons */}
        <div className="flex items-center gap-2">
          {!isTimerRunning ? (
            <button
              id="start-silent-timer-btn"
              onClick={handleStartTimer}
              className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5 transition-all active:scale-95"
            >
              <Play className="w-4 h-4 fill-white" />
              <span>Okumaya Başla</span>
            </button>
          ) : (
            <button
              id="pause-silent-timer-btn"
              onClick={handlePauseTimer}
              className="px-4 py-2 bg-amber-100 hover:bg-amber-200 text-amber-900 font-bold text-xs rounded-xl border border-amber-300 flex items-center gap-1.5 transition-all active:scale-95"
            >
              <Pause className="w-4 h-4" />
              <span>Duraklat</span>
            </button>
          )}

          <button
            id="reset-silent-timer-btn"
            onClick={handleResetTimer}
            className="p-2 bg-slate-100 hover:bg-slate-200 text-slate-700 rounded-xl transition-colors"
            title="Sıfırla"
          >
            <RotateCcw className="w-4 h-4" />
          </button>

          <button
            id="finish-silent-reading-btn"
            onClick={handleFinishReading}
            className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs transition-all active:scale-95"
          >
            Bitirdim 🏆
          </button>
        </div>

        {/* Mask Mode Switcher */}
        <div className="flex items-center gap-1.5 bg-white p-1.5 rounded-2xl border border-slate-200 text-xs">
          <span className="font-bold text-slate-600 px-1">Odak:</span>
          {(
            [
              { id: 'focus-single', label: 'Tek Cümle' },
              { id: 'reveal-progressive', label: 'Kademeli' },
              { id: 'all', label: 'Tümü Açık' },
            ] as const
          ).map((m) => (
            <button
              key={m.id}
              onClick={() => setMaskMode(m.id)}
              className={`px-2 py-1 rounded-xl font-bold transition-all ${
                maskMode === m.id
                  ? 'bg-amber-400 text-amber-950 shadow-2xs'
                  : 'text-slate-600 hover:bg-slate-100'
              }`}
            >
              {m.label}
            </button>
          ))}
        </div>
      </div>

      {/* Reading Canvas in 100% Uniform Font Weight */}
      <div
        id="silent-reading-canvas"
        className={`bg-[#FFFDF7] rounded-3xl p-6 sm:p-10 border-2 border-amber-200/90 shadow-md ${getFontClass()} space-y-4`}
        style={{
          fontSize: `${preferences.fontSize}px`,
          lineHeight: preferences.lineHeight,
          letterSpacing: `${preferences.letterSpacing}px`,
        }}
      >
        {sentences.map((sentence, sIdx) => {
          const isCurrent = focusedIndex === sIdx;
          const isPassed = sIdx < focusedIndex;
          const tokens = splitSentenceForBionic(sentence);

          let sentenceClass = 'transition-all duration-200 p-3 rounded-2xl cursor-pointer ';

          if (maskMode === 'focus-single') {
            sentenceClass += isCurrent
              ? 'bg-amber-100/70 border-2 border-amber-300 ring-1 ring-amber-300 shadow-xs'
              : 'opacity-25 hover:opacity-75 border-2 border-transparent';
          } else if (maskMode === 'reveal-progressive') {
            sentenceClass +=
              isCurrent || isPassed
                ? 'opacity-100 border-2 border-transparent'
                : 'opacity-15 blur-[1px] border-2 border-transparent';
          } else {
            sentenceClass += isCurrent
              ? 'bg-amber-100/50 border-2 border-amber-200'
              : 'hover:bg-amber-50/50 border-2 border-transparent';
          }

          return (
            <div
              key={sIdx}
              id={`silent-sentence-${sIdx}`}
              onClick={() => setFocusedIndex(sIdx)}
              className={sentenceClass}
            >
              <div className="flex items-start gap-3">
                <span className="text-xs font-bold text-slate-400 select-none mt-1 shrink-0">
                  {sIdx + 1}.
                </span>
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
                        title="Kelimeyi incelemek için tıkla"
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

        {/* Navigation Step Buttons */}
        <div className="pt-4 border-t border-amber-200/70 flex items-center justify-between">
          <button
            onClick={() => setFocusedIndex((prev) => Math.max(0, prev - 1))}
            disabled={focusedIndex === 0}
            className="px-3.5 py-2 bg-slate-100 hover:bg-slate-200 disabled:opacity-30 text-slate-700 font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors"
          >
            <ArrowLeft className="w-3.5 h-3.5" />
            <span>Önceki Cümle</span>
          </button>

          <span className="text-xs font-bold text-slate-500">
            {focusedIndex + 1} / {sentences.length} Cümle
          </span>

          <button
            onClick={() => setFocusedIndex((prev) => Math.min(sentences.length - 1, prev + 1))}
            disabled={focusedIndex === sentences.length - 1}
            className="px-3.5 py-2 bg-amber-500 hover:bg-amber-600 disabled:opacity-30 text-white font-bold text-xs rounded-xl flex items-center gap-1.5 transition-colors shadow-2xs"
          >
            <span>Sonraki Cümle</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </button>
        </div>
      </div>

      {/* Reading Finished Report & Comprehension Question */}
      {isFinished && (
        <div
          id="silent-reading-finished-card"
          className="bg-gradient-to-br from-amber-50 via-white to-emerald-50 rounded-3xl p-6 sm:p-8 border-2 border-emerald-300 shadow-lg space-y-6 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="flex items-center gap-4">
            <div className="w-14 h-14 rounded-2xl bg-emerald-500 text-white flex items-center justify-center text-3xl shadow-md">
              <Trophy className="w-8 h-8" />
            </div>
            <div>
              <h3 className="text-xl font-bold text-slate-800">Tebrikler! Okumayı Tamamladın! 🌟</h3>
              <p className="text-xs sm:text-sm text-slate-600">
                Harika bir odaklanma gösterdin. İşte okuma özetin:
              </p>
            </div>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Okunan Kelime</span>
              <strong className="text-xl font-extrabold text-slate-800">{totalWordCount}</strong>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Geçen Süre</span>
              <strong className="text-xl font-extrabold text-slate-800">
                {formatTime(secondsElapsed)}
              </strong>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Tahmini Hız</span>
              <strong className="text-xl font-extrabold text-emerald-700">{calculatedWPM} K/Dk</strong>
            </div>
            <div className="bg-white p-3.5 rounded-2xl border border-slate-200 text-center">
              <span className="text-xs text-slate-500 block">Cümle Sayısı</span>
              <strong className="text-xl font-extrabold text-amber-800">{sentences.length}</strong>
            </div>
          </div>

          {/* Anlama Sorusu */}
          {readingData.comprehensionQuestion && (
            <div className="pt-2">
              <ComprehensionQuizCard questionData={readingData.comprehensionQuestion} />
            </div>
          )}

          <div className="flex justify-end pt-2">
            <button
              onClick={onSwitchToInteractive}
              className="px-5 py-2.5 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-2"
            >
              <BookOpen className="w-4 h-4" />
              <span>Etkileşimli Okuma Moduna Geç</span>
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
