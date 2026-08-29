import { GradeLevel } from '../types';

export type GameId =
  | 'bdpq-detective'
  | 'syllable-wheel'
  | 'memory-cards'
  | 'antonym-synonym'
  | 'tachistoscope-flash'
  | 'cloze-sentence'
  | 'idiom-detective'
  | 'sentence-order'
  | 'root-suffix-builder'
  | 'main-idea-hunter'
  | 'spelling-duel'
  | 'literary-arts';

export interface GameDefinition {
  id: GameId;
  title: string;
  subtitle: string;
  gradeLevels: GradeLevel[];
  category: 'Görsel Ayrıştırma' | 'Heceleme & Telaffuz' | 'Hafıza & Dikkat' | 'Kelime Dağarcığı' | 'Hızlı Okuma' | 'Anlama & Mantık' | 'Dil Bilgisi';
  icon: string;
  badge: string;
  colorTheme: string;
  description: string;
  pedagogicalFocus: string;
}

export const ALL_GAMES_METADATA: GameDefinition[] = [
  // 1-2. Sınıf
  {
    id: 'bdpq-detective',
    title: 'b - d - p - q Harf Dedektifi',
    subtitle: 'Ayna harfleri ayırt etme ve görsel yön farkındalığı',
    gradeLevels: ['grade-1-2'],
    category: 'Görsel Ayrıştırma',
    icon: '🔍',
    badge: '1-2. Sınıf',
    colorTheme: 'from-amber-500 to-orange-500',
    description: 'Dislekside en çok karışan ayna harfleri (b, d, p, q) eğlenceli sepetlere doğru ayır!',
    pedagogicalFocus: 'Uzamsal yön algısı, ayna harf karışıklığını önleme ve harf-ses eşleştirmesi.',
  },
  {
    id: 'syllable-wheel',
    title: 'Renkli Hece Birleştirme',
    subtitle: 'Heceleri birleştirerek anlamlı kelimeler kur',
    gradeLevels: ['grade-1-2'],
    category: 'Heceleme & Telaffuz',
    icon: '🧩',
    badge: '1-2. Sınıf',
    colorTheme: 'from-emerald-500 to-teal-600',
    description: 'Karışık renkli hece kartlarını sıraya diz, kelimeyi tamamla ve sesli dinle!',
    pedagogicalFocus: 'Fonolojik farkındalık, hece analizi ve kelime sentezi.',
  },
  {
    id: 'memory-cards',
    title: 'Resimli Kelime Hafızası',
    subtitle: 'Kelimeler ile resimleri eşleştir',
    gradeLevels: ['grade-1-2'],
    category: 'Hafıza & Dikkat',
    icon: '🃏',
    badge: '1-2. Sınıf',
    colorTheme: 'from-purple-500 to-pink-500',
    description: 'Kartları çevir, resmi ile kelimesini bulup eşleştirerek görsel hafızanı güçlendir!',
    pedagogicalFocus: 'Görsel bellek, kelime dağarcığı ve nesne-yazı ilişkilendirme.',
  },

  // 3-4. Sınıf
  {
    id: 'antonym-synonym',
    title: 'Zıt ve Eş Anlamlı Kelimeler',
    subtitle: 'Kelimelerin karşıt veya anlamdaşlarını yakala',
    gradeLevels: ['grade-3-4'],
    category: 'Kelime Dağarcığı',
    icon: '⚡',
    badge: '3-4. Sınıf',
    colorTheme: 'from-blue-500 to-cyan-500',
    description: 'Zıt anlamlı veya eş anlamlı kelime çiftlerini süre dolmadan eşleştir, puanları topla!',
    pedagogicalFocus: 'Kelime hazinesi zenginleştirme, anlam ilişkileri kurma ve akıcı okuma.',
  },
  {
    id: 'tachistoscope-flash',
    title: 'Takistoskop Hızlı Kelime Flaşı',
    subtitle: 'Göz sabitleme ve anlık kelime tanıma',
    gradeLevels: ['grade-3-4'],
    category: 'Hızlı Okuma',
    icon: '👁️',
    badge: '3-4. Sınıf',
    colorTheme: 'from-rose-500 to-red-600',
    description: 'Ekranda milisaniyeler içinde yanıp sönen kelimeleri yakala, görme alanını genişlet!',
    pedagogicalFocus: 'Görsel algı hızı, takistoskopik kelime sabitleme ve regresyonu (geri dönüşleri) azaltma.',
  },
  {
    id: 'cloze-sentence',
    title: 'Cümle Tamamlama Dedektifi',
    subtitle: 'Bağlama en uygun kelimeyi seç',
    gradeLevels: ['grade-3-4'],
    category: 'Anlama & Mantık',
    icon: '🎯',
    badge: '3-4. Sınıf',
    colorTheme: 'from-indigo-500 to-violet-600',
    description: 'Hikaye cümlelerindeki boşlukları anlam bütünlüğünü bozmadan doğru kelimelerle tamamla!',
    pedagogicalFocus: 'Bağlamsal ipuçlarını kullanma, okuduğunu anlama ve mantıksal çıkarım.',
  },

  // 5-6. Sınıf
  {
    id: 'idiom-detective',
    title: 'Deyim ve Atasözü Çözücü',
    subtitle: 'Mecaz anlamları gerçek anlamlarla eşleştir',
    gradeLevels: ['grade-5-6'],
    category: 'Kelime Dağarcığı',
    icon: '💡',
    badge: '5-6. Sınıf',
    colorTheme: 'from-amber-600 to-yellow-600',
    description: 'Kültürümüzün zengin deyimlerini ve atasözlerini derin anlamlarıyla keşfet!',
    pedagogicalFocus: 'Mecazi düşünme, soyut anlama yeteneği ve kültürel dil zenginliği.',
  },
  {
    id: 'sentence-order',
    title: 'Karışık Hikaye Sıralama',
    subtitle: 'Olay akışını mantıksal sıraya diz',
    gradeLevels: ['grade-5-6'],
    category: 'Anlama & Mantık',
    icon: '📜',
    badge: '5-6. Sınıf',
    colorTheme: 'from-teal-600 to-emerald-700',
    description: 'Karışık verilen 4 cümleyi; Giriş, Gelişme ve Sonuç mantığına göre doğru sıraya yerleştir!',
    pedagogicalFocus: 'Metin kohezyonu, kronolojik sıralama ve anlatım örüntüsü kurma.',
  },
  {
    id: 'root-suffix-builder',
    title: 'Kök ve Ek Yapbozu',
    subtitle: 'Kelimeleri köklerine ve eklerine ayır',
    gradeLevels: ['grade-5-6'],
    category: 'Dil Bilgisi',
    icon: '🔬',
    badge: '5-6. Sınıf',
    colorTheme: 'from-sky-600 to-indigo-700',
    description: 'İsim ve fiil köklerine yapım ekleri ekleyerek yeni kelimelerin türeme mantığını keşfet!',
    pedagogicalFocus: 'Morfolojik farkındalık, ek-kök ayrımı ve kelime yapısı kavrayışı.',
  },

  // 7-8. Sınıf
  {
    id: 'main-idea-hunter',
    title: 'Paragraf & Ana Fikir Avcısı',
    subtitle: 'Hızlı oku, asıl iletilmek istenen mesajı yakala',
    gradeLevels: ['grade-7-8'],
    category: 'Anlama & Mantık',
    icon: '🏹',
    badge: '7-8. Sınıf (LGS)',
    colorTheme: 'from-fuchsia-600 to-purple-800',
    description: 'Kısa paragrafları odaklanarak oku, ana fikir ve çıkarım sorularını seri biçimde çöz!',
    pedagogicalFocus: 'Üst düzey okuduğunu anlama, eleştirel düşünme ve LGS paragraf becerileri.',
  },
  {
    id: 'spelling-duel',
    title: 'Yazım Kuralları & Noktalama',
    subtitle: 'Hatalı yazımları ve noktalama eksiklerini bul',
    gradeLevels: ['grade-7-8'],
    category: 'Dil Bilgisi',
    icon: '✍️',
    badge: '7-8. Sınıf (LGS)',
    colorTheme: 'from-rose-600 to-pink-700',
    description: 'de/da, ki, mi/mı yazımları ve büyük harf kurallarında yapılan gizli hataları yakala!',
    pedagogicalFocus: 'Yazım kuralları hassasiyeti, dikkat yoğunlaşması ve doğru yazım alışkanlığı.',
  },
  {
    id: 'literary-arts',
    title: 'Söz Sanatları Arenası',
    subtitle: 'Benzetme, kişileştirme, abartma ve tezat sanatı',
    gradeLevels: ['grade-7-8'],
    category: 'Kelime Dağarcığı',
    icon: '🎭',
    badge: '7-8. Sınıf (LGS)',
    colorTheme: 'from-violet-600 to-indigo-800',
    description: 'Şiir ve edebi cümlelerdeki söz sanatlarını hızlıca teşhis et ve puanları topla!',
    pedagogicalFocus: 'Edebi estetik kavrayış, metafor analizi ve Türkçe dersi başarı artırımı.',
  },
];

