import React, { useState, useRef } from 'react';
import {
  ReadingPreferences,
  SimplifiedReadingData,
  SampleStory,
  TrickyWord,
  ActiveAppMode,
  GradeLevel,
} from './types';
import { SAMPLE_STORIES, INITIAL_PRESET_DATA, GRADE_LEVELS_CONFIG } from './data/sampleTexts';
import { Navbar } from './components/Navbar';
import { BionicTextViewer } from './components/BionicTextViewer';
import { AudioSpeechBar } from './components/AudioSpeechBar';
import { TrickyWordsPanel } from './components/TrickyWordsPanel';
import { ComprehensionQuizCard } from './components/ComprehensionQuizCard';
import { ReadingRuler } from './components/ReadingRuler';
import { DisplaySettingsModal } from './components/DisplaySettingsModal';
import { CustomTextModal } from './components/CustomTextModal';
import { WordInspectorModal } from './components/WordInspectorModal';
import { AIAssistantChat } from './components/AIAssistantChat';
import { SystemPromptInfoModal } from './components/SystemPromptInfoModal';
import { SilentReadingSection } from './components/SilentReadingSection';
import { AudiobookSection } from './components/AudiobookSection';
import { StoryCreatorSection } from './components/StoryCreatorSection';
import { EducationalGamesSection } from './components/EducationalGamesSection';
import { GammaModal } from './components/GammaModal';
import {
  Sparkles,
  BookOpen,
  Heart,
  Loader2,
  GraduationCap,
  ShieldCheck,
  Type,
} from 'lucide-react';
import { speakText } from './utils/bionic';

const DEFAULT_PREFERENCES: ReadingPreferences = {
  theme: 'cream',
  fontFamily: 'lexend',
  fontSize: 22,
  lineHeight: 1.9,
  letterSpacing: 1.0,
  wordSpacing: 2.0,
  bionicEnabled: false,
  syllableHighlighting: false,
  readingRulerEnabled: false,
  readingRulerHeight: 60,
  speechRate: 0.85,
  focusMode: false,
};

