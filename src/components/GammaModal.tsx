import React, { useState, useEffect } from 'react';
import {
  X,
  ExternalLink,
  Maximize2,
  Minimize2,
  Presentation,
  RotateCw,
  Sparkles,
  Link,
  Check,
  Edit3,
} from 'lucide-react';

interface GammaModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const DEFAULT_GAMMA_URL = 'https://gamma.app/embed/disleksi-ve-okuma-destek-asistani-tanitimi';
const STORAGE_KEY = 'okuma_asistani_gamma_presentation_url';

export const GammaModal: React.FC<GammaModalProps> = ({ isOpen, onClose }) => {
  const [gammaUrl, setGammaUrl] = useState<string>(() => {
    try {
      return localStorage.getItem(STORAGE_KEY) || DEFAULT_GAMMA_URL;
    } catch {
      return DEFAULT_GAMMA_URL;
    }
  });

  const [inputUrl, setInputUrl] = useState<string>(gammaUrl);
  const [isEditingUrl, setIsEditingUrl] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [iframeKey, setIframeKey] = useState(0);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (isOpen) {
      try {
        const saved = localStorage.getItem(STORAGE_KEY);
        if (saved) {
          setGammaUrl(saved);
          setInputUrl(saved);
        }
      } catch {
        // ignore
      }
    }
  }, [isOpen]);

  if (!isOpen) return null;

  // Convert normal gamma.app link to embed if needed
  const formatGammaUrl = (raw: string): string => {
    const trimmed = raw.trim();
    if (!trimmed) return DEFAULT_GAMMA_URL;

    // If it's already an embed link
    if (trimmed.includes('gamma.app/embed/')) {
      return trimmed;
    }

    // If it's docs or public link: https://gamma.app/docs/xyz... -> https://gamma.app/embed/xyz...
    if (trimmed.includes('gamma.app/docs/')) {
      return trimmed.replace('gamma.app/docs/', 'gamma.app/embed/');
    }
    if (trimmed.includes('gamma.app/public/')) {
      return trimmed.replace('gamma.app/public/', 'gamma.app/embed/');
    }

    return trimmed;
  };

  const handleSaveUrl = (e?: React.FormEvent) => {
    if (e) e.preventDefault();
    const formatted = formatGammaUrl(inputUrl);
    setGammaUrl(formatted);
    setInputUrl(formatted);
    setIsEditingUrl(false);
    setIframeKey((prev) => prev + 1);
    try {
      localStorage.setItem(STORAGE_KEY, formatted);
    } catch {
      // ignore
    }
  };

  const handleResetDefault = () => {
    setGammaUrl(DEFAULT_GAMMA_URL);
    setInputUrl(DEFAULT_GAMMA_URL);
    setIsEditingUrl(false);
    setIframeKey((prev) => prev + 1);
    try {
      localStorage.removeItem(STORAGE_KEY);
    } catch {
      // ignore
    }
  };

  const handleCopyLink = () => {
    navigator.clipboard.writeText(gammaUrl);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  const handleOpenExternal = () => {
    // Open direct viewing page
    const directUrl = gammaUrl.replace('gamma.app/embed/', 'gamma.app/docs/');
    window.open(directUrl, '_blank', 'noopener,noreferrer');
  };

  const currentEmbedUrl = formatGammaUrl(gammaUrl);

  return (
    <div
      id="gamma-presentation-modal-backdrop"
      className={`fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-xs flex items-center justify-center p-2 sm:p-4 transition-all ${
        isFullscreen ? 'p-0' : ''
      }`}
      onClick={onClose}
    >
      <div
        id="gamma-presentation-modal-card"
        className={`bg-slate-900 rounded-3xl w-full border-2 border-indigo-500/40 shadow-2xl flex flex-col overflow-hidden transition-all duration-200 ${
          isFullscreen ? 'h-full w-full rounded-none border-none' : 'max-w-6xl h-[90vh]'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-slate-900 via-indigo-950/60 to-slate-900 px-4 sm:px-6 py-3 border-b border-indigo-500/30 flex items-center justify-between gap-3 text-white">
          <div className="flex items-center gap-3 min-w-0">
            <span className="w-10 h-10 rounded-2xl bg-gradient-to-tr from-indigo-500 to-purple-500 text-white flex items-center justify-center shadow-md shrink-0">
              <Presentation className="w-5 h-5" />
            </span>
            <div className="min-w-0">
              <div className="flex items-center gap-2 flex-wrap">
                <h3 className="font-extrabold text-sm sm:text-base text-slate-100 flex items-center gap-2">
                  <span>Proje Sunumu</span>
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded-full bg-indigo-500/20 text-indigo-300 border border-indigo-500/40">
                    İnteraktif Slayt
                  </span>
                </h3>
              </div>
              <p className="text-[11px] text-indigo-200/80 truncate">
                Disleksi dostu okuma asistanı proje tanıtımı ve pedagojik sunumu
              </p>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
            {/* Edit / Change URL */}
            <button
              id="edit-gamma-url-btn"
              onClick={() => setIsEditingUrl(!isEditingUrl)}
              className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1.5 ${
                isEditingUrl
                  ? 'bg-indigo-600 text-white'
                  : 'bg-slate-800 hover:bg-slate-700 text-indigo-300 border border-indigo-500/30'
              }`}
              title="Sunum linkini değiştir veya güncelle"
            >
              <Edit3 className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sunum Linki</span>
            </button>

            {/* Refresh iframe */}
            <button
              id="refresh-gamma-iframe-btn"
              onClick={() => setIframeKey((k) => k + 1)}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
              title="Sunumu Yenile"
            >
              <RotateCw className="w-4 h-4" />
            </button>

            {/* Direct external new tab */}
            <button
              id="open-gamma-external-btn"
              onClick={handleOpenExternal}
              className="px-3 py-1.5 text-xs font-bold bg-indigo-500/20 hover:bg-indigo-500/30 text-indigo-300 border border-indigo-500/40 rounded-xl transition-colors flex items-center gap-1.5"
              title="Gamma'da yeni sekmede tam ekran aç"
            >
              <ExternalLink className="w-3.5 h-3.5" />
              <span className="hidden md:inline">Yeni Sekmede Aç</span>
            </button>

            {/* Fullscreen Toggle */}
            <button
              id="toggle-gamma-fullscreen-btn"
              onClick={() => setIsFullscreen(!isFullscreen)}
              className="p-2 text-slate-300 hover:text-white bg-slate-800 hover:bg-slate-700 rounded-xl transition-colors"
              title={isFullscreen ? 'Pencereye Dön' : 'Tam Ekran'}
            >
              {isFullscreen ? <Minimize2 className="w-4 h-4" /> : <Maximize2 className="w-4 h-4" />}
            </button>

            {/* Close */}
            <button
              id="close-gamma-modal-btn"
              onClick={onClose}
              className="p-2 text-slate-400 hover:text-white hover:bg-red-500/20 rounded-xl transition-colors ml-1"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Optional URL Edit Bar */}
        {isEditingUrl && (
          <form
            onSubmit={handleSaveUrl}
            className="bg-slate-800/90 px-4 sm:px-6 py-2.5 border-b border-indigo-500/20 flex flex-col sm:flex-row items-center gap-2 text-xs"
          >
            <div className="flex items-center gap-2 text-indigo-300 shrink-0">
              <Link className="w-4 h-4" />
              <span className="font-bold">Gamma Linki (URL):</span>
            </div>
            <input
              id="gamma-url-input"
              type="url"
              value={inputUrl}
              onChange={(e) => setInputUrl(e.target.value)}
              placeholder="https://gamma.app/docs/... veya https://gamma.app/embed/..."
              className="w-full flex-1 px-3 py-1.5 bg-slate-900 text-white rounded-xl border border-indigo-500/40 focus:outline-hidden focus:ring-2 focus:ring-indigo-400 text-xs"
            />
            <div className="flex items-center gap-1.5 self-end sm:self-auto shrink-0">
              <button
                type="submit"
                className="px-3 py-1.5 bg-indigo-600 hover:bg-indigo-500 text-white font-bold rounded-xl transition-colors flex items-center gap-1"
              >
                <Check className="w-3.5 h-3.5" />
                <span>Uygula</span>
              </button>
              <button
                type="button"
                onClick={handleResetDefault}
                className="px-3 py-1.5 text-slate-400 hover:text-slate-200 transition-colors"
              >
                Sıfırla
              </button>
            </div>
          </form>
        )}

        {/* Presentation Iframe Container */}
        <div className="flex-1 bg-slate-950 relative overflow-hidden flex items-center justify-center">
          <iframe
            key={iframeKey}
            id="gamma-presentation-iframe"
            src={currentEmbedUrl}
            title="Gamma Sunumu"
            className="w-full h-full border-0 bg-slate-900"
            allow="fullscreen"
            allowFullScreen
          />
        </div>

        {/* Footer */}
        <div className="bg-slate-900 px-4 py-2 border-t border-slate-800 flex items-center justify-between text-xs text-slate-400">
          <div className="flex items-center gap-2 truncate">
            <Sparkles className="w-3.5 h-3.5 text-indigo-400 shrink-0" />
            <span className="truncate">
              Öğretmenler ve veliler için hazırlanmış Gamma interaktif sunum kartları.
            </span>
          </div>

          <div className="flex items-center gap-3 shrink-0 ml-2">
            <button
              onClick={handleCopyLink}
              className="text-indigo-400 hover:underline font-semibold flex items-center gap-1"
            >
              <span>{copied ? 'Kopyalandı!' : 'Sunum Linkini Kopyala'}</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