// --- 1-2. Sınıf b-d-p-q Soruları ---
export interface BDPQQuestion {
  targetLetter: 'b' | 'd' | 'p' | 'q';
  wordExample: string;
  displayWord: string;
  hint: string;
}

export const BDPQ_DATA: BDPQQuestion[] = [
  { targetLetter: 'b', wordExample: 'balık', displayWord: '_alık', hint: 'Karnı SAĞDA ve AŞAĞIDA (b)' },
  { targetLetter: 'd', wordExample: 'dede', displayWord: '_ede', hint: 'Karnı SOLDA ve AŞAĞIDA (d)' },
  { targetLetter: 'p', wordExample: 'papatya', displayWord: '_apatya', hint: 'Karnı SAĞDA ve YUKARIDA (p)' },
  { targetLetter: 'q', wordExample: 'raket', displayWord: 'ra_et (q/k sesi)', hint: 'Karnı SOLDA ve YUKARIDA (q)' },
  { targetLetter: 'b', wordExample: 'bebek', displayWord: '_ebek', hint: 'Karnı SAĞDA ve AŞAĞIDA (b)' },
  { targetLetter: 'd', wordExample: 'dünya', displayWord: '_ünya', hint: 'Karnı SOLDA ve AŞAĞIDA (d)' },
  { targetLetter: 'p', wordExample: 'portakal', displayWord: '_ortakal', hint: 'Karnı SAĞDA ve YUKARIDA (p)' },
  { targetLetter: 'b', wordExample: 'bulut', displayWord: '_ulut', hint: 'Karnı SAĞDA ve AŞAĞIDA (b)' },
  { targetLetter: 'd', wordExample: 'deniz', displayWord: '_eniz', hint: 'Karnı SOLDA ve AŞAĞIDA (d)' },
  { targetLetter: 'p', wordExample: 'pasta', displayWord: '_asta', hint: 'Karnı SAĞDA ve YUKARIDA (p)' },
];

