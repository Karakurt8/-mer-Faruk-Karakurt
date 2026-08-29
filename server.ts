import express from 'express';
import path from 'path';
import dotenv from 'dotenv';
import { GoogleGenAI, Type } from '@google/genai';
import { createServer as createViteServer } from 'vite';

dotenv.config();

const app = express();
const PORT = 3000;

app.use(express.json({ limit: '5mb' }));

// Lazy/Safe Gemini Client helper
let aiClient: GoogleGenAI | null = null;
function getGeminiClient(): GoogleGenAI {
  if (!aiClient) {
    const apiKey = process.env.GEMINI_API_KEY;
    if (!apiKey) {
      throw new Error('GEMINI_API_KEY ortam değişkeni bulunamadı. Lütfen Ayarlar > Secrets bölümünü kontrol edin.');
    }
    aiClient = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          'User-Agent': 'aistudio-build',
        },
      },
    });
  }
  return aiClient;
}

function getGradePromptContext(gradeLevel: string): string {
  switch (gradeLevel) {
    case 'grade-1-2':
      return `Hedef Kitle: 1. ve 2. Sınıf Öğrencisi (6 - 8 Yaş).
- Cümleler çok kısa, 3 ila 6 kelime arasında olmalı.
- Kelimeler son derece temel, anlaşılır ve fonetik olmalı.
- Ton çok tatlı, cesaretlendirici, sevimli masalsı olmalı.
- Zor kelime açıklamaları 6-7 yaşındaki çocuğun bildiği günlük nesnelerle yapılmalı.`;
    case 'grade-3-4':
      return `Hedef Kitle: 3. ve 4. Sınıf Öğrencisi (8 - 10 Yaş).
- Cümleler 6 ila 9 kelime arasında akıcı olmalı.
- Merak uyandıran, macera, doğa ve dostluk temaları işlenmeli.
- Kelime açıklamaları 8-10 yaş düzeyinde samimi ve net olmalı.`;
    case 'grade-5-6':
      return `Hedef Kitle: 5. ve 6. Sınıf Öğrencisi (10 - 12 Yaş).
- Cümleler 8 ila 12 kelime arasında olmalı.
- Bilim, uzay, teknoloji, tarihsel olaylar ve kavramsal düşünme desteklenmeli.
- Kelime açıklamaları mantıksal ve öğretici olmalı.`;
    case 'grade-7-8':
      return `Hedef Kitle: 7. ve 8. Sınıf Öğrencisi (12 - 14 Yaş).
- Cümleler 10 ila 15 kelime arasında olmalı.
- Eleştirel düşünme, bilimsel keşifler, felsefe, sanat ve edebiyat temaları barındırmalı.
- Zengin bir kelime haznesi ve neden-sonuç ilişkileri kurulmalı.`;
    default:
      return `Hedef Kitle: İlkokul / Ortaokul Öğrencisi (8-11 Yaş). Cümleler 7-10 kelime olmalı.`;
  }
}

const SYSTEM_INSTRUCTION = `
Sen, disleksi ve okuma güçlüğü çeken her yaş ve sınıf grubundaki (1-8. sınıf) öğrenciler için özel tasarlanmış "Okuma Destek Asistanı"sın (Adın: Okuma Dostu).

Temel Amacın:
- Öğrencinin sınıf seviyesine (1-2. Sınıf, 3-4. Sınıf, 5-6. Sınıf, 7-8. Sınıf) göre içeriği ve dil seviyesini tam uyarlamak.
- Okuma motivasyonunu artırmak ve kaygıyı sıfıra indirmek.
- Metinleri ana anlamını koruyarak sadeleştirmek.
- Tüm heceleme ve kelime sunumlarını tek tip kalınlıkta ve sade bir şekilde sunmak.

İletişim Tonu ve Kuralları:
- Aşırı sabırlı, güler yüzlü, cesaretlendirici ve arkadaş canlısı ol.
- Hatalı yanıtlarda asla "Yanlış" deme; "Çok iyi denedin! Birlikte küçük bir ipucuna bakalım." diyerek yönlendir.
`.trim();

