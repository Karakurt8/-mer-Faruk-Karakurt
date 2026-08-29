import React, { useState, useEffect } from 'react';
import { Volume2, VolumeX, Play, Pause, RotateCcw, FastForward, Sparkles } from 'lucide-react';
import { speakText } from '../utils/bionic';

interface AudioSpeechBarProps {
  sentences: string[];
  activeSentenceIndex: number;
  onSentenceChange: (index: number) => void;
  speechRate: number;
  onSpeedChange: (speed: number) => void;
}

export const AudioSpeechBar: React.FC<AudioSpeechBarProps> = ({
  sentences,
  activeSentenceIndex,
  onSentenceChange,
  speechRate,
  onSpeedChange,
}) => {
  const [isPlaying, setIsPlaying] = useState<boolean>(false);
  const [cancelFn, setCancelFn] = useState<(() => void) | null>(null);

  const stopAudio = () => {
    if (cancelFn) {
      cancelFn();
      setCancelFn(null);
    }
    if (typeof window !== 'undefined' && 'speechSynthesis' in window) {
      window.speechSynthesis.cancel();
    }
    setIsPlaying(false);
  };

  useEffect(() => {
    return () => {
      stopAudio();
    };
  }, []);

  const playFromIndex = (index: number) => {
    stopAudio();

    if (index >= sentences.length) {
      setIsPlaying(false);
      return;
    }

    onSentenceChange(index);
    setIsPlaying(true);

    const cancel = speakText(
      sentences[index],
      speechRate,
      undefined,
      () => {
        if (index + 1 < sentences.length) {
          playFromIndex(index + 1);
        } else {
          setIsPlaying(false);
        }
      }
    );
    setCancelFn(() => cancel);
  };

  const handleTogglePlay = () => {
    if (isPlaying) {
      stopAudio();
    } else {
      playFromIndex(activeSentenceIndex >= sentences.length ? 0 : activeSentenceIndex);
    }
  };

  const handleRestart = () => {
    stopAudio();
    playFromIndex(0);
  };

  const handleNext = () => {
    stopAudio();
    const nextIdx = Math.min(sentences.length - 1, activeSentenceIndex + 1);
    playFromIndex(nextIdx);
  };

  const speedOptions = [
    { label: '0.7x (Çok Yavaş)', value: 0.7 },
    { label: '0.85x (Sakin)', value: 0.85 },
    { label: '1.0x (Normal)', value: 1.0 },
    { label: '1.2x (Hızlı)', value: 1.2 },
  ];

  return (
    <div
      id="audio-speech-bar"
      className="bg-white/95 backdrop-blur-md rounded-2xl p-3.5 shadow-lg border border-amber-200/90 flex flex-wrap items-center justify-between gap-3 text-slate-800"
    >
      {/* Left: Playback Controls */}
      <div className="flex items-center gap-2">
        <button
          id="play-pause-speech-btn"
          onClick={handleTogglePlay}
          className={`flex items-center gap-2 px-4 py-2.5 rounded-xl font-bold text-sm shadow-md transition-all active:scale-95 ${
            isPlaying
              ? 'bg-amber-500 hover:bg-amber-600 text-white animate-pulse'
              : 'bg-emerald-600 hover:bg-emerald-700 text-white'
          }`}
          title={isPlaying ? 'Seslendirmeyi duraklat' : 'Metni sesli dinle'}
        >
          {isPlaying ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
          <span>{isPlaying ? 'Durdur' : 'Sesli Oku'}</span>
        </button>

        <button
          id="restart-speech-btn"
          onClick={handleRestart}
          className="p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-amber-50 border border-slate-200 transition-colors"
          title="Baştan Oku"
        >
          <RotateCcw className="w-4 h-4" />
        </button>

        <button
          id="next-sentence-btn"
          onClick={handleNext}
          disabled={activeSentenceIndex >= sentences.length - 1}
          className="p-2.5 rounded-xl text-slate-600 hover:text-slate-900 hover:bg-amber-50 border border-slate-200 transition-colors disabled:opacity-40 disabled:pointer-events-none"
          title="Sonraki Cümleye Geç"
        >
          <FastForward className="w-4 h-4" />
        </button>
      </div>

      {/* Center: Current progress indicator */}
      <div className="flex items-center gap-2 text-xs font-semibold text-amber-900 bg-amber-50/80 px-3 py-1.5 rounded-xl border border-amber-200">
        <Sparkles className="w-3.5 h-3.5 text-amber-600" />
        <span>
          Cümle {Math.min(activeSentenceIndex + 1, sentences.length)} / {sentences.length}
        </span>
      </div>

      {/* Right: Speech Rate Selector */}
      <div className="flex items-center gap-1.5">
        <Volume2 className="w-4 h-4 text-slate-500 shrink-0" />
        <span className="text-xs font-medium text-slate-600 hidden sm:inline">Hız:</span>
        <div className="flex bg-slate-100 p-0.5 rounded-xl border border-slate-200">
          {speedOptions.map((opt) => (
            <button
              key={opt.value}
              id={`speed-btn-${opt.value}`}
              onClick={() => {
                onSpeedChange(opt.value);
                if (isPlaying) {
                  playFromIndex(activeSentenceIndex);
                }
              }}
              className={`px-2.5 py-1 text-xs font-bold rounded-lg transition-all ${
                speechRate === opt.value
                  ? 'bg-amber-500 text-white shadow-xs'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {opt.value}x
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};
