import React, { useState } from 'react';
import { SAMPLE_STORIES, GRADE_LEVELS_CONFIG } from '../data/sampleTexts';
import { SampleStory, GradeLevel } from '../types';
import {
  FileText,
  X,
  Sparkles,
  BookOpen,
  GraduationCap,
  Loader2,
} from 'lucide-react';

interface CustomTextModalProps {
  isOpen: boolean;
  onClose: () => void;
  onSelectStory: (story: SampleStory) => void;
  onProcessCustomText: (text: string, level: GradeLevel) => Promise<void>;
  currentGradeLevel: GradeLevel;
  isLoading: boolean;
}

export const CustomTextModal: React.FC<CustomTextModalProps> = ({
  isOpen,
  onClose,
  onSelectStory,
  onProcessCustomText,
  currentGradeLevel,
  isLoading,
}) => {
  const [activeTab, setActiveTab] = useState<'presets' | 'custom'>('presets');
  const [customText, setCustomText] = useState('');
  const [selectedLevel, setSelectedLevel] = useState<GradeLevel>(currentGradeLevel);

  if (!isOpen) return null;

  const handleCustomSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customText.trim() || isLoading) return;
    await onProcessCustomText(customText, selectedLevel);
    onClose();
  };

  return (
    <div
      id="custom-text-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="custom-text-modal-card"
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border-2 border-amber-200 overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-orange-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-400/20 text-amber-800 rounded-xl">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Metin Seç veya Kendi Metnini Ekle</h3>
              <p className="text-xs text-amber-800 font-medium">
                Ödev metinlerini veya hazır hikayeleri sınıf seviyesine göre anında sadeleştir
              </p>
            </div>
          </div>
          <button
            id="close-text-modal-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Tab switcher */}
        <div className="flex border-b border-slate-200 px-6 pt-3 bg-slate-50 gap-3">
          <button
            id="tab-presets-btn"
            onClick={() => setActiveTab('presets')}
            className={`pb-3 font-bold text-sm border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'presets'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <Sparkles className="w-4 h-4 text-amber-600" />
            <span>Hazır Hikayeler ({SAMPLE_STORIES.length})</span>
          </button>

          <button
            id="tab-custom-btn"
            onClick={() => setActiveTab('custom')}
            className={`pb-3 font-bold text-sm border-b-2 flex items-center gap-2 transition-all ${
              activeTab === 'custom'
                ? 'border-amber-500 text-amber-900'
                : 'border-transparent text-slate-500 hover:text-slate-800'
            }`}
          >
            <FileText className="w-4 h-4 text-amber-600" />
            <span>Kendi Metnini Yapıştır / Yaz</span>
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 overflow-y-auto flex-1">
          {activeTab === 'presets' ? (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3.5">
              {SAMPLE_STORIES.map((story) => {
                const gradeInfo = GRADE_LEVELS_CONFIG[story.gradeLevel];
                return (
                  <div
                    key={story.id}
                    id={`sample-story-card-${story.id}`}
                    onClick={() => {
                      onSelectStory(story);
                      onClose();
                    }}
                    className="p-4 rounded-2xl border-2 border-slate-200 hover:border-amber-400 hover:bg-amber-50/50 cursor-pointer transition-all flex flex-col justify-between group shadow-2xs hover:shadow-md"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-2 mb-1.5">
                        <span className="text-2xl">{story.icon}</span>
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-amber-100 text-amber-900">
                          {gradeInfo.name} ({gradeInfo.ageGroup})
                        </span>
                      </div>
                      <h4 className="font-bold text-slate-800 text-base group-hover:text-amber-900 transition-colors">
                        {story.title}
                      </h4>
                      <span className="text-xs text-amber-700 font-medium block mt-0.5">
                        {story.category}
                      </span>
                      <p className="text-xs text-slate-600 mt-2 leading-relaxed line-clamp-2">
                        {story.summary}
                      </p>
                    </div>

                    <div className="mt-3 pt-2 border-t border-slate-100 flex items-center justify-between text-xs font-semibold text-amber-800">
                      <span>Okumaya Başla</span>
                      <span className="group-hover:translate-x-1 transition-transform">→</span>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <form onSubmit={handleCustomSubmit} className="space-y-4">
              {/* Grade / Age Selector */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-2 flex items-center gap-1.5">
                  <GraduationCap className="w-4 h-4 text-amber-600" />
                  <span>Hedef Sınıf ve Yaş Seviyesi</span>
                </label>
                <div className="grid grid-cols-2 gap-2.5">
                  {(Object.keys(GRADE_LEVELS_CONFIG) as GradeLevel[]).map((gl) => {
                    const info = GRADE_LEVELS_CONFIG[gl];
                    const isSelected = selectedLevel === gl;
                    return (
                      <button
                        key={gl}
                        type="button"
                        id={`select-grade-btn-${gl}`}
                        onClick={() => setSelectedLevel(gl)}
                        className={`p-3 rounded-2xl border-2 font-bold text-xs text-left transition-all flex items-start gap-2 ${
                          isSelected
                            ? 'border-amber-500 bg-amber-50 text-amber-950 shadow-xs ring-1 ring-amber-400'
                            : 'border-slate-200 text-slate-700 hover:border-slate-300'
                        }`}
                      >
                        <span className="text-lg">{info.icon}</span>
                        <div>
                          <span className="block font-bold">
                            {info.name} ({info.ageGroup})
                          </span>
                          <span className="text-[10px] font-normal text-slate-500 line-clamp-1 mt-0.5">
                            {info.stageTitle}
                          </span>
                        </div>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Text Area */}
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase tracking-wide mb-1.5 flex items-center gap-1.5">
                  <FileText className="w-4 h-4 text-amber-600" />
                  <span>Metni Buraya Yapıştırın veya Yazın</span>
                </label>
                <textarea
                  id="custom-text-input"
                  rows={6}
                  value={customText}
                  onChange={(e) => setCustomText(e.target.value)}
                  placeholder="Öğrencinizin okumakta zorlandığı bir hikaye, ders kitabı paragrafı veya ödev metnini buraya yapıştırın..."
                  className="w-full p-4 bg-slate-50 border border-slate-200 rounded-2xl text-slate-800 text-sm focus:bg-white focus:outline-hidden focus:ring-2 focus:ring-amber-400 placeholder:text-slate-400 leading-relaxed resize-none"
                />
              </div>

              <div className="flex justify-end pt-2">
                <button
                  id="submit-custom-text-btn"
                  type="submit"
                  disabled={!customText.trim() || isLoading}
                  className="px-6 py-3 bg-amber-500 hover:bg-amber-600 disabled:opacity-50 text-white font-bold text-sm rounded-xl shadow-md transition-all flex items-center gap-2 active:scale-95"
                >
                  {isLoading ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Yapay Zeka Sadeleştiriyor...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4" />
                      <span>Metni Sadeleştir & Seviyeye Uyarla</span>
                    </>
                  )}
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
};