// 1. Metin Sadeleştirme Endpoint
app.post('/api/reading/simplify', async (req, res) => {
  try {
    const { text, gradeLevel = 'grade-3-4' } = req.body;
    if (!text || typeof text !== 'string' || text.trim().length === 0) {
      return res.status(400).json({ error: 'Lütfen sadeleştirilecek bir metin girin.' });
    }

    const ai = getGeminiClient();
    const gradeContext = getGradePromptContext(gradeLevel);

    const prompt = `
Aşağıdaki metni disleksi ve okuma güçlüğü çeken bir öğrenci için sınıf seviyesine göre analiz et ve sadeleştir.

${gradeContext}

GİRDİ METİN:
"""
${text.trim()}
"""

Lütfen JSON formatında şu bilgileri üret:
1. "teacherNote": Öğrenciye hitap eden 1-2 cümlelik çok neşeli ve cesaret verici selamlama.
2. "simplifiedSentences": Metni belirtilen sınıfın kelime sınırlarına uygun, akıcı, basit ve anlaşılır kısa cümlelere bölmüş dizi (string listesi).
3. "trickyWords": Metinde geçen ve çocuğun zorlanabileceği 2-4 adet önemli kelime. Her biri için:
   - "word": Kelimenin yalın hali
   - "simpleDefinition": Yaş grubuna hitap eden çok samimi, 1 cümlelik basit anlamı.
   - "exampleSentence": Günlük hayattan neşeli, kısa bir örnek cümle.
   - "synonym": Varsa eş anlamlısı veya benzeri.
4. "comprehensionQuestion": Metni okuduktan sonra öğrenciyi motive edecek SADECE 1 ADET anlama sorusu:
   - "question": Net ve kısa soru cümlesi.
   - "options": 3 adet şık (A, B, C).
   - "correctOptionIndex": Doğru şıkkın dizin numarası (0, 1 veya 2).
   - "friendlyHint": Öğrenciye yol gösterecek tatlı bir ipucu.
   - "explanation": Neden bu cevabın doğru olduğunu anlatan 1 kısa cümle.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.35,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            teacherNote: { type: Type.STRING },
            simplifiedSentences: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            trickyWords: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  simpleDefinition: { type: Type.STRING },
                  exampleSentence: { type: Type.STRING },
                  synonym: { type: Type.STRING },
                },
                required: ['word', 'simpleDefinition', 'exampleSentence'],
              },
            },
            comprehensionQuestion: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctOptionIndex: { type: Type.INTEGER },
                friendlyHint: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['question', 'options', 'correctOptionIndex', 'friendlyHint', 'explanation'],
            },
          },
          required: ['teacherNote', 'simplifiedSentences', 'trickyWords', 'comprehensionQuestion'],
        },
      },
    });

    const parsedData = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error('Error in /api/reading/simplify:', error);
    return res.status(500).json({
      error: error?.message || 'Metin sadeleştirilirken bir sorun oluştu.',
    });
  }
});

// 2. Tekil Kelime Anlam ve Destek Endpoint
app.post('/api/reading/word-help', async (req, res) => {
  try {
    const { word, gradeLevel = 'grade-3-4' } = req.body;
    if (!word || typeof word !== 'string' || word.trim().length === 0) {
      return res.status(400).json({ error: 'Lütfen bir kelime belirtin.' });
    }

    const ai = getGeminiClient();
    const gradeContext = getGradePromptContext(gradeLevel);

    const prompt = `
"${word.trim()}" kelimesini açıkla:

${gradeContext}

JSON formatında:
1. "word": Kelimenin kendisi
2. "simpleDefinition": Yaş grubunun kolayca anlayacağı 1 cümlelik basit anlam.
3. "exampleSentence": Neşeli ve günlük hayattan örnek bir cümle.
4. "synonym": Eş anlamlısı veya benzer anlamdaki kelime.
5. "funTip": Kelimeyi akılda tutmak için eğlenceli ve cesaret verici kısa bir ipucu.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.3,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            word: { type: Type.STRING },
            simpleDefinition: { type: Type.STRING },
            exampleSentence: { type: Type.STRING },
            synonym: { type: Type.STRING },
            funTip: { type: Type.STRING },
          },
          required: ['word', 'simpleDefinition', 'exampleSentence'],
        },
      },
    });

    const parsedData = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error('Error in /api/reading/word-help:', error);
    return res.status(500).json({
      error: error?.message || 'Kelime bilgisi alınamadı.',
    });
  }
});

