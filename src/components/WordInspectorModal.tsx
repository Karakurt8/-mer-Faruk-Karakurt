import React, { useEffect, useState } from 'react';
import { TrickyWord, GradeLevel } from '../types';
import { Volume2, Sparkles, X, BookOpen, Lightbulb, Loader2 } from 'lucide-react';
import { speakText, getCleanTurkishWord } from '../utils/bionic';

interface WordInspectorModalProps {
  word: string | null;
  gradeLevel: GradeLevel;
  onClose: () => void;
  knownWordData?: TrickyWord;
}

export const WordInspectorModal: React.FC<WordInspectorModalProps> = ({
  word,
  gradeLevel,
  onClose,
  knownWordData,
}) => {
  const [data, setData] = useState<TrickyWord | null>(knownWordData || null);
  const [loading, setLoading] = useState<boolean>(false);
  const [isPlayingAudio, setIsPlayingAudio] = useState<boolean>(false);

  useEffect(() => {
    if (!word) return;

    if (knownWordData && knownWordData.word.toLowerCase() === word.toLowerCase()) {
      setData(knownWordData);
      return;
    }

    const fetchWordInfo = async () => {
      setLoading(true);
      try {
        const res = await fetch('/api/reading/word-help', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ word, gradeLevel }),
        });
        const json = await res.json();
        if (json.success && json.data) {
          setData(json.data);
        } else {
          // Fallback
          setData({
            word,
            simpleDefinition: `"${word}" kelimesi metinde geçen önemli bir sözcüktür.`,
            exampleSentence: `Bugün "${word}" hakkında güzel şeyler öğrendik.`,
            funTip: 'Kelimeyi yavaşça tekrar ederek telaffuz edebilirsin!',
          });
        }
      } catch (err) {
        console.error('Error looking up word:', err);
        setData({
          word,
          simpleDefinition: `"${word}" kelimesi hikayemizin anlamlı bir parçasıdır.`,
          exampleSentence: `"${word}" kelimesini birlikte okuduk.`,
        });
      } finally {
        setLoading(false);
      }
    };

    fetchWordInfo();
  }, [word, knownWordData, gradeLevel]);

  if (!word) return null;

  const handlePlayVoice = (textToSpeak: string) => {
    setIsPlayingAudio(true);
    speakText(textToSpeak, 0.8, undefined, () => {
      setIsPlayingAudio(false);
    });
  };

  const cleanDisplayWord = getCleanTurkishWord(word);

  return (
    <div
      id="word-inspector-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="word-inspector-modal-card"
        className="bg-white rounded-3xl max-w-md w-full shadow-2xl border-2 border-amber-200 overflow-hidden animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 to-amber-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-400/20 text-amber-800 rounded-2xl">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Kelime Keşfi</h3>
              <p className="text-xs text-amber-800 font-medium">Anlam ve Telaffuz Rehberi</p>
            </div>
          </div>
          <button
            id="close-word-inspector-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 space-y-5">
          {loading ? (
            <div className="py-8 flex flex-col items-center justify-center text-amber-700 gap-3">
              <Loader2 className="w-8 h-8 animate-spin" />
              <p className="text-sm font-medium">Kelime inceleniyor...</p>
            </div>
          ) : (
            <>
              {/* Word Display with Uniform Thickness and Single Clean Voice Button */}
              <div className="bg-amber-50/80 rounded-2xl p-5 border border-amber-200 flex items-center justify-between">
                <div>
                  <span className="text-[11px] font-bold uppercase tracking-wider text-amber-800 block mb-1">
                    Okunan Kelime
                  </span>
                  {/* Entire word in 100% uniform font weight and single black text */}
                  <h4 className="text-2xl font-normal text-black tracking-normal">
                    {data?.word || cleanDisplayWord}
                  </h4>
                </div>

                <button
                  id="speak-word-btn"
                  onClick={() => handlePlayVoice(data?.word || cleanDisplayWord)}
                  disabled={isPlayingAudio}
                  className="inline-flex items-center gap-1.5 text-xs font-semibold px-4 py-2.5 bg-amber-500 hover:bg-amber-600 text-white rounded-2xl transition-all shadow-xs active:scale-95 shrink-0"
                >
                  <Volume2 className={`w-4 h-4 ${isPlayingAudio ? 'animate-pulse' : ''}`} />
                  <span>{isPlayingAudio ? 'Okunuyor...' : 'Sesli Dinle'}</span>
                </button>
              </div>

              {/* Simple Definition */}
              <div className="space-y-1.5">
                <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wide">
                  <Sparkles className="w-3.5 h-3.5 text-amber-600" />
                  <span>Basit Anlamı</span>
                </div>
                <p className="text-black font-normal text-base leading-relaxed bg-slate-50 p-3.5 rounded-2xl border border-slate-200">
                  {data?.simpleDefinition || 'Bu kelime hikayemizin önemli bir parçasıdır.'}
                </p>
              </div>

              {/* Example Sentence */}
              {data?.exampleSentence && (
                <div className="space-y-1.5">
                  <div className="flex items-center gap-1.5 text-xs font-bold text-slate-700 uppercase tracking-wide">
                    <BookOpen className="w-3.5 h-3.5 text-emerald-600" />
                    <span>Örnek Cümle</span>
                  </div>
                  <p className="text-black font-normal text-sm bg-emerald-50/60 p-3 rounded-2xl border border-emerald-200">
                    "{data.exampleSentence}"
                  </p>
                </div>
              )}

              {/* Synonym or Fun Tip */}
              {(data?.synonym || data?.funTip) && (
                <div className="flex items-start gap-2.5 p-3.5 bg-amber-50 rounded-2xl border border-amber-200 text-xs text-black font-normal">
                  <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
                  <div className="space-y-1">
                    {data.synonym && (
                      <p>
                        <strong>Benzer / Eş Anlamlı:</strong> {data.synonym}
                      </p>
                    )}
                    {data.funTip && <p>{data.funTip}</p>}
                  </div>
                </div>
              )}
            </>
          )}

          <div className="pt-2">
            <button
              id="close-inspector-footer-btn"
              onClick={onClose}
              className="w-full py-3 bg-slate-100 hover:bg-slate-200 text-slate-800 font-bold text-sm rounded-2xl transition-colors active:scale-95"
            >
              Tamam, Okumaya Devam Et
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