// --- 1-2. Sınıf Hece Çarkı Verileri ---
export interface SyllableWord {
  word: string;
  syllables: string[];
  emoji: string;
  meaning: string;
}

export const SYLLABLE_WORDS: SyllableWord[] = [
  { word: 'ELMA', syllables: ['EL', 'MA'], emoji: '🍎', meaning: 'Kırmızı lezzetli bir meyve' },
  { word: 'KİTAP', syllables: ['Kİ', 'TAP'], emoji: '📚', meaning: 'Okumak için sayfaları olan araç' },
  { word: 'ÇİÇEK', syllables: ['Çİ', 'ÇEK'], emoji: '🌸', meaning: 'Bahçede açan mis kokulu bitki' },
  { word: 'GÜNEŞ', syllables: ['GÜ', 'NEŞ'], emoji: '☀️', meaning: 'Gökyüzünü ısıtan parlak yıldız' },
  { word: 'ORMAN', syllables: ['OR', 'MAN'], emoji: '🌲', meaning: 'Ağaçlarla dolu yeşil alan' },
  { word: 'KELEBEK', syllables: ['KE', 'LE', 'BEK'], emoji: '🦋', meaning: 'Renkli kanatlı sevimli böcek' },
  { word: 'PAPATYA', syllables: ['PA', 'PAT', 'YA'], emoji: '🌼', meaning: 'Beyaz yapraklı bahar çiçeği' },
  { word: 'TAVŞAN', syllables: ['TAV', 'ŞAN'], emoji: '🐰', meaning: 'Uzun kulaklı zıp zıp hayvan' },
  { word: 'ARABA', syllables: ['A', 'RA', 'BA'], emoji: '🚗', meaning: 'Tekerlekli taşıt' },
  { word: 'BALIK', syllables: ['BA', 'LIK'], emoji: '🐟', meaning: 'Suda yüzen pullu canlı' },
];