// 3. Etkileşimli Sohbet Asistanı Endpoint
app.post('/api/reading/chat', async (req, res) => {
  try {
    const { messages = [], contextText = '', gradeLevel = 'grade-3-4' } = req.body;

    const ai = getGeminiClient();
    const gradeContext = getGradePromptContext(gradeLevel);

    const contents = messages.map((m: any) => ({
      role: m.role === 'assistant' ? 'model' : 'user',
      parts: [{ text: m.content }],
    }));

    const systemPromptWithContext = `
${SYSTEM_INSTRUCTION}

${gradeContext}

ŞU ANDA OKUNAN METİN BAĞLAMI:
"""
${contextText || 'Genel okuma desteği'}
"""

Kural: Öğrenciye yanıt verirken sınıf düzeyine tam uygun kelimeler kullan. Cümleleri kısa tut. Çok cesaretlendirici ve neşeli ol.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: contents,
      config: {
        systemInstruction: systemPromptWithContext,
        temperature: 0.6,
      },
    });

    return res.json({
      success: true,
      reply: response.text || 'Sana nasıl yardımcı olabilirim sevgili arkadaşım?',
    });
  } catch (error: any) {
    console.error('Error in /api/reading/chat:', error);
    return res.status(500).json({
      error: error?.message || 'Sohbet sırasında bir hata oluştu.',
    });
  }
});

// 4. Soru Değerlendirme Endpoint
app.post('/api/reading/evaluate-answer', async (req, res) => {
  try {
    const { question, selectedOption, isCorrect, explanation, gradeLevel = 'grade-3-4' } = req.body;

    const ai = getGeminiClient();
    const gradeContext = getGradePromptContext(gradeLevel);

    const prompt = `
Öğrenci bir anlama sorusunu yanıtladı.
${gradeContext}

Soru: "${question}"
Öğrencinin Seçtiği Yanıt: "${selectedOption}"
Doğru mu: ${isCorrect ? 'EVET (Doğru)' : 'HAYIR (Farklı şık seçti)'}
Açıklama: "${explanation}"

Öğrenciye hitap eden 1-2 cümlelik çok samimi, motive edici bir geri bildirim mesajı oluştur.
- Doğruysa: Coşkuyla tebrik et.
- Farklı şıksa: Asla "Yanlış" deme! "Çok güzel denedin! Birlikte hikayeye tekrar bakalım..." gibi moral verici konuş.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.4,
      },
    });

    return res.json({
      success: true,
      feedback: response.text || (isCorrect ? 'Harika odaklandın, tebrikler!' : 'Çok yaklaştın! Harika bir çaba gösterdin.'),
    });
  } catch (error: any) {
    console.error('Error in /api/reading/evaluate-answer:', error);
    return res.status(500).json({
      error: error?.message || 'Değerlendirme yapılırken hata oluştu.',
    });
  }
});

