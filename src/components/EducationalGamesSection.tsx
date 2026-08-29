import React, { useState, useEffect, useRef } from 'react';
import {
  Gamepad2,
  Trophy,
  Star,
  Sparkles,
  ArrowLeft,
  Volume2,
  CheckCircle2,
  XCircle,
  RotateCcw,
  Timer,
  Zap,
  BookOpen,
  Award,
  ChevronRight,
  Flame,
  HelpCircle,
  Layers,
  Eye,
  Check,
  ChevronUp,
  ChevronDown,
} from 'lucide-react';
import { GradeLevel } from '../types';
import {
  ALL_GAMES_METADATA,
  GameDefinition,
  GameId,
  BDPQ_DATA,
  SYLLABLE_WORDS,
  MEMORY_CARD_PAIRS,
  ANTONYM_SYNONYM_DATA,
  FLASH_WORD_DATA,
  CLOZE_QUESTIONS,
  IDIOM_DATA,
  SENTENCE_ORDER_DATA,
  ROOT_SUFFIX_DATA,
  PARAGRAPH_QUIZZES,
  SPELLING_DATA,
  LITERARY_ARTS_DATA,
} from '../data/gamesData';

interface EducationalGamesSectionProps {
  currentGradeLevel: GradeLevel;
  onGradeLevelChange: (grade: GradeLevel) => void;
}

// Simple Web Speech TTS helper
const playSpeech = (text: string) => {
  if ('speechSynthesis' in window) {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = 'tr-TR';
    utterance.rate = 0.9;
    window.speechSynthesis.speak(utterance);
  }
};

// Gentle audio chime helper using Web Audio API
const playSoundTone = (type: 'correct' | 'wrong' | 'complete' | 'click') => {
  try {
    const AudioContextClass = window.AudioContext || (window as unknown as { webkitAudioContext: typeof AudioContext }).webkitAudioContext;
    if (!AudioContextClass) return;
    const ctx = new AudioContextClass();
    const osc = ctx.createOscillator();
    const gain = ctx.createGain();
    osc.connect(gain);
    gain.connect(ctx.destination);

    const now = ctx.currentTime;
    if (type === 'correct') {
      osc.frequency.setValueAtTime(523.25, now); // C5
      osc.frequency.setValueAtTime(659.25, now + 0.1); // E5
      osc.frequency.setValueAtTime(783.99, now + 0.2); // G5
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.4);
      osc.start(now);
      osc.stop(now + 0.4);
    } else if (type === 'wrong') {
      osc.frequency.setValueAtTime(300, now);
      osc.frequency.setValueAtTime(220, now + 0.12);
      gain.gain.setValueAtTime(0.2, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.3);
      osc.start(now);
      osc.stop(now + 0.3);
    } else if (type === 'complete') {
      osc.frequency.setValueAtTime(440, now);
      osc.frequency.setValueAtTime(554.37, now + 0.1);
      osc.frequency.setValueAtTime(659.25, now + 0.2);
      osc.frequency.setValueAtTime(880, now + 0.3);
      gain.gain.setValueAtTime(0.25, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.6);
      osc.start(now);
      osc.stop(now + 0.6);
    } else {
      osc.frequency.setValueAtTime(440, now);
      gain.gain.setValueAtTime(0.05, now);
      gain.gain.exponentialRampToValueAtTime(0.01, now + 0.08);
      osc.start(now);
      osc.stop(now + 0.08);
    }
  } catch {
    // AudioContext not allowed before user gesture
  }
};