// --- 1-2. Sınıf Hafıza Kartları ---
export interface MemoryCardPair {
  id: string;
  word: string;
  emoji: string;
}

export const MEMORY_CARD_PAIRS: MemoryCardPair[] = [
  { id: 'cat', word: 'KEDİ', emoji: '🐱' },
  { id: 'dog', word: 'KÖPEK', emoji: '🐶' },
  { id: 'bird', word: 'KUŞ', emoji: '🐦' },
  { id: 'sun', word: 'GÜNEŞ', emoji: '☀️' },
  { id: 'tree', word: 'AĞAÇ', emoji: '🌳' },
  { id: 'star', word: 'YILDIZ', emoji: '⭐' },
];

// --- 3-4. Sınıf Zıt ve Eş Anlamlılar ---
export interface WordPairItem {
  id: string;
  wordA: string;
  wordB: string;
  relationType: 'Zıt Anlam' | 'Eş Anlam';
}

export const ANTONYM_SYNONYM_DATA: WordPairItem[] = [
  { id: '1', wordA: 'Hızlı', wordB: 'Yavaş', relationType: 'Zıt Anlam' },
  { id: '2', wordA: 'Büyük', wordB: 'Küçük', relationType: 'Zıt Anlam' },
  { id: '3', wordA: 'Cesur', wordB: 'Korkusuz', relationType: 'Eş Anlam' },
  { id: '4', wordA: 'Al', wordB: 'Kırmızı', relationType: 'Eş Anlam' },
  { id: '5', wordA: 'Yaşlı', wordB: 'Genç', relationType: 'Zıt Anlam' },
  { id: '6', wordA: 'Cömert', wordB: 'Cimri', relationType: 'Zıt Anlam' },
  { id: '7', wordA: 'Tutsak', wordB: 'Esir', relationType: 'Eş Anlam' },
  { id: '8', wordA: 'Yüksek', wordB: 'Alçak', relationType: 'Zıt Anlam' },
  { id: '9', wordA: 'Yıl', wordB: 'Sene', relationType: 'Eş Anlam' },
  { id: '10', wordA: 'Ak', wordB: 'Beyaz', relationType: 'Eş Anlam' },
];

// --- 3-4. Sınıf Takistoskop Kelimeleri ---
export interface FlashWordQuiz {
  word: string;
  options: string[];
  category: string;
}