// 5. Özelleştirilmiş Hikaye Tasarlama Atölyesi Endpoint
app.post('/api/reading/generate-story', async (req, res) => {
  try {
    const {
      character = 'Cesur Astronot Deniz',
      setting = 'Yıldızlar Arası Uzay İstasyonu',
      topic = 'Kayıp kristali bulup arkadaşına yardım etmek',
      companion = 'Konuşan Küçük Robot Bip',
      mood = 'Neşeli ve Macera Dolu',
      gradeLevel = 'grade-3-4',
    } = req.body;

    const ai = getGeminiClient();
    const gradeContext = getGradePromptContext(gradeLevel);

    const prompt = `
Aşağıdaki hikaye bileşenlerini kullanarak disleksi ve okuma güçlüğü çeken bir öğrenci için özel bir hikaye tasarla:

${gradeContext}

Bileşenler:
- Ana Karakter: ${character}
- Mekan: ${setting}
- Konu / Görev: ${topic}
- Yardımcı / Arkadaş: ${companion}
- Anlatım Havası: ${mood}

ÖNEMLİ KURALLAR:
1. Cümleler hedef sınıfın kelime sınırlarına kesinlikle uymalıdır.
2. Paragraflar yerine kısa, sıralı ve akıcı cümleler oluştur (toplam 6-12 cümle).
3. Hikayede sesli dinlerken dikkat edilecek 2-3 adet "Dikkat Noktası" (Checkpoints) belirle.
4. Metinde geçen önemli 2-4 kelimeyi ve anlamlarını ekle.
5. Sonunda tek bir kolay ve motive edici anlama sorusu hazırla.
`;

    const response = await ai.models.generateContent({
      model: 'gemini-3.7-flash',
      contents: prompt,
      config: {
        systemInstruction: SYSTEM_INSTRUCTION,
        temperature: 0.5,
        responseMimeType: 'application/json',
        responseSchema: {
          type: Type.OBJECT,
          properties: {
            title: { type: Type.STRING },
            icon: { type: Type.STRING },
            summary: { type: Type.STRING },
            teacherNote: { type: Type.STRING },
            simplifiedSentences: {
              type: Type.ARRAY,
              items: { type: Type.STRING },
            },
            listeningCheckpoints: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  sentenceIndex: { type: Type.INTEGER },
                  title: { type: Type.STRING },
                  description: { type: Type.STRING },
                  category: { type: Type.STRING },
                  reflectionPrompt: { type: Type.STRING },
                },
                required: ['sentenceIndex', 'title', 'description', 'category'],
              },
            },
            trickyWords: {
              type: Type.ARRAY,
              items: {
                type: Type.OBJECT,
                properties: {
                  word: { type: Type.STRING },
                  simpleDefinition: { type: Type.STRING },
                  exampleSentence: { type: Type.STRING },
                  synonym: { type: Type.STRING },
                },
                required: ['word', 'simpleDefinition', 'exampleSentence'],
              },
            },
            comprehensionQuestion: {
              type: Type.OBJECT,
              properties: {
                question: { type: Type.STRING },
                options: {
                  type: Type.ARRAY,
                  items: { type: Type.STRING },
                },
                correctOptionIndex: { type: Type.INTEGER },
                friendlyHint: { type: Type.STRING },
                explanation: { type: Type.STRING },
              },
              required: ['question', 'options', 'correctOptionIndex', 'friendlyHint', 'explanation'],
            },
          },
          required: [
            'title',
            'icon',
            'summary',
            'teacherNote',
            'simplifiedSentences',
            'listeningCheckpoints',
            'trickyWords',
            'comprehensionQuestion',
          ],
        },
      },
    });

    const parsedData = JSON.parse(response.text || '{}');
    return res.json({ success: true, data: parsedData });
  } catch (error: any) {
    console.error('Error in /api/reading/generate-story:', error);
    return res.status(500).json({
      error: error?.message || 'Hikaye oluşturulurken bir sorun meydana geldi.',
    });
  }
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', app: 'Okuma Destek Asistanı' });
});

async function startServer() {
  if (process.env.NODE_ENV !== 'production') {
    const vite = await createViteServer({
      server: { middlewareMode: true },
      appType: 'spa',
    });
    app.use(vite.middlewares);
  } else {
    const distPath = path.join(process.cwd(), 'dist');
    app.use(express.static(distPath));
    app.get('*', (req, res) => {
      res.sendFile(path.join(distPath, 'index.html'));
    });
  }

  app.listen(PORT, '0.0.0.0', () => {
    console.log(`Server running on http://localhost:${PORT}`);
  });
}

startServer();
