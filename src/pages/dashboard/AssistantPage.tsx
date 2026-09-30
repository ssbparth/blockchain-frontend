import React, { useState, useRef, useEffect } from 'react';
import { Send, Bot, User, Loader2 } from 'lucide-react';
import axios from 'axios';

export const AssistantPage = () => {
  const [messages, setMessages] = useState<{role: 'user' | 'assistant', text: string}[]>([
    { role: 'assistant', text: "Hello! I am your Verichain AI Assistant. I can help you understand your identity, documents, assets, roles, and verification status. What would you like to know?" }
  ]);
  const [input, setInput] = useState('');
  const [loading, setLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setInput('');
    setMessages(prev => [...prev, { role: 'user', text: userMsg }]);
    setLoading(true);

    try {
      const payload = {
        messages: [
          ...messages.map(m => ({ role: m.role, content: m.text })),
          { role: 'user', content: userMsg }
        ]
      };
      const response = await axios.post('http://localhost:8000/ai/chat', payload);
      setMessages(prev => [...prev, { role: 'assistant', text: response.data.response }]);
    } catch (error) {
      setMessages(prev => [...prev, { role: 'assistant', text: "Error connecting to AI service. Please ensure the backend and Ollama are running." }]);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="h-full flex flex-col glass-card relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 right-0 w-64 h-64 bg-teal-400/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-64 h-64 bg-indigo-400/10 rounded-full blur-3xl pointer-events-none" />

      {/* Header */}
      <div className="p-6 border-b border-white/40 flex items-center gap-4 bg-white/40 backdrop-blur-md relative z-10">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-br from-slate-800 to-slate-900 flex items-center justify-center shadow-lg shadow-slate-900/20">
          <Bot className="w-6 h-6 text-teal-400" />
        </div>
        <div>
          <h2 className="text-xl font-bold text-slate-800">Verichain Intelligence</h2>
          <p className="text-xs font-semibold text-slate-500 uppercase tracking-wider">Powered by local AI</p>
        </div>
      </div>

      {/* Chat Area */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6 relative z-10">
        {messages.map((msg, i) => (
          <div key={i} className={`flex gap-4 max-w-[85%] ${msg.role === 'user' ? 'ml-auto flex-row-reverse' : ''}`}>
            <div className={`w-10 h-10 rounded-full flex items-center justify-center shrink-0 shadow-sm ${msg.role === 'user' ? 'bg-indigo-100 text-indigo-600' : 'bg-white border border-slate-100 text-teal-600'}`}>
              {msg.role === 'user' ? <User className="w-5 h-5" /> : <Bot className="w-5 h-5" />}
            </div>
            <div className={`p-4 rounded-2xl ${msg.role === 'user' ? 'bg-indigo-600 text-white rounded-tr-sm shadow-md' : 'bg-white/80 backdrop-blur-md text-slate-700 rounded-tl-sm shadow-sm border border-white'}`}>
              <p className="text-sm leading-relaxed whitespace-pre-wrap">{msg.text}</p>
            </div>
          </div>
        ))}
        {loading && (
          <div className="flex gap-4 max-w-[80%]">
            <div className="w-10 h-10 rounded-full bg-white border border-slate-100 text-teal-600 flex items-center justify-center shrink-0 shadow-sm">
              <Bot className="w-5 h-5" />
            </div>
            <div className="p-4 rounded-2xl bg-white/80 backdrop-blur-md text-slate-700 rounded-tl-sm shadow-sm border border-white flex items-center gap-2">
              <Loader2 className="w-4 h-4 animate-spin text-teal-500" />
              <span className="text-sm text-slate-400">Analyzing blockchain data...</span>
            </div>
          </div>
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input Area */}
      <div className="p-6 bg-white/40 backdrop-blur-md border-t border-white/40 relative z-10">
        
        {/* Suggested Chips */}
        <div className="flex gap-2 mb-4 overflow-x-auto pb-2 scrollbar-hide">
          {["Is my identity verified?", "Show my assets", "Explain my audit trail"].map((q, i) => (
            <button 
              key={i} 
              onClick={() => { setInput(q); }}
              className="whitespace-nowrap px-4 py-2 rounded-full bg-white/60 text-xs font-bold text-slate-600 hover:bg-white hover:text-indigo-600 transition-colors border border-slate-200/50"
            >
              {q}
            </button>
          ))}
        </div>

        <div className="relative flex items-center gap-4">
          <input
            type="text"
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && handleSend()}
            placeholder="Ask about your Verichain data..."
            className="flex-1 bg-white border border-slate-200 rounded-2xl px-6 py-4 text-sm outline-teal-500 shadow-sm"
          />
          <button
            onClick={handleSend}
            disabled={loading || !input.trim()}
            className="w-14 h-14 rounded-2xl bg-slate-900 text-white flex items-center justify-center shadow-lg shadow-slate-900/20 hover:bg-slate-800 disabled:opacity-50 transition-colors shrink-0"
          >
            <Send className="w-5 h-5 ml-1" />
          </button>
        </div>
      </div>
    </div>
  );
};