export const FLASH_WORD_DATA: FlashWordQuiz[] = [
  { word: 'GÖKKUŞAĞI', options: ['GÖKKUŞAĞI', 'GÖKYÜZÜ', 'GÖKDELEN', 'GÖZLEMCİ'], category: 'Doğa' },
  { word: 'ARKADAŞLIK', options: ['ARKADAŞLIK', 'AKRABALIK', 'AYRILIKLAR', 'ARACILIK'], category: 'Değerler' },
  { word: 'KÜTÜPHANE', options: ['KÜTÜPHANE', 'KULÜBELER', 'KUTLAMALAR', 'KÜLTÜRLER'], category: 'Okul' },
  { word: 'CESARET', options: ['CESARET', 'CÖMERTLİK', 'CİDDİYET', 'CEMİYET'], category: 'Duygu' },
  { word: 'YILDIZLAR', options: ['YILDIZLAR', 'YALNIZLIK', 'YELKENLİ', 'YAYLALAR'], category: 'Uzay' },
  { word: 'MERHAMET', options: ['MERHAMET', 'MAHARET', 'MEMNUNİYET', 'MİMARLIK'], category: 'Duygu' },
  { word: 'ÖĞRETMEN', options: ['ÖĞRETMEN', 'ÖĞRENCİ', 'ÖĞRETİCİ', 'ÖĞÜTLEYEN'], category: 'Meslek' },
  { word: 'KAPLUMBAĞA', options: ['KAPLUMBAĞA', 'KAPLANLAR', 'KALDIRIMLAR', 'KARTALLAR'], category: 'Hayvan' },
];

// --- 3-4. Sınıf Cümle Tamamlama ---
export interface ClozeQuestion {
  sentence: string;
  options: string[];
  correctAnswer: string;
  hint: string;
}

export const CLOZE_QUESTIONS: ClozeQuestion[] = [
  {
    sentence: 'Dışarıda şiddetli yağmur yağdığı için yanıma _____ aldım.',
    options: ['şemsiyemi', 'güneş gözlüğümü', 'vantilatörü', 'mayomu'],
    correctAnswer: 'şemsiyemi',
    hint: 'Yağmurdan korunmak için kullanılan araç.',
  },
  {
    sentence: 'Ali ödevini vaktinde bitirince öğretmeni ona teşekkür edip çok _____ oldu.',
    options: ['mutlu', 'öfkeli', 'şaşkın', 'üzgün'],
    correctAnswer: 'mutlu',
    hint: 'Başarı ve sorumluluk karşısında hissedilen olumlu duygu.',
  },
  {
    sentence: 'Kütüphanede herkes sessizce _____ okuyordu.',
    options: ['kitap', 'şarkı', 'davul', 'ıslık'],
    correctAnswer: 'kitap',
    hint: 'Kütüphanede yapılan temel sessiz aktivite.',
  },
  {
    sentence: 'Sabah güneşi doğunca etraf birdenbire _____ oldu.',
    options: ['aydınlık', 'zifiri karanlık', 'soğuk', 'fırtınalı'],
    correctAnswer: 'aydınlık',
    hint: 'Güneş ışığının getirdiği durum.',
  },
];

// --- 5-6. Sınıf Deyim & Atasözü ---
export interface IdiomItem {
  phrase: string;
  type: 'Deyim' | 'Atasözü';
  meaning: string;
  options: string[];
}

