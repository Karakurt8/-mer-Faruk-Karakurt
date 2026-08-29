import React, { useState } from 'react';
import { ComprehensionQuestion } from '../types';
import { HelpCircle, CheckCircle, Sparkles, Lightbulb, RefreshCw, Volume2 } from 'lucide-react';
import { speakText } from '../utils/bionic';

interface ComprehensionQuizCardProps {
  questionData: ComprehensionQuestion;
}

export const ComprehensionQuizCard: React.FC<ComprehensionQuizCardProps> = ({
  questionData,
}) => {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [showHint, setShowHint] = useState<boolean>(false);
  const [feedback, setFeedback] = useState<string | null>(null);
  const [loadingFeedback, setLoadingFeedback] = useState<boolean>(false);

  const handleSelectOption = async (index: number) => {
    setSelectedIndex(index);
    const isCorrect = index === questionData.correctOptionIndex;

    // Generate gentle feedback from backend or fallback
    setLoadingFeedback(true);
    try {
      const res = await fetch('/api/reading/evaluate-answer', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          question: questionData.question,
          selectedOption: questionData.options[index],
          isCorrect,
          explanation: questionData.explanation,
        }),
      });
      const data = await res.json();
      if (data.success && data.feedback) {
        setFeedback(data.feedback);
      } else {
        setFeedback(
          isCorrect
            ? 'Harika bir iş çıkardın! Metni çok dikkatli okumuşsun.'
            : 'Çok yaklaştın, harika bir çaba! Birlikte hikayeye tekrar göz atalım.'
        );
      }
    } catch {
      setFeedback(
        isCorrect
          ? 'Tebrikler! Çok iyi odaklandın ve doğru yanıtı buldun.'
          : 'Harika bir deneme! Bir sonraki okumada kesinlikle yakalayacaksın.'
      );
    } finally {
      setLoadingFeedback(false);
    }
  };

  const handleReset = () => {
    setSelectedIndex(null);
    setFeedback(null);
    setShowHint(false);
  };

  const handleReadQuestion = () => {
    speakText(questionData.question, 0.85);
  };

  const isAnswered = selectedIndex !== null;
  const isCorrect = selectedIndex === questionData.correctOptionIndex;

  return (
    <div
      id="comprehension-quiz-card"
      className="bg-white/95 backdrop-blur-xs rounded-3xl p-6 sm:p-7 shadow-md border-2 border-amber-200/90 space-y-5"
    >
      {/* Title */}
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-2.5">
          <span className="p-2 bg-amber-400/20 text-amber-800 rounded-xl">
            <HelpCircle className="w-5 h-5" />
          </span>
          <div>
            <h3 className="text-base font-bold text-slate-800">
              Okuduğunu Anlama Sınaması (1 Kolay Soru)
            </h3>
            <p className="text-xs text-slate-500 font-medium">
              Metni ne kadar iyi anladığını görmek için mini soru
            </p>
          </div>
        </div>

        <button
          id="read-quiz-question-btn"
          onClick={handleReadQuestion}
          className="p-2 text-amber-800 hover:bg-amber-100 rounded-xl transition-colors"
          title="Soruyu sesli dinle"
        >
          <Volume2 className="w-4 h-4" />
        </button>
      </div>

      {/* Question Prompt */}
      <div className="p-4 bg-amber-50/70 rounded-2xl border border-amber-200/80">
        <p className="text-base sm:text-lg font-bold text-slate-800 leading-relaxed">
          {questionData.question}
        </p>
      </div>

      {/* Options List */}
      <div className="space-y-2.5">
        {questionData.options.map((opt, idx) => {
          const isThisSelected = selectedIndex === idx;
          const isThisCorrect = idx === questionData.correctOptionIndex;

          let btnStyle = 'border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 bg-white text-slate-800';

          if (isAnswered) {
            if (isThisSelected && isThisCorrect) {
              btnStyle = 'border-emerald-500 bg-emerald-50 text-emerald-950 ring-2 ring-emerald-400/30';
            } else if (isThisSelected && !isThisCorrect) {
              btnStyle = 'border-amber-400 bg-amber-50/80 text-amber-950 ring-2 ring-amber-300/40';
            } else if (isThisCorrect) {
              btnStyle = 'border-emerald-300 bg-emerald-50/40 text-emerald-900';
            } else {
              btnStyle = 'opacity-50 border-slate-200 bg-slate-50';
            }
          }

          return (
            <button
              key={idx}
              id={`quiz-option-btn-${idx}`}
              onClick={() => !isAnswered && handleSelectOption(idx)}
              disabled={isAnswered}
              className={`w-full text-left p-4 rounded-2xl border-2 transition-all flex items-center justify-between text-sm sm:text-base font-semibold ${btnStyle} ${
                !isAnswered ? 'cursor-pointer active:scale-[0.99]' : 'cursor-default'
              }`}
            >
              <div className="flex items-center gap-3">
                <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 flex items-center justify-center font-bold text-xs shrink-0">
                  {String.fromCharCode(65 + idx)}
                </span>
                <span>{opt}</span>
              </div>
              {isAnswered && isThisCorrect && (
                <CheckCircle className="w-5 h-5 text-emerald-600 shrink-0" />
              )}
            </button>
          );
        })}
      </div>

      {/* Feedback Section */}
      {isAnswered && (
        <div
          id="quiz-feedback-box"
          className={`p-4 rounded-2xl border-2 animate-in fade-in zoom-in-95 duration-200 ${
            isCorrect
              ? 'bg-emerald-50/90 border-emerald-300 text-emerald-950'
              : 'bg-amber-50/90 border-amber-300 text-amber-950'
          }`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`p-2 rounded-xl shrink-0 ${
                isCorrect ? 'bg-emerald-200 text-emerald-900' : 'bg-amber-200 text-amber-900'
              }`}
            >
              <Sparkles className="w-5 h-5" />
            </span>
            <div className="space-y-1">
              <h4 className="font-bold text-sm">
                {isCorrect ? '🌟 Harika Başarı!' : '👏 Harika Bir Deneme!'}
              </h4>
              <p className="text-sm leading-relaxed">
                {loadingFeedback ? 'Öğretmen notu yazılıyor...' : feedback}
              </p>
              {questionData.explanation && (
                <p className="text-xs font-medium opacity-90 pt-1">
                  💡 <strong>Açıklama:</strong> {questionData.explanation}
                </p>
              )}
            </div>
          </div>

          <div className="mt-3 flex justify-end">
            <button
              id="retry-quiz-btn"
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-white/80 hover:bg-white text-xs font-bold rounded-xl border border-black/10 transition-colors shadow-xs"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              <span>Tekrar Dene</span>
            </button>
          </div>
        </div>
      )}

      {/* Hint Accordion */}
      {!isAnswered && (
        <div className="pt-1">
          {showHint ? (
            <div className="p-3 bg-amber-50 rounded-xl border border-amber-200 text-xs text-amber-900 flex items-start gap-2">
              <Lightbulb className="w-4 h-4 text-amber-600 shrink-0 mt-0.5" />
              <div>
                <strong>İpucu:</strong> {questionData.friendlyHint}
              </div>
            </div>
          ) : (
            <button
              id="show-quiz-hint-btn"
              onClick={() => setShowHint(true)}
              className="inline-flex items-center gap-1.5 text-xs font-semibold text-amber-800 hover:text-amber-950 transition-colors"
            >
              <Lightbulb className="w-3.5 h-3.5 text-amber-600" />
              <span>Yardıma mı ihtiyacın var? İpucu Al</span>
            </button>
          )}
        </div>
      )}
    </div>
  );
};
