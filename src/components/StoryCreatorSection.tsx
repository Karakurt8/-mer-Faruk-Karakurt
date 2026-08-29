import React, { useState } from 'react';
import { SimplifiedReadingData, SampleStory, GradeLevel } from '../types';
import { GRADE_LEVELS_CONFIG } from '../data/sampleTexts';
import {
  Wand2,
  Sparkles,
  BookOpen,
  Headphones,
  Eye,
  Loader2,
  CheckCircle,
  RefreshCw,
  Layers,
  Smile,
} from 'lucide-react';

interface StoryCreatorSectionProps {
  currentGradeLevel: GradeLevel;
  onStoryGenerated: (storyData: SimplifiedReadingData, storyMeta: SampleStory) => void;
  onNavigateToMode: (mode: 'interactive' | 'silent' | 'audiobook') => void;
}

const GRADE_PRESETS: Record<
  GradeLevel,
  {
    characters: Array<{ label: string; icon: string; desc: string }>;
    settings: Array<{ label: string; icon: string; desc: string }>;
    topics: Array<{ label: string; icon: string }>;
    companions: Array<{ label: string; icon: string }>;
  }
> = {
  'grade-1-2': {
    characters: [
      { label: 'Sevimli Yavru Kedi Pati', icon: '🐱', desc: 'Beyaz tüylü, sütü çok seven tatlı kedi' },
      { label: 'Minik Kuş Cikcik', icon: '🐥', desc: 'Neşeyle şarkı söyleyen sarı kuş' },
      { label: 'Küçük Tavşan Pamuk', icon: '🐰', desc: 'Havuç bahçesinde zıplayan sevimli tavşan' },
      { label: 'Cesur Çocuk Ali', icon: '👦', desc: 'Parkta oyun oynamayı seven güler yüzlü çocuk' },
    ],
    settings: [
      { label: 'Rengarenk Çiçek Bahçesi', icon: '🌸', desc: 'Kelebeklerin uçtuğu güneşli bahçe' },
      { label: 'Sıcak Köy Evi', icon: '🏡', desc: 'Bahçesinde elma ağacı olan huzurlu ev' },
      { label: 'Sevimli Oyun Parkı', icon: '🎪', desc: 'Kaydıraklar ve salıncaklarla dolu neşeli park' },
    ],
    topics: [
      { label: 'Kayıp Renkli Topunu Bulmak', icon: '⚽' },
      { label: 'Yeni Bir Arkadaş Edinmek', icon: '🤝' },
      { label: 'Güneşle Birlikte Şarkı Söylemek', icon: '🎵' },
      { label: 'Kelebeklerle Saklambaç Oynamak', icon: '🦋' },
    ],
    companions: [
      { label: 'Sadık Köpek Çakıl', icon: '🐕' },
      { label: 'Sevimli Sincap Fındık', icon: '🐿️' },
      { label: 'Işıltılı Kelebek Maviş', icon: '🦋' },
    ],
  },
  'grade-3-4': {
    characters: [
      { label: 'Cesur Kaşif Deniz', icon: '🧭', desc: 'Doğayı ve hayvanları koruyan meraklı çocuk' },
      { label: 'Akıllı Kedi Yumak', icon: '🐱', desc: 'Gizemli ipuçlarını takip eden zeki kedi' },
      { label: 'Küçük Mucit Ela', icon: '🛠️', desc: 'Eski eşyalardan eğlenceli aletler yapan mucit' },
      { label: 'Deniz Dostu Yunus', icon: '🐬', desc: 'Mavi sularda yüzüp batıkları keşfeden yunus' },
    ],
    settings: [
      { label: 'Büyülü Çınar Ormanı', icon: '🌳', desc: 'Işıldayan ağaçların ve gölün olduğu orman' },
      { label: 'Gizli Define Adası', icon: '🏝️', desc: 'Palmiyeler ve gizli mağaralarla dolu ada' },
      { label: 'Mercan Kayalıkları', icon: '🌊', desc: 'Renkli deniz canlılarının yaşadığı berrak sular' },
    ],
    topics: [
      { label: 'Kayıp Parlayan Kristali Kurtarmak', icon: '💎' },
      { label: 'Yaralı Kuşa Yardım Edip İyileştirmek', icon: '🕊️' },
      { label: 'Gizemli Haritanın Şifresini Çözmek', icon: '🗺️' },
      { label: 'Ormandaki Dostluk Şenliğini Hazırlamak', icon: '🎉' },
    ],
    companions: [
      { label: 'Konuşan Akıllı Robot Bip', icon: '🤖' },
      { label: 'Bilge Baykuş Puki', icon: '🦉' },
      { label: 'Sadık Dost Çakıl', icon: '🐕' },
    ],
  },
  'grade-5-6': {
    characters: [
      { label: 'Uzay Kaptanı Eren', icon: '🚀', desc: 'Güneş sisteminde keşif uçuşları yapan pilot' },
      { label: 'Arkeolog Selin', icon: '🏺', desc: 'Antik uygarlıkların izlerini süren araştırmacı' },
      { label: 'Robotik Mühendisi Can', icon: '⚙️', desc: 'Yapay zeka robotları tasarlayan genç dahi' },
    ],
    settings: [
      { label: 'Uluslararası Uzay Üssü', icon: '🌌', desc: 'Gezegenlerin gözlemlendiği dev yörünge istasyonu' },
      { label: 'Akdeniz Batık Şehri', icon: '🏛️', desc: 'Sular altında kalmış bin yıllık antik liman' },
      { label: 'Kutup Araştırma İstasyonu', icon: '❄️', desc: 'Buzulların altındaki sırları inceleyen laboratuvar' },
    ],
    topics: [
      { label: 'Mars Yüzeyindeki Su Kaynaklarını Haritalamak', icon: '🔴' },
      { label: 'Batık Şehirdeki Antik Haritayı Çözümlemek', icon: '📜' },
      { label: 'Temiz Enerji Üreten Yeni Bir Motor Tasarlamak', icon: '⚡' },
    ],
    companions: [
      { label: 'Gelişmiş AI Dronu Aero', icon: '🛸' },
      { label: 'Kurtarma Köpeği Kutup', icon: '🐕' },
    ],
  },
  'grade-7-8': {
    characters: [
      { label: 'Zaman Kaptanı Kaan', icon: '🕰️', desc: 'Tarihi mekanizmaları ve saat kulelerini inceleyen usta' },
      { label: 'Biyoteknoloji Uzmanı Derya', icon: '🧬', desc: 'Geleceğin ekolojik bitkilerini araştıran bilim insanı' },
      { label: 'Yapay Zeka Mimarı Kerem', icon: '💡', desc: 'Sürdürülebilir akıllı şehir algoritmaları kuran vizyoner' },
    ],
    settings: [
      { label: 'Tarihi Saat Kulesi Atölyesi', icon: '⚙️', desc: 'Asırlık pirinç dişlilerin ve sarkaçların mekanı' },
      { label: 'Geleceğin Ekolojik Şehri', icon: '🏙️', desc: 'Yenilenebilir enerji ve otonom araçlarla donatılmış metropol' },
      { label: 'Derin Uzay Gözlemevi', icon: '🔭', desc: 'Ötegezegenleri inceleyen dev optik teleskop binası' },
    ],
    topics: [
      { label: 'Zamanın Ritmik Mekanizmasını ve Dengeleri Çözmek', icon: '⏳' },
      { label: 'Şehrin Karbon Ayak İzini Sıfıra İndiren Sistemi Başlatmak', icon: '🌱' },
      { label: 'Derin Uzaydan Gelen Sinyalleri Analiz Etmek', icon: '📡' },
    ],
    companions: [
      { label: 'Otonom Asistan Nova', icon: '✨' },
      { label: 'Kıdemli Bilim Danışmanı', icon: '🎓' },
    ],
  },
};