export const IDIOM_DATA: IdiomItem[] = [
  {
    phrase: 'Etekleri zil çalmak',
    type: 'Deyim',
    meaning: 'Çok sevinmek ve neşelenmek',
    options: ['Çok sevinmek ve neşelenmek', 'Çok korkup kaçmak', 'Kıyafetini değiştirmek', 'Müzik aleti çalmak'],
  },
  {
    phrase: 'Göz boyamak',
    type: 'Deyim',
    meaning: 'Bir şeyi olduğundan iyi gösterip kandırmak',
    options: ['Bir şeyi olduğundan iyi gösterip kandırmak', 'Ressamlık yapmak', 'Göz doktoruna gitmek', 'Güzel resim çizmek'],
  },
  {
    phrase: 'Damlaya damlaya göl olur',
    type: 'Atasözü',
    meaning: 'Küçük tasarruflar zamanla büyük birikimlere dönüşür',
    options: [
      'Küçük tasarruflar zamanla büyük birikimlere dönüşür',
      'Yağmur yağınca göller taşar',
      'Su tasarrufu yapılmalıdır',
      'Gölde yüzmek çok güzeldir',
    ],
  },
  {
    phrase: 'Ağaç yaşken eğilir',
    type: 'Atasözü',
    meaning: 'İnsanlar çocuk yaşta daha kolay eğitilir',
    options: [
      'İnsanlar çocuk yaşta daha kolay eğitilir',
      'Ağaçlar rüzgarda bükülür',
      'Yaş odunlar ateşte yanmaz',
      'Ormanları korumalıyız',
    ],
  },
  {
    phrase: 'Kulağına küpe olmak',
    type: 'Deyim',
    meaning: 'Başına gelen bir olaydan ders çıkarıp unutmamak',
    options: [
      'Başına gelen bir olaydan ders çıkarıp unutmamak',
      'Kulağına takı takmak',
      'Güzel müzik dinlemek',
      'Söylenenleri duymamazlıktan gelmek',
    ],
  },
];

// --- 5-6. Sınıf Karışık Cümle Sıralama ---
export interface SentenceOrderStory {
  title: string;
  scrambled: { id: string; text: string }[];
  correctOrder: string[]; // ids in order
}

export const SENTENCE_ORDER_DATA: SentenceOrderStory[] = [
  {
    title: 'Küçük Tohumun Yolculuğu',
    scrambled: [
      { id: 'c', text: 'Zamanla boy verip rengarenk yaprakları olan harika bir çiçeğe dönüştü.' },
      { id: 'a', text: 'Toprağa yeni ekilen minik tohum, sabırsızlıkla yağmur damlalarını bekledi.' },
      { id: 'd', text: 'Güneşin sıcaklığıyla birlikte minik yeşil filizini toprağın üstüne uzattı.' },
      { id: 'b', text: 'İlkbahar yağmurları yağınca toprak ıslandı ve tohum canlandı.' },
    ],
    correctOrder: ['a', 'b', 'd', 'c'],
  },
  {
    title: 'Kütüphanedeki Sürpriz',
    scrambled: [
      { id: '3', text: 'Kitabın sayfalarını heyecanla çevirdiğinde içinde eski bir harita buldu.' },
      { id: '1', text: 'Can, haftasonu araştırma ödevi için erkenden kütüphaneye gitti.' },
      { id: '4', text: 'Haritayı kütüphane görevlisine göstererek birlikte incelemeye başladılar.' },
      { id: '2', text: 'Tarih rafına doğru ilerleyip tozlu, mavi kapaklı büyük bir kitap seçti.' },
    ],
    correctOrder: ['1', '2', '3', '4'],
  },
];

// --- 5-6. Sınıf Kök & Ek Yapbozu ---
export interface RootSuffixItem {
  fullWord: string;
  root: string;
  rootType: 'İsim Kökü' | 'Fiil Kökü';
  suffix: string;
  suffixType: 'Yapım Eki' | 'Çekim Eki';
  explanation: string;
}

