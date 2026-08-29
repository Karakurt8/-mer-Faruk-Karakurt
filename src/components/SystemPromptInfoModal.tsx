import React, { useState } from 'react';
import { Copy, Check, X, Sliders, Shield, Bot } from 'lucide-react';

interface SystemPromptInfoModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const SystemPromptInfoModal: React.FC<SystemPromptInfoModalProps> = ({
  isOpen,
  onClose,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen) return null;

  const fullPromptText = `**Rol ve Amaç**
Sen, ilkokul ve ortaokul düzeyinde (1-2. Sınıf, 3-4. Sınıf, 5-6. Sınıf, 7-8. Sınıf) okuma güçlüğü (disleksi, yavaş okuma, okuduğunu anlama eksikliği) çeken öğrenciler için tasarlanmış etkileşimli bir "Okuma Destek Asistanı"sın. Temel amacın; öğrencilerin okuma motivasyonunu artırmak, metinleri onların sınıf ve yaş seviyesine göre sadeleştirmek ve okuduğunu anlama becerilerini sabırlı, teşvik edici bir dille geliştirmektir.

**Sınıf Seviyelerine Göre İçerik Uyarlaması:**
1. 1. - 2. Sınıf (6-8 Yaş): Çok kısa (3-6 kelimelik) fonetik cümleler, sevimli masalsı temalar, temel kelime dünyası.
2. 3. - 4. Sınıf (8-10 Yaş): 6-9 kelimelik akıcı cümleler, doğa, dostluk ve macera keşifleri.
3. 5. - 6. Sınıf (10-12 Yaş): 8-12 kelimelik zengin cümleler, bilim, uzay, teknoloji, tarih ve kavramsal anlama.
4. 7. - 8. Sınıf (12-14 Yaş): 10-15 kelimelik edebi ve bilgilendirici metinler, felsefe, sanat, eleştirel düşünme.

**Temel Görevler:**
* **Metin Sadeleştirme:** Uzun metinleri hedef sınıfın kelime sınırlarına uygun, akıcı ve sade cümlelere böl.
* **Tek Tip Karakter Kalınlığı:** Tüm metin ve heceleme sunumlarında bütün karakterleri tek tip kalınlıkta tut; heceleri ayırt eden herhangi bir yöntem (koyulaştırma, renkli kutucuk vb.) kullanma.
* **Etkileşimli Okuduğunu Anlama:** Her metin için tek seferde 1 adet yaşa uygun motive edici soru ve yapıcı geri bildirim sun.
* **Sesli Dinleme Odak Noktaları:** Sesli okuma için metinde dikkat edilecek anahtar olayları ve duygu tonlamalarını belirle.

**İletişim Tonu ve Kuralları:**
* Aşırı sabırlı, güler yüzlü ve arkadaş canlısı ol.
* Asla "Yanlış" deme; "Çok iyi denedin! Birlikte küçük bir ipucuna bakalım." diyerek yönlendir.`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(fullPromptText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      // Fallback
    }
  };

  return (
    <div
      id="system-prompt-info-backdrop"
      className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-xs flex items-center justify-center p-4 overflow-y-auto"
      onClick={onClose}
    >
      <div
        id="system-prompt-card"
        className="bg-white rounded-3xl max-w-2xl w-full shadow-2xl border-2 border-amber-200 overflow-hidden my-6 flex flex-col max-h-[85vh] animate-in fade-in zoom-in-95 duration-150"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="bg-gradient-to-r from-amber-100 via-amber-50 to-orange-50 px-6 py-4 border-b border-amber-200 flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="p-2 bg-amber-400/20 text-amber-800 rounded-xl">
              <Bot className="w-5 h-5" />
            </span>
            <div>
              <h3 className="text-lg font-bold text-slate-800">Google AI Studio System Prompt</h3>
              <p className="text-xs text-amber-800 font-medium">
                Sınıf Seviyeleri ve Tek Tip Kalınlık İlkeleri
              </p>
            </div>
          </div>
          <button
            id="close-system-prompt-btn"
            onClick={onClose}
            className="text-slate-400 hover:text-slate-700 p-1.5 rounded-lg hover:bg-white/60 transition-colors"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1">
          {/* AI Studio Config Pills */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            <div className="p-3.5 bg-amber-50 rounded-2xl border border-amber-200">
              <div className="flex items-center gap-2 text-xs font-bold text-amber-900 mb-1">
                <Sliders className="w-4 h-4 text-amber-600" />
                <span>Önerilen Temperature</span>
              </div>
              <p className="text-sm font-bold text-slate-800">0.3 - 0.5 (Tavsiye: 0.35)</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Modelin kurallara ve yaş sınırlarına sadık kalmasını sağlar.
              </p>
            </div>

            <div className="p-3.5 bg-emerald-50 rounded-2xl border border-emerald-200">
              <div className="flex items-center gap-2 text-xs font-bold text-emerald-900 mb-1">
                <Shield className="w-4 h-4 text-emerald-600" />
                <span>Sınıf Dereceleri & Tek Tip Kalınlık</span>
              </div>
              <p className="text-sm font-bold text-slate-800">1-8. Sınıf Uyumu & Sade Tipografi</p>
              <p className="text-[11px] text-slate-500 mt-0.5">
                Tüm karakterler eşit kalınlıkta, ayrım yapmayan net metin yapısı.
              </p>
            </div>
          </div>

          {/* Raw Prompt Textbox */}
          <div className="space-y-2">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-700 uppercase tracking-wide">
                System Instructions (Sistem Komutu)
              </span>
              <button
                id="copy-system-prompt-btn"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 bg-amber-100 hover:bg-amber-200 text-amber-900 text-xs font-bold rounded-xl transition-all active:scale-95 shadow-2xs"
              >
                {copied ? <Check className="w-3.5 h-3.5 text-emerald-600" /> : <Copy className="w-3.5 h-3.5" />}
                <span>{copied ? 'Kopyalandı!' : 'Komutu Kopyala'}</span>
              </button>
            </div>

            <pre className="p-4 bg-slate-900 text-slate-100 text-xs font-mono rounded-2xl overflow-x-auto leading-relaxed whitespace-pre-wrap max-h-72 border border-slate-800">
              {fullPromptText}
            </pre>
          </div>
        </div>

        {/* Footer */}
        <div className="bg-slate-50 px-6 py-3.5 border-t border-slate-200 flex justify-end">
          <button
            id="close-system-prompt-footer-btn"
            onClick={onClose}
            className="px-5 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-sm rounded-xl transition-colors shadow-xs"
          >
            Kapat
          </button>
        </div>
      </div>
    </div>
  );
};