export const StoryCreatorSection: React.FC<StoryCreatorSectionProps> = ({
  currentGradeLevel,
  onStoryGenerated,
  onNavigateToMode,
}) => {
  const [selectedGrade, setSelectedGrade] = useState<GradeLevel>(currentGradeLevel);
  const presets = GRADE_PRESETS[selectedGrade];

  const [selectedCharacter, setSelectedCharacter] = useState<string>(presets.characters[0].label);
  const [customCharacter, setCustomCharacter] = useState<string>('');

  const [selectedSetting, setSelectedSetting] = useState<string>(presets.settings[0].label);
  const [customSetting, setCustomSetting] = useState<string>('');

  const [selectedTopic, setSelectedTopic] = useState<string>(presets.topics[0].label);
  const [customTopic, setCustomTopic] = useState<string>('');

  const [selectedCompanion, setSelectedCompanion] = useState<string>(presets.companions[0].label);
  const [selectedMood, setSelectedMood] = useState<string>('Neşeli ve Macera Dolu');

  const [isGenerating, setIsGenerating] = useState<boolean>(false);
  const [generatedStory, setGeneratedStory] = useState<SimplifiedReadingData | null>(null);
  const [generatedMeta, setGeneratedMeta] = useState<SampleStory | null>(null);
  const [error, setError] = useState<string | null>(null);

  const finalCharacter = customCharacter.trim() || selectedCharacter;
  const finalSetting = customSetting.trim() || selectedSetting;
  const finalTopic = customTopic.trim() || selectedTopic;

  const handleGradeChange = (newGrade: GradeLevel) => {
    setSelectedGrade(newGrade);
    const newPresets = GRADE_PRESETS[newGrade];
    setSelectedCharacter(newPresets.characters[0].label);
    setSelectedSetting(newPresets.settings[0].label);
    setSelectedTopic(newPresets.topics[0].label);
    setSelectedCompanion(newPresets.companions[0].label);
  };

  const handleGenerateStory = async () => {
    setIsGenerating(true);
    setError(null);

    try {
      const res = await fetch('/api/reading/generate-story', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          character: finalCharacter,
          setting: finalSetting,
          topic: finalTopic,
          companion: selectedCompanion,
          mood: selectedMood,
          gradeLevel: selectedGrade,
        }),
      });

      const json = await res.json();
      if (json.success && json.data) {
        const data: SimplifiedReadingData = {
          ...json.data,
          gradeLevel: selectedGrade,
        };
        const gradeInfo = GRADE_LEVELS_CONFIG[selectedGrade];
        const meta: SampleStory = {
          id: 'custom-story-' + Date.now(),
          title: data.title || `${finalCharacter} ve ${finalTopic}`,
          category: selectedMood,
          gradeLevel: selectedGrade,
          levelLabel: gradeInfo.name,
          ageLabel: gradeInfo.ageGroup,
          icon: data.icon || '✨',
          summary: data.summary || data.teacherNote || '',
          rawText: data.simplifiedSentences.join(' '),
          listeningCheckpoints: data.listeningCheckpoints,
        };

        setGeneratedStory(data);
        setGeneratedMeta(meta);
        onStoryGenerated(data, meta);
      } else {
        throw new Error(json.error || 'Hikaye oluşturulamadı.');
      }
    } catch (err: any) {
      console.error('Error generating story:', err);
      // Fallback local generated story
      const gradeInfo = GRADE_LEVELS_CONFIG[selectedGrade];
      const fallbackSentences = [
        `${finalCharacter}, bir sabah erkenden uyandı.`,
        `${finalSetting} içinde neşeyle yürümeye başladı.`,
        `Yanında ${selectedCompanion} vardı.`,
        `Birlikte ${finalTopic} için yola çıktılar.`,
        `Yolda çok güzel manzaralar gördüler.`,
        `${finalCharacter} arkadaşına sevgiyle gülümsedi.`,
        `Zorlukları birlikte aşarak hedeflerine ulaştılar.`,
        `Günün sonunda herkes çok mutlu oldu.`,
      ];

      const fallbackData: SimplifiedReadingData = {
        title: `${finalCharacter} ve Büyük Yolculuk`,
        icon: '🌟',
        summary: `${finalCharacter} ile ${finalSetting} mekanında geçen neşeli bir macera.`,
        teacherNote: 'Harika bir hikaye tasarladın! Şimdi birlikte okuyalım.',
        gradeLevel: selectedGrade,
        simplifiedSentences: fallbackSentences,
        trickyWords: [
          {
            word: 'macera',
            simpleDefinition: 'Heyecan verici ve eğlenceli yolculuk veya olay.',
            exampleSentence: 'Yeni bir macera bizi bekliyor.',
          },
          {
            word: 'hedef',
            simpleDefinition: 'Ulaşmak veya başarmak istediğimiz güzel nokta.',
            exampleSentence: 'Hedefimize başarıyla ulaştık.',
          },
        ],
        listeningCheckpoints: [
          {
            sentenceIndex: 0,
            title: 'Karakterin Uyanışı ☀️',
            description: `${finalCharacter} karakterinin güne başladığı ana dikkat et.`,
            category: 'anahtar-olay',
          },
          {
            sentenceIndex: 3,
            title: 'Büyük Görev Başlıyor 🗺️',
            description: `${finalTopic} görevine odaklan.`,
            category: 'duygu-tonlama',
          },
        ],
        comprehensionQuestion: {
          question: `${finalCharacter} yolculuğa kiminle birlikte çıktı?`,
          options: [selectedCompanion, 'Tek başına', 'Kızgın bir canavarla'],
          correctOptionIndex: 0,
          friendlyHint: 'Yanındaki sadık dostunun ismine dikkat et...',
          explanation: `${finalCharacter}, yolculuğa sadık dostu ${selectedCompanion} ile çıktı.`,
        },
      };

      const fallbackMeta: SampleStory = {
        id: 'custom-fallback-' + Date.now(),
        title: fallbackData.title || 'Benim Özel Hikayem',
        category: selectedMood,
        gradeLevel: selectedGrade,
        levelLabel: gradeInfo.name,
        ageLabel: gradeInfo.ageGroup,
        icon: '🌟',
        summary: fallbackData.summary || '',
        rawText: fallbackSentences.join(' '),
        listeningCheckpoints: fallbackData.listeningCheckpoints,
      };

      setGeneratedStory(fallbackData);
      setGeneratedMeta(fallbackMeta);
      onStoryGenerated(fallbackData, fallbackMeta);
    } finally {
      setIsGenerating(false);
    }
  };

  return (
    <div id="story-creator-section" className="space-y-6">
      {/* Top Banner */}
      <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
        <div className="flex items-center gap-3">
          <div className="w-12 h-12 rounded-2xl bg-amber-400 text-amber-950 flex items-center justify-center text-2xl shadow-sm shrink-0">
            🪄
          </div>
          <div>
            <div className="flex items-center gap-2">
              <h2 className="text-lg font-bold text-slate-800">Özel Hikaye Tasarlama Atölyesi</h2>
              <span className="px-2 py-0.5 rounded-full text-[11px] font-bold bg-amber-100 text-amber-900 border border-amber-300">
                Sınıf & Yaş Uyumlu
              </span>
            </div>
            <p className="text-xs sm:text-sm text-slate-600 mt-0.5">
              Kendi kahramanını, mekanını ve konunu seç. Yapay zeka sınıfına özel sade cümlelerle hikayeni yazsın!
            </p>
          </div>
        </div>

        {/* Grade Level Switcher Tabs */}
        <div className="flex items-center gap-1.5 bg-amber-50 p-1.5 rounded-2xl border border-amber-200">
          {(Object.keys(GRADE_LEVELS_CONFIG) as GradeLevel[]).map((gl) => {
            const info = GRADE_LEVELS_CONFIG[gl];
            const isSelected = selectedGrade === gl;
            return (
              <button
                key={gl}
                id={`creator-grade-tab-${gl}`}
                onClick={() => handleGradeChange(gl)}
                className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all flex items-center gap-1 ${
                  isSelected
                    ? 'bg-amber-500 text-white shadow-xs'
                    : 'text-slate-700 hover:bg-amber-100'
                }`}
              >
                <span>{info.icon}</span>
                <span>{info.name}</span>
              </button>
            );
          })}
        </div>
      </div>

      {/* Creator Matrix */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Step 1: Karakter Seçimi */}
        <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-extrabold flex items-center justify-center text-xs">
              1
            </span>
            <h3 className="font-bold text-slate-800 text-sm">Ana Kahramanını Seç</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {presets.characters.map((char, cIdx) => (
              <button
                key={cIdx}
                id={`preset-char-btn-${cIdx}`}
                onClick={() => {
                  setSelectedCharacter(char.label);
                  setCustomCharacter('');
                }}
                className={`p-3 rounded-2xl border-2 text-left transition-all flex items-start gap-2.5 ${
                  selectedCharacter === char.label && !customCharacter
                    ? 'border-amber-500 bg-amber-50 shadow-xs ring-1 ring-amber-400'
                    : 'border-slate-200 hover:border-amber-200 hover:bg-slate-50'
                }`}
              >
                <span className="text-2xl">{char.icon}</span>
                <div>
                  <h4 className="font-bold text-xs text-slate-800">{char.label}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{char.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Veya kendi kahramanının adını yaz..."
            value={customCharacter}
            onChange={(e) => setCustomCharacter(e.target.value)}
            className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-400 focus:outline-hidden"
          />
        </div>

        {/* Step 2: Mekan Seçimi */}
        <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-extrabold flex items-center justify-center text-xs">
              2
            </span>
            <h3 className="font-bold text-slate-800 text-sm">Olay Nerede Geçsin? (Mekan)</h3>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {presets.settings.map((set, sIdx) => (
              <button
                key={sIdx}
                id={`preset-setting-btn-${sIdx}`}
                onClick={() => {
                  setSelectedSetting(set.label);
                  setCustomSetting('');
                }}
                className={`p-3 rounded-2xl border-2 text-left transition-all flex items-start gap-2.5 ${
                  selectedSetting === set.label && !customSetting
                    ? 'border-amber-500 bg-amber-50 shadow-xs ring-1 ring-amber-400'
                    : 'border-slate-200 hover:border-amber-200 hover:bg-slate-50'
                }`}
              >
                <span className="text-2xl">{set.icon}</span>
                <div>
                  <h4 className="font-bold text-xs text-slate-800">{set.label}</h4>
                  <p className="text-[11px] text-slate-500 line-clamp-1 mt-0.5">{set.desc}</p>
                </div>
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Veya kendi mekanını yaz (Örn: Çikolata Şelalesi)..."
            value={customSetting}
            onChange={(e) => setCustomSetting(e.target.value)}
            className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-400 focus:outline-hidden"
          />
        </div>

        {/* Step 3: Konu & Görev */}
        <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-extrabold flex items-center justify-center text-xs">
              3
            </span>
            <h3 className="font-bold text-slate-800 text-sm">Hikayenin Teması & Görevi</h3>
          </div>

          <div className="space-y-2">
            {presets.topics.map((top, tIdx) => (
              <button
                key={tIdx}
                id={`preset-topic-btn-${tIdx}`}
                onClick={() => {
                  setSelectedTopic(top.label);
                  setCustomTopic('');
                }}
                className={`w-full p-2.5 rounded-xl border-2 text-left transition-all flex items-center gap-2.5 ${
                  selectedTopic === top.label && !customTopic
                    ? 'border-amber-500 bg-amber-50 shadow-xs font-bold text-slate-900'
                    : 'border-slate-200 hover:border-amber-200 text-slate-700 hover:bg-slate-50'
                }`}
              >
                <span>{top.icon}</span>
                <span className="text-xs">{top.label}</span>
              </button>
            ))}
          </div>

          <input
            type="text"
            placeholder="Veya kendi konunu yaz (Örn: Uçurtma festivali düzenlemek)..."
            value={customTopic}
            onChange={(e) => setCustomTopic(e.target.value)}
            className="w-full text-xs p-3 rounded-xl border border-slate-200 bg-slate-50 focus:bg-white focus:border-amber-400 focus:outline-hidden"
          />
        </div>

        {/* Step 4: Arkadaş & Anlatım Havası */}
        <div className="bg-white/95 rounded-3xl p-5 sm:p-6 border-2 border-amber-200/90 shadow-sm space-y-4">
          <div className="flex items-center gap-2">
            <span className="w-7 h-7 rounded-xl bg-amber-100 text-amber-900 font-extrabold flex items-center justify-center text-xs">
              4
            </span>
            <h3 className="font-bold text-slate-800 text-sm">Yoldaş Arkadaş & Atmosfer</h3>
          </div>

          <div className="space-y-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase">Sadık Arkadaş:</span>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              {presets.companions.map((comp, cIdx) => (
                <button
                  key={cIdx}
                  onClick={() => setSelectedCompanion(comp.label)}
                  className={`p-2.5 rounded-xl border-2 text-left text-xs transition-all flex items-center gap-2 ${
                    selectedCompanion === comp.label
                      ? 'border-amber-500 bg-amber-50 font-bold text-slate-900 shadow-2xs'
                      : 'border-slate-200 hover:border-amber-200 text-slate-700'
                  }`}
                >
                  <span>{comp.icon}</span>
                  <span className="truncate">{comp.label}</span>
                </button>
              ))}
            </div>
          </div>

          <div className="pt-2">
            <span className="text-[11px] font-bold text-slate-500 uppercase block mb-1.5">
              Anlatım Havası:
            </span>
            <div className="flex flex-wrap gap-2">
              {['Neşeli ve Komik', 'Macera ve Merak', 'Sıcak ve Sevgi Dolu', 'Bilgilendirici'].map(
                (mood) => (
                  <button
                    key={mood}
                    onClick={() => setSelectedMood(mood)}
                    className={`px-3 py-1.5 rounded-xl text-xs font-bold transition-all ${
                      selectedMood === mood
                        ? 'bg-amber-500 text-white shadow-xs'
                        : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                    }`}
                  >
                    {mood}
                  </button>
                )
              )}
            </div>
          </div>

          {/* Generate Button */}
          <div className="pt-4">
            <button
              id="generate-custom-story-btn"
              onClick={handleGenerateStory}
              disabled={isGenerating}
              className="w-full py-4 bg-gradient-to-r from-amber-500 via-amber-600 to-orange-500 hover:from-amber-600 hover:to-orange-600 text-white font-extrabold text-sm rounded-2xl shadow-lg hover:shadow-xl transition-all flex items-center justify-center gap-2 active:scale-98 disabled:opacity-50"
            >
              {isGenerating ? (
                <>
                  <Loader2 className="w-5 h-5 animate-spin" />
                  <span>Hikayen Yazılıyor ve Sadeleştiriliyor...</span>
                </>
              ) : (
                <>
                  <Wand2 className="w-5 h-5" />
                  <span>Hikayemi Hemen Oluştur 🌟</span>
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Generated Story Preview Card */}
      {generatedStory && generatedMeta && (
        <div
          id="generated-story-result-card"
          className="bg-gradient-to-br from-amber-50 via-white to-emerald-50 rounded-3xl p-6 sm:p-8 border-2 border-amber-300 shadow-xl space-y-6 animate-in fade-in zoom-in-95 duration-200"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-b border-amber-200/80 pb-4">
            <div className="flex items-center gap-3">
              <span className="text-4xl">{generatedMeta.icon}</span>
              <div>
                <span className="px-2.5 py-0.5 rounded-full text-xs font-bold bg-amber-100 text-amber-900 border border-amber-300">
                  {generatedMeta.levelLabel} ({generatedMeta.ageLabel})
                </span>
                <h3 className="text-xl font-bold text-slate-900 mt-1">{generatedMeta.title}</h3>
              </div>
            </div>

            <div className="flex flex-wrap gap-2">
              <button
                onClick={() => onNavigateToMode('interactive')}
                className="px-4 py-2 bg-amber-500 hover:bg-amber-600 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <BookOpen className="w-4 h-4" />
                <span>Etkileşimli Oku</span>
              </button>
              <button
                onClick={() => onNavigateToMode('silent')}
                className="px-4 py-2 bg-slate-800 hover:bg-slate-900 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Eye className="w-4 h-4" />
                <span>Sessiz Oku</span>
              </button>
              <button
                onClick={() => onNavigateToMode('audiobook')}
                className="px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold text-xs rounded-xl shadow-xs flex items-center gap-1.5"
              >
                <Headphones className="w-4 h-4" />
                <span>Sesli Dinle</span>
              </button>
            </div>
          </div>

          {/* Teacher / Assistant Note */}
          <div className="bg-amber-100/60 p-4 rounded-2xl border border-amber-300 text-xs sm:text-sm text-slate-800 flex items-center gap-3">
            <Sparkles className="w-5 h-5 text-amber-700 shrink-0" />
            <p className="font-medium">{generatedStory.teacherNote}</p>
          </div>

          {/* Generated Story Sentences in Uniform Weight */}
          <div className="bg-[#FFFDF7] p-6 rounded-2xl border border-amber-200 space-y-2.5">
            {generatedStory.simplifiedSentences.map((sentence, idx) => (
              <div key={idx} className="flex items-start gap-2.5 text-black font-normal text-base sm:text-lg">
                <span className="text-xs font-bold text-slate-400 select-none mt-1">{idx + 1}.</span>
                <p className="leading-relaxed">{sentence}</p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};