export const ROOT_SUFFIX_DATA: RootSuffixItem[] = [
  {
    fullWord: 'Gözlükçü',
    root: 'Göz',
    rootType: 'İsim Kökü',
    suffix: '-lük, -çü',
    suffixType: 'Yapım Eki',
    explanation: 'Göz (organ) -> Gözlük (araç) -> Gözlükçü (meslek). Kelimenin anlamı değiştiği için Yapım Ekidir.',
  },
  {
    fullWord: 'Yazıcı',
    root: 'Yaz-',
    rootType: 'Fiil Kökü',
    suffix: '-ıcı',
    suffixType: 'Yapım Eki',
    explanation: 'Yazmak eyleminden bir alet ismi türetilmiştir.',
  },
  {
    fullWord: 'Kitaplar',
    root: 'Kitap',
    rootType: 'İsim Kökü',
    suffix: '-lar',
    suffixType: 'Çekim Eki',
    explanation: 'Çoğul eki (-lar) kelimenin anlamını değiştirmez, sadece sayısını belirtir.',
  },
  {
    fullWord: 'Tuzluk',
    root: 'Tuz',
    rootType: 'İsim Kökü',
    suffix: '-luk',
    suffixType: 'Yapım Eki',
    explanation: 'Tuz maddesinden o tuzun konulduğu kap türetilmiştir.',
  },
  {
    fullWord: 'Evden',
    root: 'Ev',
    rootType: 'İsim Kökü',
    suffix: '-den',
    suffixType: 'Çekim Eki',
    explanation: 'Ayrılma hal eki (-den) anlamı değiştirmeyen bir çekim ekidir.',
  },
];

// --- 7-8. Sınıf (LGS) Paragraf & Ana Fikir ---
export interface ParagraphQuiz {
  paragraph: string;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
}

export const PARAGRAPH_QUIZZES: ParagraphQuiz[] = [
  {
    paragraph:
      'Kitap okumak yalnızca yeni bilgiler öğrenmek değil, aynı zamanda empati yapabilme gücünü geliştirmektir. Başka insanların dünyasına onların gözleriyle bakmayı öğrenen bir birey, günlük yaşamında da çevresine karşı çok daha anlayışlı, sabırlı ve duyarlı olur.',
    question: 'Bu parçanın ANA DÜŞÜNCESİ aşağıdakilerden hangisidir?',
    options: [
      'A) Kitap okumak insanı sosyal ve empatik yönden geliştiren bir etkinliktir.',
      'B) Bilgi edinmenin tek güvenilir yolu kitap okumaktır.',
      'C) İnsanlar yalnızca ilgi duydukları alanlarda kitap okumalıdır.',
      'D) Günlük yaşamdaki sabır sadece çok çalışarak kazanılır.',
    ],
    correctAnswer: 0,
    explanation: 'Paragrafın bütününde okumanın insana empati, duyarlılık ve anlayış kazandırması vurgulanmaktadır.',
  },
  {
    paragraph:
      'Disleksili bireyler kelimeleri bazen farklı algılasalar da, görsel-uzamsal zekaları ve problem çözme becerileri olağanüstü derecede güçlüdür. Einstein, Edison ve Da Vinci gibi tarihe yön veren birçok dahi, dünyayı farklı açılardan görebildikleri için büyük başarılara imza atmışlardır.',
    question: 'Bu parçadan çıkarılabilecek EN KAPSAMLI yargı nedir?',
    options: [
      'A) Farklı düşünme ve algılama biçimleri büyük yaratıcılıkların ve başarıların kaynağı olabilir.',
      'B) Tarihteki tüm bilim insanları disleksiye sahipti.',
      'C) Problem çözme yeteneği sadece resim çizerek gelişir.',
      'D) Okuma zorlukları olan bireyler bilimle ilgilenmemelidir.',
    ],
    correctAnswer: 0,
    explanation: 'Paragrafta farklı düşünmenin bir eksiklik değil, yaratıcılık ve başarı için büyük bir güç olduğu anlatılmaktadır.',
  },
];

// --- 7-8. Sınıf Yazım Kuralları ---
export interface SpellingQuestion {
  sentence: string;
  wrongPart: string;
  correctForm: string;
  ruleExplanation: string;
  options: string[];
  correctOptionIndex: number;
}

