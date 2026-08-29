import React, { useState, useRef, useEffect } from 'react';
import { ChatMessage, GradeLevel } from '../types';
import { GRADE_LEVELS_CONFIG } from '../data/sampleTexts';
import {
  Send,
  Sparkles,
  Volume2,
  X,
  Smile,
  HelpCircle,
  Loader2,
} from 'lucide-react';
import { speakText } from '../utils/bionic';

interface AIAssistantChatProps {
  isOpen: boolean;
  onClose: () => void;
  currentText: string;
  gradeLevel: GradeLevel;
  onInspectWord: (word: string) => void;
}

export const AIAssistantChat: React.FC<AIAssistantChatProps> = ({
  isOpen,
  onClose,
  currentText,
  gradeLevel,
  onInspectWord,
}) => {
  const gradeInfo = GRADE_LEVELS_CONFIG[gradeLevel];

  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'welcome',
      role: 'assistant',
      content: `Merhaba sevgili arkadaşım! 🌟 Ben senin Okuma Dostun (${gradeInfo.name} - ${gradeInfo.ageGroup})! Bu metinle ilgili aklına takılan her şeyi bana sorabilirsin. Birlikte kelimeleri konuşabilir, hikayeyi adım adım keşfedebiliriz!`,
      timestamp: Date.now(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  // Update welcome greeting when grade level changes
  useEffect(() => {
    setMessages([
      {
        id: 'welcome-' + gradeLevel,
        role: 'assistant',
        content: `Merhaba sevgili arkadaşım! 🌟 Ben senin Okuma Dostun (${gradeInfo.name} - ${gradeInfo.ageGroup})! Bu metinle ilgili aklına takılan her şeyi bana sorabilirsin. Birlikte kelimeleri konuşabilir, hikayeyi adım adım keşfedebiliriz!`,
        timestamp: Date.now(),
      },
    ]);
  }, [gradeLevel]);

  if (!isOpen) return null;

  const handleSendMessage = async (textToSend?: string) => {
    const text = textToSend || inputValue;
    if (!text.trim() || loading) return;

    const userMsg: ChatMessage = {
      id: Date.now().toString(),
      role: 'user',
      content: text.trim(),
      timestamp: Date.now(),
    };

    const newHistory = [...messages, userMsg];
    setMessages(newHistory);
    setInputValue('');
    setLoading(true);

    try {
      const response = await fetch('/api/reading/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          messages: newHistory.map((m) => ({ role: m.role, content: m.content })),
          contextText: currentText,
          gradeLevel,
        }),
      });

      const data = await response.json();
      if (data.success && data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content: data.reply,
            timestamp: Date.now(),
          },
        ]);
      } else {
        setMessages((prev) => [
          ...prev,
          {
            id: (Date.now() + 1).toString(),
            role: 'assistant',
            content:
              'Harika bir soru sordun! Hadi birlikte hikayedeki cümlelere tekrar bakalım.',
            timestamp: Date.now(),
          },
        ]);
      }
    } catch (err) {
      console.error('Chat error:', err);
      setMessages((prev) => [
        ...prev,
        {
          id: (Date.now() + 1).toString(),
          role: 'assistant',
          content: 'Seni çok iyi anlıyorum! Birlikte okumaya ve keşfetmeye devam edelim.',
          timestamp: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  const handleVoicePlay = (content: string) => {
    speakText(content, 0.85);
  };

  const suggestedQuestions =
    gradeLevel === 'grade-1-2'
      ? [
          'Bu hikayedeki kahraman kim?',
          'Hikaye mutlu mu bitiyor?',
          'Bana tatlı bir ipucu ver!',
        ]
      : gradeLevel === 'grade-3-4'
      ? [
          'Bu hikayenin ana fikri nedir?',
          'Karakter hangi zorlukla karşılaştı?',
          'Bana bu hikayeden güzel bir ders söyler misin?',
        ]
      : [
          'Hikayedeki olay örgüsünü özetler misin?',
          'Metinde geçen kavramları açıklar mısın?',
          'Bu metinden hangi çıkarımları yapabiliriz?',
        ];

  return (
    <div
      id="ai-assistant-chat-drawer"
      className="fixed bottom-4 right-4 z-50 w-[92vw] sm:w-[420px] max-h-[600px] bg-white rounded-3xl shadow-2xl border-2 border-amber-200 flex flex-col overflow-hidden animate-in slide-in-from-bottom-5 duration-200"
    >
      {/* Drawer Header */}
      <div className="bg-gradient-to-r from-amber-400 via-amber-500 to-orange-500 text-white px-5 py-4 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-2.5">
          <span className="p-2 bg-white/20 rounded-2xl">
            <Sparkles className="w-5 h-5 text-white" />
          </span>
          <div>
            <h3 className="font-bold text-sm leading-tight flex items-center gap-1.5">
              <span>Okuma Dostu AI</span>
              <span className="text-[10px] px-2 py-0.5 rounded-full bg-white/25">
                {gradeInfo.name}
              </span>
            </h3>
            <p className="text-[11px] text-amber-100 font-medium">
              Yanıtlar {gradeInfo.ageGroup} seviyesine uyarlanır
            </p>
          </div>
        </div>

        <button
          id="close-chat-drawer-btn"
          onClick={onClose}
          className="text-white/80 hover:text-white p-1 rounded-lg hover:bg-white/10 transition-colors"
        >
          <X className="w-5 h-5" />
        </button>
      </div>

      {/* Chat Messages */}
      <div className="flex-1 p-4 overflow-y-auto space-y-3 bg-amber-50/30 max-h-[360px]">
        {messages.map((msg) => {
          const isUser = msg.role === 'user';
          return (
            <div
              key={msg.id}
              className={`flex items-start gap-2 ${isUser ? 'flex-row-reverse' : 'flex-row'}`}
            >
              <div
                className={`w-7 h-7 rounded-xl flex items-center justify-center text-xs shrink-0 ${
                  isUser ? 'bg-slate-700 text-white' : 'bg-amber-400 text-amber-950 font-bold'
                }`}
              >
                {isUser ? 'Sen' : '🌟'}
              </div>

              <div
                className={`max-w-[80%] rounded-2xl p-3 text-xs leading-relaxed ${
                  isUser
                    ? 'bg-amber-500 text-white rounded-tr-xs shadow-xs'
                    : 'bg-white text-slate-800 border border-amber-200 rounded-tl-xs shadow-xs'
                }`}
              >
                <p className="whitespace-pre-wrap">{msg.content}</p>

                {!isUser && (
                  <div className="mt-2 pt-1 border-t border-slate-100 flex items-center justify-end gap-1">
                    <button
                      onClick={() => handleVoicePlay(msg.content)}
                      className="text-[10px] text-amber-700 font-semibold hover:text-amber-900 flex items-center gap-1 p-1 hover:bg-amber-50 rounded-lg"
                      title="Sesli Oku"
                    >
                      <Volume2 className="w-3 h-3" />
                      <span>Dinle</span>
                    </button>
                  </div>
                )}
              </div>
            </div>
          );
        })}

        {loading && (
          <div className="flex items-center gap-2 text-xs text-amber-700 font-medium p-2">
            <Loader2 className="w-4 h-4 animate-spin" />
            <span>Okuma Dostun düşünüyor...</span>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Suggested Quick Questions */}
      <div className="p-2.5 bg-amber-100/40 border-t border-amber-200 flex flex-wrap gap-1.5">
        <span className="text-[10px] font-bold text-amber-900 flex items-center gap-1 w-full mb-0.5">
          <HelpCircle className="w-3 h-3" />
          <span>Hızlı Sorular ({gradeInfo.name}):</span>
        </span>
        {suggestedQuestions.map((q, idx) => (
          <button
            key={idx}
            onClick={() => handleSendMessage(q)}
            disabled={loading}
            className="text-[11px] bg-white hover:bg-amber-100 border border-amber-200 text-amber-950 font-medium px-2.5 py-1 rounded-xl transition-colors truncate max-w-full text-left"
          >
            {q}
          </button>
        ))}
      </div>

      {/* Chat Input */}
      <div className="p-3 bg-white border-t border-amber-200 flex items-center gap-2">
        <input
          type="text"
          id="ai-chat-input"
          placeholder="Aklına takılanı sor veya hecelet..."
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === 'Enter') handleSendMessage();
          }}
          disabled={loading}
          className="flex-1 text-xs p-2.5 rounded-xl border border-slate-200 focus:outline-hidden focus:border-amber-400 bg-slate-50 focus:bg-white"
        />
        <button
          id="ai-chat-send-btn"
          onClick={() => handleSendMessage()}
          disabled={loading || !inputValue.trim()}
          className="p-2.5 bg-amber-500 hover:bg-amber-600 disabled:opacity-40 text-white rounded-xl shadow-xs transition-colors"
        >
          <Send className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
