import React, { useState, useEffect, useRef } from 'react';
import { 
  MessageSquare, 
  Send, 
  Sparkles, 
  Bot, 
  User, 
  Trash2, 
  RefreshCw, 
  AlertCircle,
  HelpCircle
} from 'lucide-react';
import { ChatMessage } from '../types';

interface AiAssistantProps {
  onQuickSelectService: (serviceId: string) => void;
}

const RECOMMENDED_PROMPTS = [
  "Are smile aligners painful & how long does it take?",
  "Tell me about Teeth Jewellery 💫 Is it safe for enamel?",
  "What is the starting price for painless root canals here?",
  "Where is Krishna Dental located in Patna and how is parking?"
];

export default function AiAssistant({ onQuickSelectService }: AiAssistantProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: 'init',
      role: 'model',
      text: "Namaste! I am your AI Dental Assistant at Krishna Dental Patna 🙏. Dr. Rahul Kumar and our family team are here to help you smile with confidence! Ask me anything about smile aligners, teeth jewellery, painless root canal procedures, scaling pricing, or clinic appointment timings. How can I assist your smile today?",
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }
  ]);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const [errorStatus, setErrorStatus] = useState<string | null>(null);
  
  const bottomRef = useRef<HTMLDivElement | null>(null);

  // Auto-scroll on new message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [messages, isTyping]);

  const handleSendMessage = async (text: string) => {
    if (!text.trim()) return;

    setErrorStatus(null);
    const userMsg: ChatMessage = {
      id: Math.random().toString(),
      role: 'user',
      text: text,
      timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    };

    setMessages(prev => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    try {
      // Proxy chat to backend router express
      const response = await fetch('/api/chat', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          message: text,
          history: messages.map(m => ({ role: m.role, text: m.text }))
        })
      });

      if (!response.ok) {
        const errorData = await response.json();
        throw new Error(errorData?.error || 'Failed to communicate with dental assistant server.');
      }

      const responseData = await response.json();
      
      const assistantMsg: ChatMessage = {
        id: Math.random().toString(),
        role: 'model',
        text: responseData.text,
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      };

      setMessages(prev => [...prev, assistantMsg]);
    } catch (err: any) {
      console.error("AI Communication error:", err);
      setErrorStatus(err?.message || "An unexpected error occurred while connecting to Gemini.");
      
      // Fallback response for offline sandbox or missing API keys
      setMessages(prev => [
        ...prev,
        {
          id: Math.random().toString(),
          role: 'model',
          text: `⚠️ **[Sandbox Mode Notification]** I'm having trouble connecting to the live Patna AI cloud server. However, here are direct answers about Krishna Dental:
- **Location:** Kriti Fuel, Kankarbagh Road, opp. H.P petrol pump, near Kumhrar, Patna.
- **Teeth Jewellery 💫:** Priced at Rs. 1,500 - 3,500, a temporary, painless session! No drilling on enamel.
- **Clear Aligners:** Tailored invisible aligner fit under Dr. Rahul Kumar starts from Rs. 25,000 onwards.
- **Working Hours:** Opens Mon-Sat 10:00 AM - 08:30 PM.
                      
Would you like to book a physical visit with Dr. Rahul Kumar? Simply use our Registration Portal!`,
          timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
        }
      ]);
    } finally {
      setIsTyping(false);
    }
  };

  const clearChat = () => {
    setMessages([
      {
        id: 'init',
        role: 'model',
        text: "Namaste! Chat reset. Dr. Rahul Kumar and the family team are here. What dental health questions or services can I explain to you today?",
        timestamp: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
      }
    ]);
    setErrorStatus(null);
  };

  return (
    <div className="flex flex-col rounded-2xl border border-slate-200 bg-white shadow-sm overflow-hidden h-[540px]">
      
      {/* Assistant Header */}
      <div className="bg-brand-950 px-5 py-4 flex items-center justify-between text-white shrink-0">
        <div className="flex items-center gap-3">
          <div className="h-9 w-9 rounded-full bg-brand-500 flex items-center justify-center text-white ring-2 ring-brand-800">
            <Sparkles className="h-4.5 w-4.5 animate-pulse" />
          </div>
          <div>
            <div className="flex items-center gap-1.5">
              <h3 className="font-display font-medium text-xs text-white">Dr. Rahul's AI Assistant</h3>
              <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 animate-ping"></span>
            </div>
            <p className="text-4xs text-slate-400 font-mono">Expert Advisor • 2026 Updated Version</p>
          </div>
        </div>

        <button 
          onClick={clearChat}
          className="p-1.5 rounded-lg hover:bg-slate-900 text-slate-400 hover:text-white transition-colors cursor-pointer"
          title="Clear Conversation"
        >
          <Trash2 className="h-4 w-4" />
        </button>
      </div>

      {/* Information Medical Disclaimer Strip */}
      <div className="bg-amber-50 px-5 py-2 border-b border-amber-100 flex items-center gap-2 shrink-0">
        <AlertCircle className="h-3.8 w-3.8 text-amber-600 shrink-0" />
        <span className="text-[10px] text-amber-900 leading-tight">
          <strong>Advisor Disclaimer:</strong> AI suggestions are informational. Conclusive diagnosis requires direct physical chairside examination by Dr. Rahul Kumar.
        </span>
      </div>

      {/* Messages Stream Container */}
      <div className="flex-grow overflow-y-auto p-5 bg-slate-50/50 space-y-4">
        {messages.map((msg) => (
          <div 
            key={msg.id}
            className={`flex items-start gap-2.5 ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}
          >
            {msg.role === 'model' && (
              <div className="h-7 w-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0 mt-0.5">
                <Bot className="h-4 w-4" />
              </div>
            )}

            <div className={`max-w-[85%] rounded-2xl px-4 py-3 text-xs shadow-sm ${
              msg.role === 'user'
                ? 'bg-brand-500 text-white rounded-tr-none'
                : 'bg-white text-slate-800 border border-slate-100 rounded-tl-none leading-relaxed'
            }`}>
              {/* Simple split for markdown and newline simulation */}
              <div className="space-y-1">
                {msg.text.split('\n').map((line, index) => {
                  // Basic formatting for bullet points or lists in responses
                  if (line.trim().startsWith('-') || line.trim().startsWith('*')) {
                    return (
                      <div key={index} className="pl-3.5 relative text-slate-600">
                        <span className="absolute left-1 top-1.5 h-1 w-1 rounded-full bg-brand-500"></span>
                        {line.replace(/^[-*]\s*/, '')}
                      </div>
                    );
                  }
                  
                  // Style bold words manually inside paragraph for quality look
                  // Simple replacement of '**' tags
                  const renderedLine = line.includes('**') ? (
                    <span>
                      {line.split('**').map((part, i) => i % 2 === 1 ? <strong key={i} className="font-bold text-slate-900">{part}</strong> : part)}
                    </span>
                  ) : line;

                  return <p key={index}>{renderedLine || <span className="block h-1"></span>}</p>;
                })}
              </div>
              <span className={`block text-right text-[9px] mt-1.5 font-mono ${
                msg.role === 'user' ? 'text-brand-250' : 'text-slate-400'
              }`}>
                {msg.timestamp}
              </span>
            </div>

            {msg.role === 'user' && (
              <div className="h-7 w-7 rounded-full bg-slate-200 text-slate-600 flex items-center justify-center shrink-0 mt-0.5">
                <User className="h-4 w-4" />
              </div>
            )}
          </div>
        ))}

        {isTyping && (
          <div className="flex items-start gap-2.5 justify-start">
            <div className="h-7 w-7 rounded-full bg-slate-100 text-slate-700 flex items-center justify-center shrink-0">
              <Bot className="h-4 w-4" />
            </div>
            <div className="bg-white border border-slate-150 rounded-2xl rounded-tl-none px-4 py-3 text-xs shadow-sm">
              <div className="flex gap-1 items-center py-1">
                <span className="h-1.8 w-1.8 rounded-full bg-brand-400 animate-bounce"></span>
                <span className="h-1.8 w-1.8 rounded-full bg-brand-500 animate-bounce delay-100"></span>
                <span className="h-1.8 w-1.8 rounded-full bg-brand-600 animate-bounce delay-200"></span>
              </div>
            </div>
          </div>
        )}

        <div ref={bottomRef} />
      </div>

      {/* Suggested chips footer */}
      {messages.length === 1 && (
        <div className="px-5 py-3 border-t border-slate-150 bg-white shrink-0">
          <p className="text-4xs font-mono font-bold text-slate-400 uppercase tracking-widest mb-2 flex items-center gap-1">
            <HelpCircle className="h-3.5 w-3.5 text-brand-500" />
            <span>Frequently Consulted Questions</span>
          </p>
          <div className="flex gap-1.5 flex-wrap">
            {RECOMMENDED_PROMPTS.map((prompt, idx) => (
              <button
                key={idx}
                type="button"
                onClick={() => handleSendMessage(prompt)}
                className="text-3xs text-slate-650 bg-slate-50 border border-slate-200 rounded-lg px-2.5 py-1.5 hover:bg-brand-50 hover:text-brand-700 hover:border-brand-200 transition-colors text-left cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>
        </div>
      )}

      {/* Typing box */}
      <div className="px-5 py-4 border-t border-slate-150 bg-white shrink-0">
        <form 
          onSubmit={(e) => {
            e.preventDefault();
            handleSendMessage(inputText);
          }}
          className="flex gap-2"
        >
          <input
            type="text"
            value={inputText}
            disabled={isTyping}
            onChange={(e) => setInputText(e.target.value)}
            placeholder="Ask AI Dental Assistant or request prices..."
            className="flex-grow rounded-xl border border-slate-200 bg-white px-4 py-2.8 text-xs text-slate-800 placeholder-slate-400 focus:border-brand-500 focus:outline-none focus:ring-1 focus:ring-brand-500"
          />
          <button
            type="submit"
            disabled={isTyping || !inputText.trim()}
            className="rounded-xl bg-brand-500 p-2.8 text-white shadow-sm hover:bg-brand-600 transition-colors disabled:opacity-50 cursor-pointer"
          >
            <Send className="h-4 w-4" />
          </button>
        </form>
      </div>

    </div>
  );
}