export const SPELLING_DATA: SpellingQuestion[] = [
  {
    sentence: 'Akşam ki toplantıya sende katılacak mısın?',
    wrongPart: 'Akşam ki ve sende',
    correctForm: 'Akşamki toplantıya sen de katılacak mısın?',
    ruleExplanation: 'Zaman bildiren "-ki" sıfat yapan bitişik ektir. Dahi anlamındaki "de" ise ayrı yazılır.',
    options: [
      'A) "Akşamki" bitişik, "sen de" ayrı yazılmalıdır.',
      'B) "katılacakmısın" bitişik yazılmalıdır.',
      'C) Cümlede hiçbir yazım hatası yoktur.',
      'D) Sadece "mısın" soru eki ayrılmalıdır.',
    ],
    correctOptionIndex: 0,
  },
  {
    sentence: 'TBMM\'de alınan kararlar Resmi Gazete\'de yayımlandı.',
    wrongPart: 'Resmi Gazete',
    correctForm: 'Resmî Gazete',
    ruleExplanation: '"Resmî Gazete" kurum adı olduğu için her iki sözcük de büyük harfle ve düzeltme işaretiyle yazılır.',
    options: [
      'A) "Resmî Gazete" özel isim olarak büyük yazılır.',
      'B) "TBMM\'de" eki ayrılmamalıdır.',
      'C) "yayımlandı" yerine "yayınlandı" yazılmalıdır.',
      'D) "Gazete" kelimesi küçük harfle yazılmalıdır.',
    ],
    correctOptionIndex: 0,
  },
  {
    sentence: '19 mayıs 1919 tarihinde Mustafa Kemal Atatürk Samsun\'a çıktı.',
    wrongPart: '19 mayıs',
    correctForm: '19 Mayıs',
    ruleExplanation: 'Belirli bir tarih bildiren ay ve gün adları daima büyük harfle başlar.',
    options: [
      'A) Belirli tarih bildirdiği için "Mayıs" büyük yazılmalıdır.',
      'B) "tarihinde" sözcüğü büyük yazılmalıdır.',
      'C) "Samsun\'a" kesme işareti konulmamalıdır.',
      'D) "Mayıs" kelimesi her zaman küçük yazılır.',
    ],
    correctOptionIndex: 0,
  },
];

// --- 7-8. Sınıf Söz Sanatları ---
export interface LiteraryArtQuestion {
  exampleText: string;
  correctArt: 'Benzetme (Teşbih)' | 'Kişileştirme (Teşhis)' | 'Abartma (Mübalağa)' | 'Tezat (Zıtlık)';
  explanation: string;
}

export const LITERARY_ARTS_DATA: LiteraryArtQuestion[] = [
  {
    exampleText: 'Yorgun rüzgar dağların ardında usulca dinlenmeye çekildi.',
    correctArt: 'Kişileştirme (Teşhis)',
    explanation: 'İnsana ait olan "yorgun olma ve dinlenme" özelliği cansız varlık olan rüzgara verilmiştir.',
  },
  {
    exampleText: 'Çocuğun gözleri deniz gibi masmavi ve derindi.',
    correctArt: 'Benzetme (Teşbih)',
    explanation: 'Gözler mavilik ve derinlik yönünden denize benzetilmiştir ("gibi" benzetme edatıdır).',
  },
  {
    exampleText: 'Ağlamaktan gözlerimin yaşı sel oldu, vadileri doldurdu.',
    correctArt: 'Abartma (Mübalağa)',
    explanation: 'Ağlama durumu gerçeğin çok ötesinde abartılarak "sel olup vadileri doldurma" şeklinde ifade edilmiştir.',
  },
  {
    exampleText: 'Ağlarım hatıra geldikçe gülüştüklerimiz.',
    correctArt: 'Tezat (Zıtlık)',
    explanation: '"Ağlamak" ve "gülüşmek" zıt kavramları aynı mısrada bir arada kullanılmıştır.',
  },
];
