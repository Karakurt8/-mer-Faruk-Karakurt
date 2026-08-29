import React from 'react';
import { ReadingPreferences, ThemeType, FontType } from '../types';
import {
  X,
  Type,
  Palette,
  Eye,
  Sliders,
  Layers,
  RotateCcw,
  Check,
} from 'lucide-react';

interface DisplaySettingsModalProps {
  isOpen: boolean;
  onClose: () => void;
  preferences: ReadingPreferences;
  onUpdatePreferences: (updated: Partial<ReadingPreferences>) => void;
  onResetPreferences: () => void;
}

export const DisplaySettingsModal: React.FC<DisplaySettingsModalProps> = ({
  isOpen,
  onClose,
  preferences,
  onUpdatePreferences,
  onResetPreferences,
}) => {
  if (!isOpen) return null;

  const themes: Array<{ id: ThemeType; name: string; bg: string; border: string; text: string; preview: string }> = [
    { id: 'cream', name: 'Sıcak Krem', bg: 'bg-[#FFFDF7]', border: 'border-amber-200', text: 'text-slate-800', preview: '#FFFDF7' },
    { id: 'butter', name: 'Açık Sarı', bg: 'bg-[#FEF9C3]', border: 'border-yellow-300', text: 'text-amber-950', preview: '#FEF9C3' },
    { id: 'mint', name: 'Nane Yeşili', bg: 'bg-[#F0FDF4]', border: 'border-emerald-200', text: 'text-emerald-950', preview: '#F0FDF4' },
    { id: 'sky', name: 'Gök Mavisi', bg: 'bg-[#F0F9FF]', border: 'border-sky-200', text: 'text-sky-950', preview: '#F0F9FF' },
    { id: 'slate', name: 'Koyu Gece', bg: 'bg-[#0F172A]', border: 'border-slate-700', text: 'text-slate-100', preview: '#0F172A' },
  ];

  const fonts: Array<{ id: FontType; name: string; fontClass: string; desc: string }> = [
    { id: 'lexend', name: 'Lexend', fontClass: 'font-lexend', desc: 'Disleksi & okuma akıcılığı için özel tasarlandı' },
    { id: 'comic', name: 'Comic Neue', fontClass: 'font-comic', desc: 'Yuvarlak ve ayırt edici çocuk dostu harfler' },
    { id: 'atkinson', name: 'Atkinson', fontClass: 'font-atkinson', desc: 'Yüksek kontrast ve net karakter ayrımı' },
    { id: 'sans', name: 'Jakarta Sans', fontClass: 'font-sans-clean', desc: 'Modern ve dengeli harf aralıkları' },
  ];

  return (
    <div
      id="display-settings-modal-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="display-settings-card"
        className="bg-white rounded-3xl max-w-xl w-full shadow-2xl border-2 border-amber-200 overflow-hidden my-6 animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-orange-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-400/20 text-amber-800 rounded-xl">
              <Sliders className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Okuma Görünüm Ayarları</h3>
              <p className="text-xs text-amber-800 font-medium">Disleksi ve göz rahatlığı için kişiselleştirin</p>
            </div>
          </div>
          <button
            id="close-display-settings-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Modal Body */}
        <div className="p-6 space-y-6 max-h-[75vh] overflow-y-auto">
          {/* 1. Theme Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
              <Palette className="w-4 h-4 text-amber-600" />
              <span>Gözü Yormayan Pastel Arka Planlar</span>
            </div>
            <div className="grid grid-cols-5 gap-2.5">
              {themes.map((t) => (
                <button
                  key={t.id}
                  id={`theme-btn-${t.id}`}
                  onClick={() => onUpdatePreferences({ theme: t.id })}
                  className={`flex flex-col items-center p-2.5 rounded-2xl border-2 transition-all text-center relative ${
                    preferences.theme === t.id
                      ? 'border-amber-500 shadow-md ring-2 ring-amber-400/30 scale-102'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <span
                    className="w-8 h-8 rounded-full shadow-inner border border-black/10 flex items-center justify-center mb-1.5"
                    style={{ backgroundColor: t.preview }}
                  >
                    {preferences.theme === t.id && (
                      <Check className={`w-4 h-4 ${t.id === 'slate' ? 'text-white' : 'text-slate-800'}`} />
                    )}
                  </span>
                  <span className="text-xs font-medium text-slate-700">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          {/* 2. Font Selection */}
          <div className="space-y-2.5">
            <div className="flex items-center gap-2 text-xs font-bold text-slate-700 uppercase tracking-wide">
              <Type className="w-4 h-4 text-amber-600" />
              <span>Disleksi Dostu Yazı Tipleri (Font)</span>
            </div>
            <div className="grid grid-cols-2 gap-2.5">
              {fonts.map((f) => (
                <button
                  key={f.id}
                  id={`font-btn-${f.id}`}
                  onClick={() => onUpdatePreferences({ fontFamily: f.id })}
                  className={`p-3 text-left rounded-2xl border-2 transition-all ${
                    preferences.fontFamily === f.id
                      ? 'border-amber-500 bg-amber-50/60 shadow-xs'
                      : 'border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className={`text-base font-bold text-slate-800 ${f.fontClass}`}>
                      {f.name}
                    </span>
                    {preferences.fontFamily === f.id && (
                      <span className="w-2 h-2 rounded-full bg-amber-500" />
                    )}
                  </div>
                  <p className="text-[11px] text-slate-500 mt-1 line-clamp-1">{f.desc}</p>
                </button>
              ))}
            </div>
          </div>

          {/* 3. Reading Focus Tools */}
          <div className="space-y-3 bg-amber-50/50 p-4 rounded-2xl border border-amber-200/80">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-amber-400/20 text-amber-800 rounded-lg">
                  <Eye className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-sm font-bold text-slate-800 block">Okuma Cetveli (Focus Ruler)</span>
                  <span className="text-xs text-slate-500">Kelime/satır atlamayı önleyen hareketli odak şeridi</span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  id="reading-ruler-toggle"
                  type="checkbox"
                  checked={preferences.readingRulerEnabled}
                  onChange={(e) => onUpdatePreferences({ readingRulerEnabled: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
              </label>
            </div>

            <div className="flex items-center justify-between pt-2 border-t border-amber-200/50">
              <div className="flex items-center gap-2">
                <span className="p-1.5 bg-amber-400/20 text-amber-800 rounded-lg">
                  <Layers className="w-4 h-4" />
                </span>
                <div>
                  <span className="text-sm font-bold text-slate-800 block">Tek Cümle Odak Modu</span>
                  <span className="text-xs text-slate-500">Sadece okunan cümleyi öne çıkarır, diğerlerini silikleştirir</span>
                </div>
              </div>
              <label className="relative inline-flex items-center cursor-pointer">
                <input
                  id="focus-mode-toggle"
                  type="checkbox"
                  checked={preferences.focusMode}
                  onChange={(e) => onUpdatePreferences({ focusMode: e.target.checked })}
                  className="sr-only peer"
                />
                <div className="w-11 h-6 bg-slate-200 peer-focus:outline-hidden rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-slate-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-amber-500"></div>
              </label>
            </div>
          </div>

          {/* 4. Font Size & Spacing Sliders */}
          <div className="space-y-4">
            {/* Font Size */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Yazı Boyutu (Font Size)</span>
                <span className="text-amber-700 font-bold">{preferences.fontSize}px</span>
              </div>
              <input
                id="font-size-slider"
                type="range"
                min="18"
                max="34"
                step="2"
                value={preferences.fontSize}
                onChange={(e) => onUpdatePreferences({ fontSize: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
              <div className="flex justify-between text-[10px] text-slate-400">
                <span>Küçük (18px)</span>
                <span>Standart (22px)</span>
                <span>Büyük (34px)</span>
              </div>
            </div>

            {/* Line Height */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Satır Aralığı (Geniş Boşluk)</span>
                <span className="text-amber-700 font-bold">{preferences.lineHeight.toFixed(1)}x</span>
              </div>
              <input
                id="line-height-slider"
                type="range"
                min="1.5"
                max="2.5"
                step="0.1"
                value={preferences.lineHeight}
                onChange={(e) => onUpdatePreferences({ lineHeight: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>

            {/* Letter Spacing */}
            <div className="space-y-1.5">
              <div className="flex justify-between text-xs font-semibold text-slate-700">
                <span>Harf Aralığı (Letter Spacing)</span>
                <span className="text-amber-700 font-bold">+{preferences.letterSpacing}px</span>
              </div>
              <input
                id="letter-spacing-slider"
                type="range"
                min="0"
                max="4"
                step="0.5"
                value={preferences.letterSpacing}
                onChange={(e) => onUpdatePreferences({ letterSpacing: Number(e.target.value) })}
                className="w-full h-2 bg-slate-200 rounded-lg appearance-none cursor-pointer accent-amber-500"
              />
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex items-center justify-between">
          <button
            id="reset-preferences-btn"
            onClick={onResetPreferences}
            className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 hover:text-slate-900 transition-colors"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            <span>Varsayılana Sıfırla</span>
          </button>
          <button
            id="apply-settings-btn"
            onClick={onClose}
            className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl transition-all shadow-sm active:scale-95"
          >
            Kaydet & Uygula
          </button>
        </div>
      </div>
    </div>
  );
};
