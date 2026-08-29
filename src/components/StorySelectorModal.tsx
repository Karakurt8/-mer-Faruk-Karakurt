import React, { useState } from 'react';
import { SampleStory, GradeLevel } from '../types';
import { GRADE_LEVELS_CONFIG } from '../data/sampleTexts';
import { BookOpen, Sparkles, X, ChevronRight } from 'lucide-react';

interface StorySelectorModalProps {
  isOpen: boolean;
  onClose: () => void;
  stories: SampleStory[];
  currentStoryId: string;
  currentGradeLevel: GradeLevel;
  onSelectStory: (story: SampleStory) => void;
}

export const StorySelectorModal: React.FC<StorySelectorModalProps> = ({
  isOpen,
  onClose,
  stories,
  currentStoryId,
  currentGradeLevel,
  onSelectStory,
}) => {
  const [selectedFilter, setSelectedFilter] = useState<GradeLevel | 'all'>(currentGradeLevel);

  if (!isOpen) return null;

  const filteredStories =
    selectedFilter === 'all'
      ? stories
      : stories.filter((s) => s.gradeLevel === selectedFilter);

  return (
    <div
      id="story-selector-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4"
      onClick={onClose}
    >
      <div
        id="story-selector-modal-card"
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border-2 border-amber-200 overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-150 flex flex-col max-h-[85vh]"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-orange-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between shrink-0">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-400/20 text-amber-800 rounded-2xl">
              <BookOpen className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Hikaye Kitaplığı & Sınıf Seviyeleri</h3>
              <p className="text-xs text-amber-800 font-medium">Yaş grubuna ve sınıfına uygun hikayeni seç</p>
            </div>
          </div>
          <button
            id="close-story-selector-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Grade Filters */}
        <div className="p-4 bg-amber-50/50 border-b border-amber-100 shrink-0 flex flex-wrap gap-2 items-center">
          <span className="text-xs font-bold text-slate-600 mr-1">Sınıf Derecesi:</span>
          <button
            onClick={() => setSelectedFilter('all')}
            className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
              selectedFilter === 'all'
                ? 'bg-slate-800 text-white shadow-xs'
                : 'bg-white text-slate-700 hover:bg-amber-100 border border-slate-200'
            }`}
          >
            Tüm Sınıflar
          </button>
          {(Object.keys(GRADE_LEVELS_CONFIG) as GradeLevel[]).map((gl) => {
            const info = GRADE_LEVELS_CONFIG[gl];
            const isSelected = selectedFilter === gl;
            return (
              <button
                key={gl}
                id={`filter-grade-${gl}`}
                onClick={() => setSelectedFilter(gl)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                  isSelected
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'bg-white text-slate-700 hover:bg-amber-100 border border-slate-200'
                }`}
              >
                <span>{info.icon}</span>
                <span>
                  {info.name} ({info.ageGroup})
                </span>
              </button>
            );
          })}
        </div>

        {/* Story List */}
        <div className="p-6 overflow-y-auto space-y-3.5 flex-1">
          {filteredStories.map((story) => {
            const isCurrent = story.id === currentStoryId;
            const gradeInfo = GRADE_LEVELS_CONFIG[story.gradeLevel];

            return (
              <div
                key={story.id}
                id={`story-item-${story.id}`}
                onClick={() => {
                  onSelectStory(story);
                  onClose();
                }}
                className={`p-4 rounded-2xl border-2 transition-all cursor-pointer flex items-center justify-between gap-4 ${
                  isCurrent
                    ? 'border-amber-500 bg-amber-50/80 shadow-md ring-2 ring-amber-400/40'
                    : 'border-slate-200 hover:border-amber-300 hover:bg-amber-50/30'
                }`}
              >
                <div className="flex items-start gap-3.5">
                  <span className="text-3xl p-2 bg-white rounded-2xl shadow-xs border border-slate-100 shrink-0">
                    {story.icon}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-center gap-2 mb-1">
                      <span className="text-xs font-bold px-2 py-0.5 rounded-full bg-amber-200/80 text-amber-900">
                        {gradeInfo?.name || story.levelLabel} ({gradeInfo?.ageGroup || story.ageLabel})
                      </span>
                      <span className="text-xs text-slate-500 font-medium">
                        {story.category}
                      </span>
                      {isCurrent && (
                        <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-emerald-600 text-white">
                          Şu An Açık
                        </span>
                      )}
                    </div>
                    <h4 className="text-base font-bold text-slate-800">{story.title}</h4>
                    <p className="text-xs text-slate-600 line-clamp-2 mt-1">{story.summary}</p>
                  </div>
                </div>

                <div className="shrink-0 flex items-center text-amber-600">
                  <ChevronRight className="w-5 h-5" />
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};