export default function App() {
  const [currentGradeLevel, setCurrentGradeLevel] = useState<GradeLevel>('grade-3-4');
  const [preferences, setPreferences] = useState<ReadingPreferences>(DEFAULT_PREFERENCES);
  const [currentStory, setCurrentStory] = useState<SampleStory>(
    SAMPLE_STORIES.find((s) => s.id === 'yunus-mavis') || SAMPLE_STORIES[0]
  );
  const [readingData, setReadingData] = useState<SimplifiedReadingData>(
    INITIAL_PRESET_DATA['yunus-mavis']
  );
  const [activeSentenceIndex, setActiveSentenceIndex] = useState<number>(0);
  const [activeMode, setActiveMode] = useState<ActiveAppMode>('interactive');
  const [isLoadingSimplify, setIsLoadingSimplify] = useState<boolean>(false);

  // Modals state
  const [isSettingsOpen, setIsSettingsOpen] = useState<boolean>(false);
  const [isTextModalOpen, setIsTextModalOpen] = useState<boolean>(false);
  const [isChatOpen, setIsChatOpen] = useState<boolean>(false);
  const [isPromptInfoOpen, setIsPromptInfoOpen] = useState<boolean>(false);
  const [isGammaOpen, setIsGammaOpen] = useState<boolean>(false);
  const [inspectedWord, setInspectedWord] = useState<string | null>(null);

  const containerRef = useRef<HTMLDivElement | null>(null);
  const gradeInfo = GRADE_LEVELS_CONFIG[currentGradeLevel];

  const updatePreferences = (updated: Partial<ReadingPreferences>) => {
    setPreferences((prev) => ({ ...prev, ...updated }));
  };

  const resetPreferences = () => {
    const config = GRADE_LEVELS_CONFIG[currentGradeLevel];
    setPreferences({
      ...DEFAULT_PREFERENCES,
      fontSize: config.defaultFontSize,
      lineHeight: config.defaultLineHeight,
      letterSpacing: config.defaultLetterSpacing,
      speechRate: config.defaultSpeechRate,
    });
  };

  // Grade level change handler
  const handleGradeLevelChange = (newGrade: GradeLevel) => {
    setCurrentGradeLevel(newGrade);
    const config = GRADE_LEVELS_CONFIG[newGrade];

    // Adapt font size & speech rate to grade defaults
    setPreferences((prev) => ({
      ...prev,
      fontSize: config.defaultFontSize,
      lineHeight: config.defaultLineHeight,
      letterSpacing: config.defaultLetterSpacing,
      speechRate: config.defaultSpeechRate,
    }));

    // Find the first sample story for this grade
    const matchedStory = SAMPLE_STORIES.find((s) => s.gradeLevel === newGrade);
    if (matchedStory) {
      setCurrentStory(matchedStory);
      if (INITIAL_PRESET_DATA[matchedStory.id]) {
        setReadingData(INITIAL_PRESET_DATA[matchedStory.id]);
        setActiveSentenceIndex(0);
      } else {
        processTextWithGemini(matchedStory.rawText, newGrade);
      }
    }
  };

  // Simplification request handler
  const processTextWithGemini = async (rawText: string, gradeLevel: GradeLevel = currentGradeLevel) => {
    setIsLoadingSimplify(true);
    try {
      const response = await fetch('/api/reading/simplify', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text: rawText, gradeLevel }),
      });

      const resJson = await response.json();
      if (resJson.success && resJson.data) {
        setReadingData({
          ...resJson.data,
          gradeLevel,
        });
        setActiveSentenceIndex(0);
      } else {
        throw new Error(resJson.error || 'Metin sadeleştirilemedi.');
      }
    } catch (err: any) {
      console.warn('Backend simplify call fallback:', err);
      // Fallback local text split
      const sentences = rawText
        .split(/(?<=[.?!])\s+/)
        .filter((s) => s.trim().length > 0)
        .map((s) => s.trim());

      setReadingData({
        gradeLevel,
        teacherNote: 'Harika bir okuma parçası! Cümleleri adım adım birlikte okuyalım.',
        simplifiedSentences: sentences.length > 0 ? sentences : [rawText],
        trickyWords: [
          {
            word: 'okuma',
            simpleDefinition: 'Yazılı harfleri ve kelimeleri seslendirme veya anlama.',
            exampleSentence: 'Bugün harika bir kitap okudum.',
          },
        ],
        comprehensionQuestion: {
          question: 'Bu metinde ana konu nedir?',
          options: ['Metnin anlattığı güzel hikaye', 'Bir uzay roketi', 'Rengarenk bir bahçe'],
          correctOptionIndex: 0,
          friendlyHint: 'İlk cümledeki ana kahramanı hatırla.',
          explanation: 'Metin bu konuyu açıklamak için yazılmıştır.',
        },
      });
      setActiveSentenceIndex(0);
    } finally {
      setIsLoadingSimplify(false);
    }
  };

  const handleSelectStory = async (story: SampleStory) => {
    setCurrentStory(story);
    if (story.gradeLevel !== currentGradeLevel) {
      setCurrentGradeLevel(story.gradeLevel);
      const config = GRADE_LEVELS_CONFIG[story.gradeLevel];
      setPreferences((prev) => ({
        ...prev,
        fontSize: config.defaultFontSize,
        lineHeight: config.defaultLineHeight,
        letterSpacing: config.defaultLetterSpacing,
        speechRate: config.defaultSpeechRate,
      }));
    }

    if (INITIAL_PRESET_DATA[story.id]) {
      setReadingData(INITIAL_PRESET_DATA[story.id]);
      setActiveSentenceIndex(0);
    } else {
      await processTextWithGemini(story.rawText, story.gradeLevel);
    }
  };

  const handleStoryGenerated = (storyData: SimplifiedReadingData, storyMeta: SampleStory) => {
    setReadingData(storyData);
    setCurrentStory(storyMeta);
    setActiveSentenceIndex(0);
  };

  const handlePlaySingleSentence = (sentence: string, index: number) => {
    setActiveSentenceIndex(index);
    speakText(sentence, preferences.speechRate);
  };

  const getMatchedTrickyWordData = (word: string): TrickyWord | undefined => {
    return readingData.trickyWords?.find(
      (tw) => tw.word.toLowerCase() === word.toLowerCase()
    );
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#FFFDF7] text-slate-800 selection:bg-amber-200">
      {/* Navigation Header with Grade Selector */}
      <Navbar
        preferences={preferences}
        onUpdatePreferences={updatePreferences}
        onOpenSettings={() => setIsSettingsOpen(true)}
        onOpenTextModal={() => setIsTextModalOpen(true)}
        onToggleChat={() => setIsChatOpen(!isChatOpen)}
        onOpenPromptInfo={() => setIsPromptInfoOpen(true)}
        onOpenGamma={() => setIsGammaOpen(true)}
        currentStoryTitle={currentStory.title}
        activeMode={activeMode}
        onModeChange={(mode) => setActiveMode(mode)}
        currentGradeLevel={currentGradeLevel}
        onGradeLevelChange={handleGradeLevelChange}
      />

      {/* Main Content Area */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 py-5 md:py-7 space-y-6">
        {/* Active Mode View Switcher */}
        {activeMode === 'interactive' && (
          <div className="space-y-6 animate-in fade-in duration-150">
            {/* Welcome Teacher Banner */}
            <div
              id="teacher-welcome-banner"
              className="bg-gradient-to-r from-amber-100 via-amber-50 to-orange-50 border-2 border-amber-200/90 rounded-3xl p-4 sm:p-5 shadow-xs flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div className="flex items-center gap-3">
                <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center font-bold text-2xl shadow-sm shrink-0">
                  {gradeInfo.icon}
                </div>
                <div>
                  <div className="flex items-center gap-2 flex-wrap">
                    <h2 className="font-bold text-slate-800 text-base sm:text-lg">
                      Okuma Dostu: {gradeInfo.name} ({gradeInfo.ageGroup})
                    </h2>
                    <span className="inline-flex items-center gap-1 text-[11px] font-bold text-amber-900 bg-amber-200/70 px-2 py-0.5 rounded-full">
                      <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                      {gradeInfo.stageTitle}
                    </span>
                  </div>
                  <p className="text-xs sm:text-sm text-slate-700 mt-0.5 leading-relaxed">
                    {readingData.teacherNote ||
                      'Tüm metin ve hecelemeler tek tip kalınlıkta hazırlandı. İstediğin kelimeye tıklayıp anlamını öğrenebilirsin!'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
                <button
                  id="header-change-story-btn"
                  onClick={() => setIsTextModalOpen(true)}
                  className="px-3.5 py-2 bg-white hover:bg-amber-100/60 text-slate-800 font-bold text-xs rounded-xl border border-amber-300 shadow-2xs transition-all active:scale-95 flex items-center gap-1.5"
                >
                  <BookOpen className="w-3.5 h-3.5 text-amber-600" />
                  <span>Farklı Metin Seç</span>
                </button>
              </div>
            </div>

            {/* Audio Speech Player Bar */}
            <AudioSpeechBar
              sentences={readingData.simplifiedSentences}
              activeSentenceIndex={activeSentenceIndex}
              onSentenceChange={(idx) => setActiveSentenceIndex(idx)}
              speechRate={preferences.speechRate}
              onSpeedChange={(rate) => updatePreferences({ speechRate: rate })}
            />

            {/* Reading Canvas with Focus Ruler Overlay */}
            <div ref={containerRef} className="relative">
              {isLoadingSimplify ? (
                <div className="bg-white rounded-3xl p-12 border-2 border-amber-200 flex flex-col items-center justify-center text-center gap-3">
                  <Loader2 className="w-10 h-10 text-amber-500 animate-spin" />
                  <h3 className="font-bold text-lg text-slate-800">
                    Metin {gradeInfo.name} Seviyesine Uyarlanıyor...
                  </h3>
                  <p className="text-xs text-slate-500 max-w-sm">
                    Yapay zeka cümle uzunluklarını ve kelimeleri {gradeInfo.ageGroup} grubuna özel olarak sadeleştiriyor.
                  </p>
                </div>
              ) : (
                <>
                  <ReadingRuler preferences={preferences} containerRef={containerRef} />
                  <BionicTextViewer
                    sentences={readingData.simplifiedSentences}
                    preferences={preferences}
                    activeSentenceIndex={activeSentenceIndex}
                    onSentenceClick={(idx) => setActiveSentenceIndex(idx)}
                    onWordClick={(word) => setInspectedWord(word)}
                    onPlaySingleSentence={handlePlaySingleSentence}
                  />
                </>
              )}
            </div>

            {/* Tricky Words Panel in Uniform Font Weight */}
            {!isLoadingSimplify && readingData.trickyWords && (
              <TrickyWordsPanel
                trickyWords={readingData.trickyWords}
                onWordSelect={(word) => setInspectedWord(word)}
              />
            )}

            {/* Interactive 1-Question Comprehension Quiz */}
            {!isLoadingSimplify && readingData.comprehensionQuestion && (
              <ComprehensionQuizCard
                questionData={readingData.comprehensionQuestion}
              />
            )}
          </div>
        )}

        {/* Mode 2: Silent Reading Section */}
        {activeMode === 'silent' && (
          <div className="animate-in fade-in duration-150">
            <SilentReadingSection
              readingData={readingData}
              preferences={preferences}
              onInspectWord={(word) => setInspectedWord(word)}
              onSwitchToInteractive={() => setActiveMode('interactive')}
            />
          </div>
        )}

        {/* Mode 3: Audiobook with Attention Checkpoints */}
        {activeMode === 'audiobook' && (
          <div className="animate-in fade-in duration-150">
            <AudiobookSection
              readingData={readingData}
              preferences={preferences}
              onInspectWord={(word) => setInspectedWord(word)}
              onSpeedChange={(speed) => updatePreferences({ speechRate: speed })}
            />
          </div>
        )}

        {/* Mode 4: Custom Story Creator Studio with Grade-level Presets */}
        {activeMode === 'creator' && (
          <div className="animate-in fade-in duration-150">
            <StoryCreatorSection
              currentGradeLevel={currentGradeLevel}
              onStoryGenerated={handleStoryGenerated}
              onNavigateToMode={(mode) => setActiveMode(mode)}
            />
          </div>
        )}

        {/* Mode 5: Educational Games Tailored to Each Grade Level */}
        {activeMode === 'games' && (
          <div className="animate-in fade-in duration-150">
            <EducationalGamesSection
              currentGradeLevel={currentGradeLevel}
              onGradeLevelChange={handleGradeLevelChange}
            />
          </div>
        )}

        {/* Quick Dyslexia Features Footer */}
        <div
          id="features-footer-banner"
          className="bg-white/80 backdrop-blur-xs rounded-2xl p-5 border border-amber-200/70 grid grid-cols-1 sm:grid-cols-3 gap-4 text-xs text-slate-600"
        >
          <div className="flex items-start gap-2.5">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0">
              <GraduationCap className="w-4 h-4 text-amber-700" />
            </span>
            <div>
              <strong className="font-bold text-slate-800 block">Her Sınıfa Özel Oyunlar</strong>
              <span>1-2, 3-4, 5-6 ve 7-8. sınıflara özel interaktif dil ve okuma oyunları.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0">
              <Type className="w-4 h-4 text-amber-700" />
            </span>
            <div>
              <strong className="font-bold text-slate-800 block">Tek Tip Kalınlık</strong>
              <span>Tüm heceleme ve metin karakterleri eşit kalınlıkta, net ve sade sunulur.</span>
            </div>
          </div>

          <div className="flex items-start gap-2.5">
            <span className="p-2 bg-amber-100 text-amber-800 rounded-xl shrink-0">
              <ShieldCheck className="w-4 h-4 text-amber-700" />
            </span>
            <div>
              <strong className="font-bold text-slate-800 block">5 Kapsamlı Mod & Destek</strong>
              <span>Etkileşimli okuma, sessiz, sesli kitap, hikaye atölyesi ve eğitici oyunlar.</span>
            </div>
          </div>
        </div>
      </main>

      {/* Floating Chat Button for Mobile */}
      <button
        id="floating-chat-toggle-btn"
        onClick={() => setIsChatOpen(!isChatOpen)}
        className="fixed bottom-6 right-6 z-30 sm:hidden p-4 rounded-full bg-gradient-to-r from-amber-500 to-orange-500 text-white shadow-xl shadow-amber-500/30 flex items-center justify-center active:scale-95"
      >
        <Sparkles className="w-6 h-6" />
      </button>

      {/* Modals and Drawers */}
      <GammaModal
        isOpen={isGammaOpen}
        onClose={() => setIsGammaOpen(false)}
      />
      <DisplaySettingsModal
        isOpen={isSettingsOpen}
        onClose={() => setIsSettingsOpen(false)}
        preferences={preferences}
        onUpdatePreferences={updatePreferences}
        onResetPreferences={resetPreferences}
      />

      <CustomTextModal
        isOpen={isTextModalOpen}
        onClose={() => setIsTextModalOpen(false)}
        onSelectStory={handleSelectStory}
        currentGradeLevel={currentGradeLevel}
        onProcessCustomText={async (text, level) => {
          const config = GRADE_LEVELS_CONFIG[level];
          setCurrentStory({
            id: 'custom-' + Date.now(),
            title: 'Özel Eklenen Metin',
            category: 'Kullanıcı Metni',
            gradeLevel: level,
            levelLabel: config.name,
            ageLabel: config.ageGroup,
            icon: '📝',
            summary: text.slice(0, 100) + '...',
            rawText: text,
          });
          await processTextWithGemini(text, level);
        }}
        isLoading={isLoadingSimplify}
      />

      <WordInspectorModal
        word={inspectedWord}
        gradeLevel={currentGradeLevel}
        onClose={() => setInspectedWord(null)}
        knownWordData={inspectedWord ? getMatchedTrickyWordData(inspectedWord) : undefined}
      />

      <AIAssistantChat
        isOpen={isChatOpen}
        onClose={() => setIsChatOpen(false)}
        currentText={readingData.simplifiedSentences.join(' ')}
        gradeLevel={currentGradeLevel}
        onInspectWord={(w) => setInspectedWord(w)}
      />

      <SystemPromptInfoModal
        isOpen={isPromptInfoOpen}
        onClose={() => setIsPromptInfoOpen(false)}
      />
    </div>
  );
}