export const EducationalGamesSection: React.FC<EducationalGamesSectionProps> = ({
  currentGradeLevel,
  onGradeLevelChange,
}) => {
  const [selectedGradeFilter, setSelectedGradeFilter] = useState<string>('all');
  const [activeGameId, setActiveGameId] = useState<GameId | null>(null);

  // Global score and streak state stored in localStorage
  const [totalStars, setTotalStars] = useState<number>(() => {
    try {
      return parseInt(localStorage.getItem('okuma_asistani_game_stars') || '0', 10);
    } catch {
      return 0;
    }
  });

  const [currentStreak, setCurrentStreak] = useState<number>(0);

  const addStars = (amount: number) => {
    setTotalStars((prev) => {
      const next = prev + amount;
      try {
        localStorage.setItem('okuma_asistani_game_stars', next.toString());
      } catch {
        // ignore
      }
      return next;
    });
  };

  // Grade filter logic
  const filteredGames = ALL_GAMES_METADATA.filter((game) => {
    if (selectedGradeFilter === 'all') return true;
    if (selectedGradeFilter === 'grade1_2') {
      return game.gradeLevels.includes('grade-1-2');
    }
    if (selectedGradeFilter === 'grade3_4') {
      return game.gradeLevels.includes('grade-3-4');
    }
    if (selectedGradeFilter === 'grade5_6') {
      return game.gradeLevels.includes('grade-5-6');
    }
    if (selectedGradeFilter === 'grade7_8') {
      return game.gradeLevels.includes('grade-7-8');
    }
    return true;
  });

  const activeGameMeta = ALL_GAMES_METADATA.find((g) => g.id === activeGameId);

  return (
    <div id="educational-games-hub" className="space-y-6">
      {/* Top Banner / Stats & Grade Switcher */}
      <div className="bg-gradient-to-r from-amber-500 via-orange-500 to-amber-600 rounded-3xl p-5 sm:p-7 text-white shadow-xl relative overflow-hidden">
        <div className="absolute right-0 top-0 translate-x-8 -translate-y-8 w-48 h-48 bg-white/10 rounded-full blur-2xl pointer-events-none" />
        <div className="relative z-10 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div>
            <div className="flex items-center gap-2 mb-2">
              <span className="px-3 py-1 bg-white/20 backdrop-blur-md rounded-full text-xs font-black uppercase tracking-wider flex items-center gap-1.5 border border-white/30">
                <Gamepad2 className="w-3.5 h-3.5" />
                <span>Pedagojik Oyun Alanı</span>
              </span>
              <span className="text-xs font-bold text-amber-100 hidden sm:inline">
                Disleksi ve Bilişsel Gelişim Egzersizleri
              </span>
            </div>
            <h2 className="text-2xl sm:text-3xl font-extrabold tracking-tight">
              Eğitici Okuma ve Dil Oyunları
            </h2>
            <p className="text-sm text-amber-100 max-w-2xl mt-1 leading-relaxed">
              Her sınıf seviyesine özel hazırlanmış harf ayrımı, hece çarkı, hafıza kartları, takistoskop ve paragraf avcısı oyunlarıyla öğrenmeyi eğlenceye dönüştür!
            </p>
          </div>

          {/* Player stats widget */}
          <div className="flex items-center gap-3 bg-slate-900/40 backdrop-blur-md p-3 rounded-2xl border border-white/20 shrink-0 self-start md:self-auto">
            <div className="flex items-center gap-2 px-3 py-1.5 bg-amber-400/30 rounded-xl border border-amber-300/40 text-amber-200">
              <Star className="w-5 h-5 fill-amber-400 text-amber-300 animate-pulse" />
              <div>
                <div className="text-[10px] uppercase font-bold text-amber-200">Toplam Yıldız</div>
                <div className="text-lg font-black leading-none text-white">{totalStars}</div>
              </div>
            </div>

            <div className="flex items-center gap-2 px-3 py-1.5 bg-orange-400/30 rounded-xl border border-orange-300/40 text-orange-200">
              <Flame className="w-5 h-5 fill-orange-400 text-orange-300" />
              <div>
                <div className="text-[10px] uppercase font-bold text-orange-200">Seri (Kombo)</div>
                <div className="text-lg font-black leading-none text-white">{currentStreak}</div>
              </div>
            </div>
          </div>
        </div>

        {/* Grade Filters */}
        <div className="mt-5 pt-4 border-t border-white/20 flex items-center gap-2 overflow-x-auto pb-1 text-xs font-bold">
          <span className="text-amber-100 text-xs font-medium mr-1 hidden sm:inline">Sınıf Filtresi:</span>
          <button
            onClick={() => setSelectedGradeFilter('all')}
            className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 ${
              selectedGradeFilter === 'all'
                ? 'bg-white text-amber-900 shadow-md font-extrabold scale-105'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            🌟 Tümü ({ALL_GAMES_METADATA.length})
          </button>
          <button
            onClick={() => setSelectedGradeFilter('grade1_2')}
            className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 ${
              selectedGradeFilter === 'grade1_2'
                ? 'bg-white text-amber-900 shadow-md font-extrabold scale-105'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            🌱 1-2. Sınıf (Temel Okuma)
          </button>
          <button
            onClick={() => setSelectedGradeFilter('grade3_4')}
            className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 ${
              selectedGradeFilter === 'grade3_4'
                ? 'bg-white text-amber-900 shadow-md font-extrabold scale-105'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            🌿 3-4. Sınıf (Akıcı Okuma)
          </button>
          <button
            onClick={() => setSelectedGradeFilter('grade5_6')}
            className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 ${
              selectedGradeFilter === 'grade5_6'
                ? 'bg-white text-amber-900 shadow-md font-extrabold scale-105'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            🌳 5-6. Sınıf (Anlam & Kökler)
          </button>
          <button
            onClick={() => setSelectedGradeFilter('grade7_8')}
            className={`px-3.5 py-1.5 rounded-xl transition-all shrink-0 ${
              selectedGradeFilter === 'grade7_8'
                ? 'bg-white text-amber-900 shadow-md font-extrabold scale-105'
                : 'bg-white/15 hover:bg-white/25 text-white'
            }`}
          >
            🎓 7-8. Sınıf (LGS & Paragraf)
          </button>
        </div>
      </div>

      {/* Main Game Screen (if a game is active) OR Game Selection Grid */}
      {activeGameId && activeGameMeta ? (
        <div className="bg-white rounded-3xl p-4 sm:p-8 border-2 border-amber-200 shadow-lg relative">
          {/* Back button and game header */}
          <div className="flex items-center justify-between pb-4 mb-6 border-b border-slate-100 flex-wrap gap-3">
            <button
              onClick={() => {
                setActiveGameId(null);
                playSoundTone('click');
              }}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold transition-all active:scale-95"
            >
              <ArrowLeft className="w-4 h-4" />
              <span>Oyun Menüsüne Dön</span>
            </button>

            <div className="flex items-center gap-2">
              <span className="text-2xl">{activeGameMeta.icon}</span>
              <div>
                <h3 className="text-lg font-black text-slate-800 leading-tight">
                  {activeGameMeta.title}
                </h3>
                <p className="text-xs text-slate-500">{activeGameMeta.subtitle}</p>
              </div>
            </div>

            <span className="px-3 py-1 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
              {activeGameMeta.badge}
            </span>
          </div>

          {/* Active Game Component Router */}
          <ActiveGameRunner
            gameId={activeGameId}
            onEarnStars={addStars}
            streak={currentStreak}
            setStreak={setCurrentStreak}
          />
        </div>
      ) : (
        /* Game Cards Grid */
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4 sm:gap-6">
          {filteredGames.map((game) => (
            <div
              key={game.id}
              className="bg-white rounded-3xl p-5 border-2 border-slate-200 hover:border-amber-400 hover:shadow-xl transition-all flex flex-col justify-between group relative overflow-hidden"
            >
              <div className="absolute top-0 right-0 w-24 h-24 bg-gradient-to-br from-amber-100 to-transparent rounded-bl-full pointer-events-none opacity-40 group-hover:opacity-100 transition-opacity" />

              <div>
                <div className="flex items-start justify-between gap-3 mb-3">
                  <span className="text-3xl p-3 bg-amber-50 rounded-2xl border border-amber-200 group-hover:scale-110 transition-transform inline-block">
                    {game.icon}
                  </span>
                  <div className="flex flex-col items-end gap-1">
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-black uppercase tracking-wider bg-indigo-50 text-indigo-700 border border-indigo-200">
                      {game.category}
                    </span>
                    <span className="px-2.5 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                      {game.badge}
                    </span>
                  </div>
                </div>

                <h3 className="text-base font-extrabold text-slate-800 group-hover:text-amber-700 transition-colors">
                  {game.title}
                </h3>
                <p className="text-xs font-medium text-slate-500 mt-0.5 line-clamp-1">
                  {game.subtitle}
                </p>

                <p className="text-xs text-slate-600 mt-2.5 leading-relaxed">
                  {game.description}
                </p>

                <div className="mt-3.5 p-2 bg-slate-50 rounded-xl border border-slate-100 flex items-start gap-1.5 text-[11px] text-slate-500">
                  <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                  <span className="line-clamp-2">
                    <strong>Kazanım:</strong> {game.pedagogicalFocus}
                  </span>
                </div>
              </div>

              <div className="mt-5 pt-3 border-t border-slate-100">
                <button
                  onClick={() => {
                    setActiveGameId(game.id);
                    playSoundTone('click');
                  }}
                  className="w-full py-2.5 px-4 rounded-xl bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-xs shadow-md transition-all active:scale-95 flex items-center justify-center gap-2 group-hover:shadow-amber-500/25"
                >
                  <Gamepad2 className="w-4 h-4" />
                  <span>Hemen Oyna</span>
                  <ChevronRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

// ============================================================================
// ACTIVE GAME RUNNER & INDIVIDUAL MINI-GAMES
// ============================================================================

interface GameRunnerProps {
  gameId: GameId;
  onEarnStars: (amount: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}

const ActiveGameRunner: React.FC<GameRunnerProps> = ({
  gameId,
  onEarnStars,
  streak,
  setStreak,
}) => {
  switch (gameId) {
    case 'bdpq-detective':
      return <BDPQGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'syllable-wheel':
      return <SyllableWheelGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'memory-cards':
      return <MemoryCardsGame onEarnStars={onEarnStars} />;
    case 'antonym-synonym':
      return <AntonymSynonymGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'tachistoscope-flash':
      return <TachistoscopeGame onEarnStars={onEarnStars} />;
    case 'cloze-sentence':
      return <ClozeSentenceGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'idiom-detective':
      return <IdiomDetectiveGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'sentence-order':
      return <SentenceOrderGame onEarnStars={onEarnStars} />;
    case 'root-suffix-builder':
      return <RootSuffixGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'main-idea-hunter':
      return <MainIdeaHunterGame onEarnStars={onEarnStars} />;
    case 'spelling-duel':
      return <SpellingDuelGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    case 'literary-arts':
      return <LiteraryArtsGame onEarnStars={onEarnStars} streak={streak} setStreak={setStreak} />;
    default:
      return <div>Oyun hazırlanıyor...</div>;
  }
};

// ----------------------------------------------------------------------------
// 1. GAME: b - d - p - q Harf Dedektifi (1-2. Sınıf)
// ----------------------------------------------------------------------------
const BDPQGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, streak, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);
  const [score, setScore] = useState(0);

  const currentQ = BDPQ_DATA[index % BDPQ_DATA.length];

  const handleChoose = (letter: 'b' | 'd' | 'p' | 'q') => {
    if (feedback !== null) return;
    if (letter === currentQ.targetLetter) {
      playSoundTone('correct');
      setFeedback('correct');
      setScore((s) => s + 1);
      setStreak((s) => s + 1);
      onEarnStars(2);
      playSpeech(`${letter} harfi! Harikasın! ${currentQ.wordExample}`);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
      playSpeech(`Dikkat! Doğru harf ${currentQ.targetLetter}`);
    }

    setTimeout(() => {
      setFeedback(null);
      setIndex((i) => (i + 1) % BDPQ_DATA.length);
    }, 1500);
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between">
        <span className="text-xs font-bold text-amber-900">Soru {index + 1} / {BDPQ_DATA.length}</span>
        <span className="text-xs font-black text-amber-800 bg-amber-200 px-3 py-1 rounded-full">
          Doğru: {score}
        </span>
      </div>

      {/* Target card */}
      <div className="bg-gradient-to-b from-amber-100 to-amber-50 rounded-3xl p-8 border-4 border-amber-300 shadow-inner flex flex-col items-center justify-center min-h-[220px] relative">
        <div className="text-7xl font-black text-slate-900 tracking-wider font-mono">
          {currentQ.targetLetter}
        </div>
        <div className="text-sm font-bold text-amber-900 mt-4">
          Kelime Örneği: <span className="font-extrabold text-base text-slate-800">{currentQ.displayWord}</span> ({currentQ.wordExample})
        </div>
        <div className="text-xs text-amber-700 mt-2 bg-white/70 px-3 py-1 rounded-full">
          💡 İpucu: {currentQ.hint}
        </div>

        {feedback === 'correct' && (
          <div className="absolute inset-0 bg-emerald-500/90 rounded-3xl flex flex-col items-center justify-center text-white animate-in zoom-in">
            <CheckCircle2 className="w-16 h-16 mb-2" />
            <span className="text-xl font-black">Harikasın! Doğru Harf 🌟</span>
            <span className="text-sm mt-1">+2 Yıldız Kazandın</span>
          </div>
        )}

        {feedback === 'wrong' && (
          <div className="absolute inset-0 bg-rose-500/90 rounded-3xl flex flex-col items-center justify-center text-white animate-in zoom-in">
            <XCircle className="w-16 h-16 mb-2" />
            <span className="text-xl font-black">Küçük bir dikkat! 🌱</span>
            <span className="text-sm mt-1">Doğru harf: {currentQ.targetLetter} idi</span>
          </div>
        )}
      </div>

      {/* 4 Selection Buckets */}
      <div>
        <p className="text-xs font-bold text-slate-500 mb-3 uppercase">Doğru Sepeti Seç:</p>
        <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
          {(['b', 'd', 'p', 'q'] as const).map((l) => (
            <button
              key={l}
              onClick={() => handleChoose(l)}
              className="py-4 px-3 rounded-2xl bg-white hover:bg-amber-400 hover:text-white border-2 border-slate-200 hover:border-amber-500 shadow-md font-mono text-3xl font-black text-slate-800 transition-all active:scale-95 flex flex-col items-center gap-1 group"
            >
              <span>{l}</span>
              <span className="text-[10px] font-sans font-bold text-slate-400 group-hover:text-amber-100">
                {l === 'b' ? 'Sağ-Aşağı' : l === 'd' ? 'Sol-Aşağı' : l === 'p' ? 'Sağ-Yukarı' : 'Sol-Yukarı'}
              </span>
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 2. GAME: Renkli Hece Çarkı & Birleştirme (1-2. Sınıf)
// ----------------------------------------------------------------------------
const SyllableWheelGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [wordIndex, setWordIndex] = useState(0);
  const [selectedSyllables, setSelectedSyllables] = useState<string[]>([]);
  const [isSuccess, setIsSuccess] = useState(false);

  const currentWord = SYLLABLE_WORDS[wordIndex % SYLLABLE_WORDS.length];
  // Scramble syllables
  const [availableSyllables, setAvailableSyllables] = useState<string[]>([]);

  useEffect(() => {
    const scrambled = [...currentWord.syllables].sort(() => Math.random() - 0.5);
    setAvailableSyllables(scrambled);
    setSelectedSyllables([]);
    setIsSuccess(false);
  }, [wordIndex]);

  const handleAddSyllable = (syl: string, idx: number) => {
    playSoundTone('click');
    const newSelected = [...selectedSyllables, syl];
    setSelectedSyllables(newSelected);

    const newAvailable = availableSyllables.filter((_, i) => i !== idx);
    setAvailableSyllables(newAvailable);

    // Check if word completed
    if (newSelected.length === currentWord.syllables.length) {
      if (newSelected.join('') === currentWord.word) {
        playSoundTone('correct');
        setIsSuccess(true);
        onEarnStars(3);
        setStreak((s) => s + 1);
        playSpeech(`${currentWord.word}! Tebrikler!`);
        setTimeout(() => {
          setWordIndex((w) => (w + 1) % SYLLABLE_WORDS.length);
        }, 1800);
      } else {
        playSoundTone('wrong');
        setStreak(0);
        setTimeout(() => {
          // Reset
          setSelectedSyllables([]);
          setAvailableSyllables([...currentWord.syllables].sort(() => Math.random() - 0.5));
        }, 1000);
      }
    }
  };

  const handleResetCurrent = () => {
    setSelectedSyllables([]);
    setAvailableSyllables([...currentWord.syllables].sort(() => Math.random() - 0.5));
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="bg-emerald-50 p-4 rounded-2xl border border-emerald-200 flex items-center justify-between">
        <span className="text-xs font-bold text-emerald-900">Kelime {wordIndex + 1} / {SYLLABLE_WORDS.length}</span>
        <button
          onClick={handleResetCurrent}
          className="text-xs font-bold text-emerald-800 bg-emerald-200 hover:bg-emerald-300 px-3 py-1 rounded-xl transition-colors flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Sıfırla</span>
        </button>
      </div>

      <div className="bg-gradient-to-b from-emerald-100 to-emerald-50 rounded-3xl p-6 border-4 border-emerald-300 shadow-inner flex flex-col items-center">
        <span className="text-6xl mb-2">{currentWord.emoji}</span>
        <p className="text-xs text-emerald-800 font-bold mb-4">{currentWord.meaning}</p>

        {/* Selected syllable slots */}
        <div className="flex items-center gap-2 min-h-[60px]">
          {currentWord.syllables.map((_, i) => {
            const syl = selectedSyllables[i];
            return (
              <div
                key={i}
                className={`w-20 h-14 rounded-2xl flex items-center justify-center text-xl font-black border-2 transition-all ${
                  syl
                    ? 'bg-emerald-600 text-white border-emerald-700 scale-105 shadow-md'
                    : 'bg-white/80 border-dashed border-emerald-400 text-slate-300'
                }`}
              >
                {syl || '?'}
              </div>
            );
          })}
        </div>

        {isSuccess && (
          <div className="mt-4 text-emerald-800 font-extrabold text-lg animate-bounce">
            🌟 Harika! "{currentWord.word}" kelimesini tamamladın! (+3 Yıldız)
          </div>
        )}
      </div>

      {/* Available Syllable Options */}
      <div>
        <p className="text-xs font-bold text-slate-500 mb-3 uppercase">Hecelere Sırayla Tıkla:</p>
        <div className="flex flex-wrap items-center justify-center gap-3">
          {availableSyllables.map((syl, i) => (
            <button
              key={i}
              onClick={() => handleAddSyllable(syl, i)}
              className="py-3 px-6 rounded-2xl bg-white hover:bg-emerald-500 hover:text-white border-2 border-emerald-300 text-xl font-black text-slate-800 shadow-md transition-all active:scale-95"
            >
              {syl}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 3. GAME: Resimli Kelime Hafıza Kartları (1-2. Sınıf)
// ----------------------------------------------------------------------------
interface CardItem {
  uid: number;
  pairId: string;
  type: 'word' | 'emoji';
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

const MemoryCardsGame: React.FC<{ onEarnStars: (n: number) => void }> = ({ onEarnStars }) => {
  const [cards, setCards] = useState<CardItem[]>([]);
  const [flippedUids, setFlippedUids] = useState<number[]>([]);
  const [isCompleted, setIsCompleted] = useState(false);
  const [moves, setMoves] = useState(0);

  const initGame = () => {
    const deck: CardItem[] = [];
    let uidCounter = 1;
    MEMORY_CARD_PAIRS.forEach((pair) => {
      deck.push({
        uid: uidCounter++,
        pairId: pair.id,
        type: 'word',
        content: pair.word,
        isFlipped: false,
        isMatched: false,
      });
      deck.push({
        uid: uidCounter++,
        pairId: pair.id,
        type: 'emoji',
        content: pair.emoji,
        isFlipped: false,
        isMatched: false,
      });
    });

    deck.sort(() => Math.random() - 0.5);
    setCards(deck);
    setFlippedUids([]);
    setIsCompleted(false);
    setMoves(0);
  };

  useEffect(() => {
    initGame();
  }, []);

  const handleCardClick = (card: CardItem) => {
    if (card.isFlipped || card.isMatched || flippedUids.length === 2) return;
    playSoundTone('click');

    const nextFlipped = [...flippedUids, card.uid];
    setFlippedUids(nextFlipped);

    setCards((prev) =>
      prev.map((c) => (c.uid === card.uid ? { ...c, isFlipped: true } : c))
    );

    if (nextFlipped.length === 2) {
      setMoves((m) => m + 1);
      const card1 = cards.find((c) => c.uid === nextFlipped[0]);
      const card2 = card;

      if (card1 && card2 && card1.pairId === card2.pairId) {
        playSoundTone('correct');
        onEarnStars(2);
        playSpeech(card1.type === 'word' ? card1.content : card2.content);
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              c.pairId === card1.pairId ? { ...c, isMatched: true } : c
            )
          );
          setFlippedUids([]);

          // Check if all matched
          setTimeout(() => {
            setCards((latest) => {
              if (latest.every((c) => c.isMatched)) {
                playSoundTone('complete');
                setIsCompleted(true);
                onEarnStars(5);
              }
              return latest;
            });
          }, 400);
        }, 600);
      } else {
        playSoundTone('wrong');
        setTimeout(() => {
          setCards((prev) =>
            prev.map((c) =>
              nextFlipped.includes(c.uid) ? { ...c, isFlipped: false } : c
            )
          );
          setFlippedUids([]);
        }, 1100);
      }
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="bg-purple-50 p-4 rounded-2xl border border-purple-200 flex items-center justify-between">
        <span className="text-xs font-bold text-purple-900">Hamle Sayısı: {moves}</span>
        <button
          onClick={initGame}
          className="text-xs font-bold text-purple-800 bg-purple-200 hover:bg-purple-300 px-3 py-1 rounded-xl transition-colors flex items-center gap-1"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          <span>Yeniden Dağıt</span>
        </button>
      </div>

      <div className="grid grid-cols-3 sm:grid-cols-4 gap-3">
        {cards.map((c) => (
          <button
            key={c.uid}
            onClick={() => handleCardClick(c)}
            disabled={c.isMatched || c.isFlipped}
            className={`h-24 sm:h-28 rounded-2xl font-bold flex items-center justify-center text-center p-2 border-2 transition-all transform duration-200 ${
              c.isMatched
                ? 'bg-emerald-100 border-emerald-400 text-emerald-900 scale-95 opacity-80'
                : c.isFlipped
                ? 'bg-white border-purple-400 text-slate-800 shadow-md scale-105'
                : 'bg-gradient-to-tr from-purple-600 to-indigo-600 border-purple-700 text-white shadow-md hover:scale-105'
            }`}
          >
            {c.isFlipped || c.isMatched ? (
              <span className={c.type === 'emoji' ? 'text-4xl' : 'text-sm sm:text-base font-black'}>
                {c.content}
              </span>
            ) : (
              <span className="text-2xl opacity-60">✨</span>
            )}
          </button>
        ))}
      </div>

      {isCompleted && (
        <div className="p-6 bg-emerald-500 rounded-3xl text-white text-center animate-in zoom-in space-y-2 shadow-xl">
          <Trophy className="w-12 h-12 mx-auto animate-bounce" />
          <h4 className="text-xl font-black">Tebrikler! Tüm Kartları Eşleştirdin! 🌸</h4>
          <p className="text-sm text-emerald-100">Görsel hafızan harika çalışıyor. +5 Yıldız kazandın!</p>
          <button
            onClick={initGame}
            className="mt-3 px-6 py-2.5 bg-white text-emerald-900 font-extrabold rounded-xl shadow-md hover:bg-emerald-50"
          >
            Tekrar Oyna
          </button>
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// 4. GAME: Zıt ve Eş Anlamlı Kelimeler (3-4. Sınıf)
// ----------------------------------------------------------------------------
const AntonymSynonymGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentPair = ANTONYM_SYNONYM_DATA[index % ANTONYM_SYNONYM_DATA.length];

  // Options: 1 correct + 3 wrong options from other pairs
  const options = React.useMemo(() => {
    const wrong = ANTONYM_SYNONYM_DATA.filter((p) => p.id !== currentPair.id)
      .map((p) => p.wordB)
      .sort(() => Math.random() - 0.5)
      .slice(0, 3);
    return [currentPair.wordB, ...wrong].sort(() => Math.random() - 0.5);
  }, [currentPair]);

  const handleSelect = (choice: string) => {
    if (feedback !== null) return;
    setSelectedAnswer(choice);

    if (choice === currentPair.wordB) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(2);
      setStreak((s) => s + 1);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setSelectedAnswer(null);
      setIndex((i) => (i + 1) % ANTONYM_SYNONYM_DATA.length);
    }, 1400);
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="bg-blue-50 p-4 rounded-2xl border border-blue-200 flex items-center justify-between">
        <span className="text-xs font-bold text-blue-900">Soru {index + 1} / {ANTONYM_SYNONYM_DATA.length}</span>
        <span className="text-xs font-black text-blue-800 bg-blue-200 px-3 py-1 rounded-full">
          İlişki: {currentPair.relationType}
        </span>
      </div>

      <div className="bg-gradient-to-b from-blue-100 to-blue-50 rounded-3xl p-8 border-4 border-blue-300 shadow-inner flex flex-col items-center">
        <span className="text-xs font-bold text-blue-700 uppercase tracking-wider mb-1">
          {currentPair.relationType}ını Bul:
        </span>
        <div className="text-4xl font-black text-slate-800">{currentPair.wordA}</div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {options.map((opt) => {
          let btnStyle = 'bg-white hover:bg-blue-500 hover:text-white border-slate-200';
          if (feedback === 'correct' && opt === currentPair.wordB) {
            btnStyle = 'bg-emerald-500 text-white border-emerald-600 scale-105';
          } else if (feedback === 'wrong' && opt === selectedAnswer) {
            btnStyle = 'bg-rose-500 text-white border-rose-600';
          }

          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`p-4 rounded-2xl border-2 text-lg font-black text-slate-800 transition-all shadow-md active:scale-95 ${btnStyle}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 5. GAME: Takistoskop Hızlı Kelime Flaşı (3-4. Sınıf)
// ----------------------------------------------------------------------------
const TachistoscopeGame: React.FC<{ onEarnStars: (n: number) => void }> = ({ onEarnStars }) => {
  const [index, setIndex] = useState(0);
  const [flashSpeed, setFlashSpeed] = useState<number>(500); // ms
  const [isFlashing, setIsFlashing] = useState(false);
  const [hasFlashed, setHasFlashed] = useState(false);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentQuiz = FLASH_WORD_DATA[index % FLASH_WORD_DATA.length];

  const triggerFlash = () => {
    playSoundTone('click');
    setIsFlashing(true);
    setHasFlashed(false);
    setFeedback(null);

    setTimeout(() => {
      setIsFlashing(false);
      setHasFlashed(true);
    }, flashSpeed);
  };

  const handleSelect = (choice: string) => {
    if (feedback !== null) return;
    if (choice === currentQuiz.word) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(3);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setHasFlashed(false);
      setIndex((i) => (i + 1) % FLASH_WORD_DATA.length);
    }, 1500);
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      {/* Speed Controls */}
      <div className="bg-rose-50 p-4 rounded-2xl border border-rose-200 flex items-center justify-between flex-wrap gap-2">
        <span className="text-xs font-bold text-rose-900">Flaş Hızı:</span>
        <div className="flex items-center gap-1.5">
          {[
            { label: '800ms (Kolay)', val: 800 },
            { label: '500ms (Orta)', val: 500 },
            { label: '300ms (Hızlı)', val: 300 },
            { label: '150ms (Şimşek)', val: 150 },
          ].map((s) => (
            <button
              key={s.val}
              onClick={() => setFlashSpeed(s.val)}
              className={`px-2.5 py-1 rounded-lg text-[11px] font-bold transition-colors ${
                flashSpeed === s.val
                  ? 'bg-rose-600 text-white'
                  : 'bg-white text-rose-900 border border-rose-200'
              }`}
            >
              {s.label}
            </button>
          ))}
        </div>
      </div>

      {/* Flashing Box */}
      <div className="bg-slate-900 rounded-3xl p-10 min-h-[200px] flex flex-col items-center justify-center text-white relative shadow-2xl overflow-hidden border-4 border-rose-400">
        {isFlashing ? (
          <div className="text-4xl sm:text-5xl font-black text-rose-400 tracking-wider font-mono animate-pulse">
            {currentQuiz.word}
          </div>
        ) : hasFlashed ? (
          <div className="text-sm text-slate-400 font-bold">
            👀 Hangi kelimeyi gördün? Aşağıdan seç!
          </div>
        ) : (
          <button
            onClick={triggerFlash}
            className="px-6 py-3 bg-gradient-to-r from-rose-500 to-red-600 hover:from-rose-600 hover:to-red-700 text-white font-extrabold rounded-2xl shadow-lg transition-all active:scale-95 flex items-center gap-2"
          >
            <Eye className="w-5 h-5" />
            <span>Kelime Flaşı Başlat</span>
          </button>
        )}

        {feedback === 'correct' && (
          <div className="absolute inset-0 bg-emerald-600/95 flex flex-col items-center justify-center">
            <CheckCircle2 className="w-12 h-12 mb-1" />
            <span className="text-lg font-black">Harika Göz Refleksi! (+3 Yıldız)</span>
          </div>
        )}
      </div>

      {/* Choices */}
      {hasFlashed && (
        <div className="grid grid-cols-2 gap-3 animate-in fade-in">
          {currentQuiz.options.map((opt) => (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className="p-3.5 rounded-2xl bg-white hover:bg-rose-500 hover:text-white border-2 border-slate-200 font-extrabold text-sm sm:text-base text-slate-800 shadow-md transition-all active:scale-95"
            >
              {opt}
            </button>
          ))}
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// 6. GAME: Cümle Tamamlama Dedektifi (3-4. Sınıf)
// ----------------------------------------------------------------------------
const ClozeSentenceGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentQ = CLOZE_QUESTIONS[index % CLOZE_QUESTIONS.length];

  const handleSelect = (choice: string) => {
    if (feedback !== null) return;
    setSelected(choice);

    if (choice === currentQ.correctAnswer) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(2);
      setStreak((s) => s + 1);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      setIndex((i) => (i + 1) % CLOZE_QUESTIONS.length);
    }, 1400);
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="bg-indigo-50 p-4 rounded-2xl border border-indigo-200 flex items-center justify-between">
        <span className="text-xs font-bold text-indigo-900">Soru {index + 1} / {CLOZE_QUESTIONS.length}</span>
        <span className="text-xs text-indigo-700 bg-indigo-200 px-3 py-1 rounded-full font-bold">
          💡 {currentQ.hint}
        </span>
      </div>

      <div className="bg-gradient-to-b from-indigo-100 to-indigo-50 rounded-3xl p-6 border-4 border-indigo-300 shadow-inner">
        <p className="text-lg sm:text-xl font-bold text-slate-800 leading-relaxed">
          {currentQ.sentence}
        </p>
      </div>

      <div className="grid grid-cols-2 gap-3">
        {currentQ.options.map((opt) => {
          let style = 'bg-white hover:bg-indigo-500 hover:text-white border-slate-200';
          if (feedback === 'correct' && opt === currentQ.correctAnswer) {
            style = 'bg-emerald-500 text-white border-emerald-600 scale-105';
          } else if (feedback === 'wrong' && opt === selected) {
            style = 'bg-rose-500 text-white border-rose-600';
          }
          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`p-3.5 rounded-2xl border-2 text-base font-extrabold text-slate-800 transition-all shadow-md active:scale-95 ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 7. GAME: Deyim & Atasözü Çözücü (5-6. Sınıf)
// ----------------------------------------------------------------------------
const IdiomDetectiveGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<string | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentItem = IDIOM_DATA[index % IDIOM_DATA.length];

  const handleSelect = (choice: string) => {
    if (feedback !== null) return;
    setSelected(choice);

    if (choice === currentItem.meaning) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(3);
      setStreak((s) => s + 1);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      setIndex((i) => (i + 1) % IDIOM_DATA.length);
    }, 1600);
  };

  return (
    <div className="max-w-xl mx-auto space-y-6">
      <div className="bg-amber-50 p-4 rounded-2xl border border-amber-200 flex items-center justify-between">
        <span className="text-xs font-bold text-amber-900">Soru {index + 1} / {IDIOM_DATA.length}</span>
        <span className="text-xs font-black text-amber-800 bg-amber-200 px-3 py-1 rounded-full">
          Tür: {currentItem.type}
        </span>
      </div>

      <div className="bg-gradient-to-b from-amber-100 to-amber-50 rounded-3xl p-6 border-4 border-amber-300 text-center shadow-inner">
        <span className="text-xs font-bold text-amber-700 uppercase tracking-wider block mb-1">
          Bu {currentItem.type}ün Anlamı Nedir?
        </span>
        <div className="text-2xl sm:text-3xl font-black text-slate-800">
          "{currentItem.phrase}"
        </div>
      </div>

      <div className="space-y-2.5">
        {currentItem.options.map((opt) => {
          let style = 'bg-white hover:bg-amber-500 hover:text-white border-slate-200';
          if (feedback === 'correct' && opt === currentItem.meaning) {
            style = 'bg-emerald-500 text-white border-emerald-600 scale-102';
          } else if (feedback === 'wrong' && opt === selected) {
            style = 'bg-rose-500 text-white border-rose-600';
          }
          return (
            <button
              key={opt}
              onClick={() => handleSelect(opt)}
              className={`w-full p-3.5 rounded-2xl border-2 text-sm sm:text-base font-bold text-slate-800 text-left transition-all shadow-md flex items-center gap-2 ${style}`}
            >
              <span className="w-6 h-6 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center text-xs shrink-0 font-mono">
                ➜
              </span>
              <span>{opt}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 8. GAME: Karışık Hikaye Sıralama (5-6. Sınıf)
// ----------------------------------------------------------------------------
const SentenceOrderGame: React.FC<{ onEarnStars: (n: number) => void }> = ({ onEarnStars }) => {
  const [storyIndex, setStoryIndex] = useState(0);
  const story = SENTENCE_ORDER_DATA[storyIndex % SENTENCE_ORDER_DATA.length];
  const [orderedItems, setOrderedItems] = useState(story.scrambled);
  const [isSuccess, setIsSuccess] = useState<boolean | null>(null);

  useEffect(() => {
    setOrderedItems([...story.scrambled].sort(() => Math.random() - 0.5));
    setIsSuccess(null);
  }, [storyIndex]);

  const moveUp = (idx: number) => {
    if (idx === 0) return;
    playSoundTone('click');
    const copy = [...orderedItems];
    const temp = copy[idx - 1];
    copy[idx - 1] = copy[idx];
    copy[idx] = temp;
    setOrderedItems(copy);
  };

  const moveDown = (idx: number) => {
    if (idx === orderedItems.length - 1) return;
    playSoundTone('click');
    const copy = [...orderedItems];
    const temp = copy[idx + 1];
    copy[idx + 1] = copy[idx];
    copy[idx] = temp;
    setOrderedItems(copy);
  };

  const checkOrder = () => {
    const currentOrderIds = orderedItems.map((item) => item.id);
    const isCorrect = currentOrderIds.every(
      (id, idx) => id === story.correctOrder[idx]
    );

    if (isCorrect) {
      playSoundTone('correct');
      setIsSuccess(true);
      onEarnStars(5);
    } else {
      playSoundTone('wrong');
      setIsSuccess(false);
    }
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="bg-teal-50 p-4 rounded-2xl border border-teal-200 flex items-center justify-between">
        <span className="text-xs font-bold text-teal-900">Hikaye: {story.title}</span>
        <button
          onClick={() => setStoryIndex((s) => (s + 1) % SENTENCE_ORDER_DATA.length)}
          className="text-xs font-bold text-teal-800 bg-teal-200 hover:bg-teal-300 px-3 py-1 rounded-xl transition-colors"
        >
          Sonraki Hikaye ➔
        </button>
      </div>

      <p className="text-xs text-slate-500 font-bold">
        🔄 Cümleleri ok yönleriyle yukarı-aşağı taşıyarak olay örgüsünü mantıksal sıraya diz:
      </p>

      <div className="space-y-2.5">
        {orderedItems.map((item, idx) => (
          <div
            key={item.id}
            className="p-3.5 bg-white rounded-2xl border-2 border-slate-200 shadow-xs flex items-center justify-between gap-3"
          >
            <div className="flex items-center gap-3">
              <span className="w-7 h-7 rounded-xl bg-teal-600 text-white font-black text-xs flex items-center justify-center shrink-0">
                {idx + 1}
              </span>
              <p className="text-xs sm:text-sm font-medium text-slate-800">{item.text}</p>
            </div>

            <div className="flex flex-col gap-1 shrink-0">
              <button
                onClick={() => moveUp(idx)}
                disabled={idx === 0}
                className="p-1 rounded-lg bg-slate-100 hover:bg-teal-500 hover:text-white disabled:opacity-30"
              >
                <ChevronUp className="w-3.5 h-3.5" />
              </button>
              <button
                onClick={() => moveDown(idx)}
                disabled={idx === orderedItems.length - 1}
                className="p-1 rounded-lg bg-slate-100 hover:bg-teal-500 hover:text-white disabled:opacity-30"
              >
                <ChevronDown className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        ))}
      </div>

      <div className="pt-2 text-center">
        <button
          onClick={checkOrder}
          className="px-6 py-2.5 bg-teal-600 hover:bg-teal-700 text-white font-extrabold rounded-xl shadow-md transition-all active:scale-95"
        >
          Sıralamayı Kontrol Et
        </button>
      </div>

      {isSuccess === true && (
        <div className="p-4 bg-emerald-500 rounded-2xl text-white text-center font-bold animate-in zoom-in">
          🎉 Harika! Hikayeyi kusursuz sıraya dizdin! (+5 Yıldız)
        </div>
      )}
      {isSuccess === false && (
        <div className="p-3 bg-rose-500 rounded-2xl text-white text-center text-xs font-bold animate-in zoom-in">
          ⚠️ Sıralamada küçük bir kayma var, tekrar gözden geçirip dene.
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// 9. GAME: Kök & Ek Yapbozu (5-6. Sınıf)
// ----------------------------------------------------------------------------
const RootSuffixGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentItem = ROOT_SUFFIX_DATA[index % ROOT_SUFFIX_DATA.length];

  const handleAnswer = (chosenType: 'Yapım Eki' | 'Çekim Eki') => {
    if (feedback !== null) return;
    if (chosenType === currentItem.suffixType) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(2);
      setStreak((s) => s + 1);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setIndex((i) => (i + 1) % ROOT_SUFFIX_DATA.length);
    }, 1800);
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="bg-sky-50 p-4 rounded-2xl border border-sky-200 flex items-center justify-between">
        <span className="text-xs font-bold text-sky-900">Soru {index + 1} / {ROOT_SUFFIX_DATA.length}</span>
        <span className="text-xs font-bold text-sky-700 bg-sky-200 px-3 py-1 rounded-full">
          Kök: {currentItem.root} ({currentItem.rootType})
        </span>
      </div>

      <div className="bg-gradient-to-b from-sky-100 to-sky-50 rounded-3xl p-6 border-4 border-sky-300 shadow-inner">
        <span className="text-xs font-bold text-sky-700 uppercase tracking-wider block mb-1">
          Kelimedeki Ek Hangi Türdendir?
        </span>
        <div className="text-3xl font-black text-slate-800">{currentItem.fullWord}</div>
        <div className="text-sm font-bold text-sky-900 mt-2">
          Ek: <span className="bg-white px-2 py-0.5 rounded-lg border border-sky-200">{currentItem.suffix}</span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <button
          onClick={() => handleAnswer('Yapım Eki')}
          className="p-4 rounded-2xl bg-white hover:bg-sky-600 hover:text-white border-2 border-slate-200 text-base font-extrabold text-slate-800 transition-all shadow-md active:scale-95"
        >
          ⚙️ Yapım Eki
          <span className="block text-[11px] font-medium text-slate-500 mt-1">Anlamı Değiştirir</span>
        </button>

        <button
          onClick={() => handleAnswer('Çekim Eki')}
          className="p-4 rounded-2xl bg-white hover:bg-sky-600 hover:text-white border-2 border-slate-200 text-base font-extrabold text-slate-800 transition-all shadow-md active:scale-95"
        >
          📎 Çekim Eki
          <span className="block text-[11px] font-medium text-slate-500 mt-1">Anlamı Değiştirmez</span>
        </button>
      </div>

      {feedback === 'correct' && (
        <div className="p-3 bg-emerald-500 rounded-2xl text-white text-xs font-bold animate-in zoom-in">
          ✓ Doğru! {currentItem.explanation}
        </div>
      )}
    </div>
  );
};

// ----------------------------------------------------------------------------
// 10. GAME: Paragraf & Ana Fikir Avcısı (7-8. Sınıf - LGS)
// ----------------------------------------------------------------------------
const MainIdeaHunterGame: React.FC<{ onEarnStars: (n: number) => void }> = ({ onEarnStars }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentQ = PARAGRAPH_QUIZZES[index % PARAGRAPH_QUIZZES.length];

  const handleSelect = (idx: number) => {
    if (feedback !== null) return;
    setSelected(idx);

    if (idx === currentQ.correctAnswer) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(5);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
    }

    setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      setIndex((i) => (i + 1) % PARAGRAPH_QUIZZES.length);
    }, 2000);
  };

  return (
    <div className="max-w-2xl mx-auto space-y-5">
      <div className="bg-fuchsia-50 p-4 rounded-2xl border border-fuchsia-200 flex items-center justify-between">
        <span className="text-xs font-bold text-fuchsia-900">Paragraf {index + 1} / {PARAGRAPH_QUIZZES.length}</span>
        <span className="text-xs font-black text-fuchsia-800 bg-fuchsia-200 px-3 py-1 rounded-full">
          LGS Hız Antrenmanı
        </span>
      </div>

      {/* Paragraph Card */}
      <div className="p-5 bg-slate-900 rounded-3xl text-slate-100 shadow-md border-2 border-fuchsia-400 leading-relaxed text-sm sm:text-base">
        {currentQ.paragraph}
      </div>

      <p className="font-extrabold text-sm sm:text-base text-slate-800">
        ❓ {currentQ.question}
      </p>

      <div className="space-y-2.5">
        {currentQ.options.map((opt, i) => {
          let style = 'bg-white hover:bg-fuchsia-600 hover:text-white border-slate-200 text-slate-800';
          if (feedback === 'correct' && i === currentQ.correctAnswer) {
            style = 'bg-emerald-600 text-white border-emerald-700';
          } else if (feedback === 'wrong' && i === selected) {
            style = 'bg-rose-600 text-white border-rose-700';
          }

          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-bold text-left transition-all shadow-xs ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 11. GAME: Yazım Kuralları & Noktalama (7-8. Sınıf)
// ----------------------------------------------------------------------------
const SpellingDuelGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentQ = SPELLING_DATA[index % SPELLING_DATA.length];

  const handleSelect = (idx: number) => {
    if (feedback !== null) return;
    setSelected(idx);

    if (idx === currentQ.correctOptionIndex) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(3);
      setStreak((s) => s + 1);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setSelected(null);
      setIndex((i) => (i + 1) % SPELLING_DATA.length);
    }, 1800);
  };

  return (
    <div className="max-w-xl mx-auto space-y-5">
      <div className="bg-rose-50 p-4 rounded-2xl border border-rose-200 flex items-center justify-between">
        <span className="text-xs font-bold text-rose-900">Soru {index + 1} / {SPELLING_DATA.length}</span>
        <span className="text-xs font-bold text-rose-800 bg-rose-200 px-3 py-1 rounded-full">
          Yazım Hassasiyeti
        </span>
      </div>

      <div className="bg-gradient-to-b from-rose-100 to-rose-50 rounded-3xl p-6 border-4 border-rose-300 text-center shadow-inner">
        <span className="text-xs font-bold text-rose-700 uppercase tracking-wider block mb-2">
          Cümledeki Yazım Kuralı Hatasını Düzelt:
        </span>
        <div className="text-base sm:text-lg font-black text-slate-800">
          "{currentQ.sentence}"
        </div>
      </div>

      <div className="space-y-2.5">
        {currentQ.options.map((opt, i) => {
          let style = 'bg-white hover:bg-rose-600 hover:text-white border-slate-200 text-slate-800';
          if (feedback === 'correct' && i === currentQ.correctOptionIndex) {
            style = 'bg-emerald-600 text-white border-emerald-700';
          } else if (feedback === 'wrong' && i === selected) {
            style = 'bg-rose-600 text-white border-rose-700';
          }
          return (
            <button
              key={i}
              onClick={() => handleSelect(i)}
              className={`w-full p-3.5 rounded-2xl border-2 text-xs sm:text-sm font-bold text-left transition-all shadow-xs ${style}`}
            >
              {opt}
            </button>
          );
        })}
      </div>
    </div>
  );
};

// ----------------------------------------------------------------------------
// 12. GAME: Söz Sanatları Arenası (7-8. Sınıf)
// ----------------------------------------------------------------------------
const LiteraryArtsGame: React.FC<{
  onEarnStars: (n: number) => void;
  streak: number;
  setStreak: React.Dispatch<React.SetStateAction<number>>;
}> = ({ onEarnStars, setStreak }) => {
  const [index, setIndex] = useState(0);
  const [feedback, setFeedback] = useState<'correct' | 'wrong' | null>(null);

  const currentQ = LITERARY_ARTS_DATA[index % LITERARY_ARTS_DATA.length];

  const artsList = [
    'Benzetme (Teşbih)',
    'Kişileştirme (Teşhis)',
    'Abartma (Mübalağa)',
    'Tezat (Zıtlık)',
  ] as const;

  const handleSelect = (art: string) => {
    if (feedback !== null) return;
    if (art === currentQ.correctArt) {
      playSoundTone('correct');
      setFeedback('correct');
      onEarnStars(3);
      setStreak((s) => s + 1);
    } else {
      playSoundTone('wrong');
      setFeedback('wrong');
      setStreak(0);
    }

    setTimeout(() => {
      setFeedback(null);
      setIndex((i) => (i + 1) % LITERARY_ARTS_DATA.length);
    }, 1800);
  };

  return (
    <div className="max-w-xl mx-auto text-center space-y-6">
      <div className="bg-violet-50 p-4 rounded-2xl border border-violet-200 flex items-center justify-between">
        <span className="text-xs font-bold text-violet-900">Soru {index + 1} / {LITERARY_ARTS_DATA.length}</span>
        <span className="text-xs font-black text-violet-800 bg-violet-200 px-3 py-1 rounded-full">
          Edebi Sanat Teşhisi
        </span>
      </div>

      <div className="bg-gradient-to-b from-violet-100 to-violet-50 rounded-3xl p-6 border-4 border-violet-300 shadow-inner">
        <span className="text-xs font-bold text-violet-700 uppercase tracking-wider block mb-2">
          Bu Cümlede Hangi Söz Sanatı Kullanılmıştır?
        </span>
        <div className="text-lg sm:text-xl font-black text-slate-800 italic">
          "{currentQ.exampleText}"
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        {artsList.map((art) => (
          <button
            key={art}
            onClick={() => handleSelect(art)}
            className="p-3.5 rounded-2xl bg-white hover:bg-violet-600 hover:text-white border-2 border-slate-200 text-xs sm:text-sm font-black text-slate-800 transition-all shadow-md active:scale-95"
          >
            {art}
          </button>
        ))}
      </div>

      {feedback === 'correct' && (
        <div className="p-3 bg-emerald-500 rounded-2xl text-white text-xs font-bold animate-in zoom-in">
          ✓ Doğru! {currentQ.explanation}
        </div>
      )}
    </div>
  );
};
