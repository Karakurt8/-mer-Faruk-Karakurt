import React from 'react';
import { ReadingPreferences, ActiveAppMode, GradeLevel } from '../types';
import { GRADE_LEVELS_CONFIG } from '../data/sampleTexts';
import {
  BookOpen,
  Sliders,
  Eye,
  MessageSquare,
  FileText,
  Info,
  Headphones,
  Wand2,
  Gamepad2,
  Presentation,
  ExternalLink,
} from 'lucide-react';

interface NavbarProps {
  preferences: ReadingPreferences;
  onUpdatePreferences: (updated: Partial<ReadingPreferences>) => void;
  onOpenSettings: () => void;
  onOpenTextModal: () => void;
  onToggleChat: () => void;
  onOpenPromptInfo: () => void;
  onOpenGamma: () => void;
  currentStoryTitle: string;
  activeMode: ActiveAppMode;
  onModeChange: (mode: ActiveAppMode) => void;
  currentGradeLevel: GradeLevel;
  onGradeLevelChange: (grade: GradeLevel) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  preferences,
  onUpdatePreferences,
  onOpenSettings,
  onOpenTextModal,
  onToggleChat,
  onOpenPromptInfo,
  onOpenGamma,
  currentStoryTitle,
  activeMode,
  onModeChange,
  currentGradeLevel,
  onGradeLevelChange,
}) => {
  const currentGradeInfo = GRADE_LEVELS_CONFIG[currentGradeLevel];

  const navModes: Array<{ id: ActiveAppMode; label: string; icon: React.ReactNode; badge?: string }> = [
    { id: 'interactive', label: 'Etkileşimli Okuma', icon: <BookOpen className="w-4 h-4" /> },
    { id: 'silent', label: 'Sessiz Okuma', icon: <Eye className="w-4 h-4" />, badge: '🤫' },
    { id: 'audiobook', label: 'Sesli Kitap & Odaklar', icon: <Headphones className="w-4 h-4" />, badge: '🎧' },
    { id: 'creator', label: 'Hikaye Atölyesi', icon: <Wand2 className="w-4 h-4" />, badge: '🪄' },
    { id: 'games', label: 'Eğitici Oyunlar', icon: <Gamepad2 className="w-4 h-4" />, badge: '🎮' },
  ];

  return (
    <header
      id="app-header-nav"
      className="sticky top-0 z-40 bg-white/95 backdrop-blur-md border-b-2 border-amber-200 shadow-xs"
    >
      <div className="max-w-7xl mx-auto px-3 sm:px-6 py-2.5 flex flex-col gap-2.5">
        {/* Top bar: Brand, Grade Switcher & Action Controls */}
        <div className="flex items-center justify-between gap-3 flex-wrap">
          {/* Top-Left: Gamma Presentation Button & Brand Logo */}
          <div className="flex items-center gap-2.5 sm:gap-3">
            {/* Presentation Link Button (Opens https://gamma.app/docs/kv7p8vago5k8sg4 in new tab) */}
            <a
              id="open-gamma-presentation-btn"
              href="https://gamma.app/docs/kv7p8vago5k8sg4"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 px-3 py-2 rounded-2xl bg-gradient-to-r from-indigo-600 via-purple-600 to-indigo-700 hover:from-indigo-700 hover:to-purple-800 text-white font-bold text-xs shadow-md transition-all active:scale-95 border border-indigo-300/40 shrink-0 group ring-2 ring-indigo-400/20"
              title="Gamma Proje Sunumunu Yeni Sekmede Aç"
            >
              <Presentation className="w-4 h-4 text-indigo-200 group-hover:scale-110 transition-transform" />
              <span className="font-extrabold tracking-tight">Sunum</span>
              <ExternalLink className="w-3.5 h-3.5 text-indigo-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse hidden sm:inline-block"></span>
            </a>

            <div className="w-9 h-9 sm:w-10 sm:h-10 rounded-2xl bg-gradient-to-tr from-amber-500 to-orange-400 text-white flex items-center justify-center shadow-md shrink-0">
              <BookOpen className="w-5 h-5 sm:w-6 sm:h-6" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="font-extrabold text-slate-800 text-sm sm:text-lg tracking-tight">
                  Okuma Destek Asistanı
                </h1>
                <span className="hidden sm:inline-block px-2 py-0.5 rounded-full text-[10px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  Disleksi & AI
                </span>
              </div>
              <p className="text-[11px] sm:text-xs text-amber-800 font-medium truncate max-w-[140px] sm:max-w-xs">
                {currentStoryTitle}
              </p>
            </div>
          </div>

          {/* Center: Grade Level & Age Group Selector */}
          <div className="flex items-center gap-1 bg-amber-50/90 p-1 rounded-2xl border border-amber-200 shadow-2xs">
            {(Object.keys(GRADE_LEVELS_CONFIG) as GradeLevel[]).map((gl) => {
              const info = GRADE_LEVELS_CONFIG[gl];
              const isSelected = currentGradeLevel === gl;
              return (
                <button
                  key={gl}
                  id={`nav-grade-btn-${gl}`}
                  onClick={() => onGradeLevelChange(gl)}
                  className={`px-2.5 sm:px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 shrink-0 ${
                    isSelected
                      ? 'bg-amber-500 text-white shadow-xs scale-102 ring-2 ring-amber-300/60'
                      : 'text-slate-700 hover:bg-amber-100/70 hover:text-slate-900'
                  }`}
                  title={`${info.name} (${info.ageGroup}) - ${info.stageTitle}`}
                >
                  <span className="text-xs">{info.icon}</span>
                  <span className="hidden sm:inline">{info.name}</span>
                  <span className="sm:hidden">{info.name.split(' ')[0]}</span>
                  <span className={`text-[10px] hidden md:inline opacity-80 ${isSelected ? 'text-white' : 'text-slate-500'}`}>
                    ({info.ageGroup})
                  </span>
                </button>
              );
            })}
          </div>

          {/* Action Controls */}
          <div className="flex items-center gap-1.5 sm:gap-2">
            {/* Quick Reading Ruler Toggle */}
            <button
              id="quick-ruler-toggle-btn"
              onClick={() =>
                onUpdatePreferences({ readingRulerEnabled: !preferences.readingRulerEnabled })
              }
              className={`hidden md:inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs font-bold transition-all shadow-2xs ${
                preferences.readingRulerEnabled
                  ? 'bg-amber-500 text-white shadow-amber-300/40 ring-2 ring-amber-300/50'
                  : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
              }`}
              title="Okuma cetvelini aç/kapat"
            >
              <Eye className="w-3.5 h-3.5" />
              <span>Cetvel</span>
            </button>

            {/* Change Story / Add Text */}
            <button
              id="open-text-modal-btn"
              onClick={onOpenTextModal}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-amber-100 hover:bg-amber-200 text-amber-900 transition-colors shadow-2xs active:scale-95"
            >
              <FileText className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Metin & Kitaplık</span>
            </button>

            {/* Display Settings */}
            <button
              id="open-display-settings-btn"
              onClick={onOpenSettings}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors shadow-2xs active:scale-95"
              title="Yazı Tipi ve Tema Ayarları"
            >
              <Sliders className="w-4 h-4" />
            </button>

            {/* AI System Instructions Info */}
            <button
              id="open-prompt-info-btn"
              onClick={onOpenPromptInfo}
              className="p-2 rounded-xl text-slate-700 hover:text-slate-900 bg-slate-100 hover:bg-slate-200 transition-colors shadow-2xs active:scale-95"
              title="AI System Prompt ve Gems Kuralları"
            >
              <Info className="w-4 h-4" />
            </button>

            {/* AI Chat Drawer Toggle */}
            <button
              id="open-chat-drawer-btn"
              onClick={onToggleChat}
              className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-xs sm:text-sm font-bold bg-gradient-to-r from-amber-500 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white shadow-md transition-all active:scale-95"
            >
              <MessageSquare className="w-3.5 h-3.5 sm:w-4 sm:h-4" />
              <span className="hidden sm:inline">Asistan</span>
            </button>
          </div>
        </div>

        {/* Bottom Mode Tabs Navigation Bar */}
        <div className="flex items-center gap-1.5 overflow-x-auto pb-0.5 scrollbar-none border-t border-slate-100 pt-1.5">
          {navModes.map((mode) => {
            const isActive = activeMode === mode.id;
            return (
              <button
                key={mode.id}
                id={`nav-mode-btn-${mode.id}`}
                onClick={() => onModeChange(mode.id)}
                className={`px-3.5 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 whitespace-nowrap shrink-0 active:scale-95 ${
                  isActive
                    ? 'bg-amber-500 text-white shadow-sm ring-2 ring-amber-300'
                    : 'bg-slate-100/90 text-slate-700 hover:bg-slate-200'
                }`}
              >
                {mode.icon}
                <span>{mode.label}</span>
                {mode.badge && <span className="text-xs">{mode.badge}</span>}
              </button>
            );
          })}

          <div className="ml-auto text-xs text-amber-900 font-semibold px-2 py-0.5 bg-amber-100/60 rounded-lg hidden lg:flex items-center gap-1">
            <span>{currentGradeInfo.icon}</span>
            <span>{currentGradeInfo.stageTitle}</span>
          </div>
        </div>
      </div>
    </header>
  );
};
