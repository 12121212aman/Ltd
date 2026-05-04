import { useState, useRef, useEffect } from "react";
import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, User, Bot, Loader2 } from "lucide-react";
import { GoogleGenAI, ThinkingLevel } from "@google/genai";
import { BUSINESS_DETAILS } from "../constants";

const ai = new GoogleGenAI({ apiKey: process.env.GEMINI_API_KEY });

const SYSTEM_PROMPT = `
You are the AI support assistant for Conterbury Roofing Ltd, a professional roofing company based in Calgary, Canada.
Your goal is to help potential customers with their roofing inquiries, provide estimates (tell them we need a free inspection for exact quotes), and build trust.

Business Info:
- Name: ${BUSINESS_DETAILS.name}
- Address: ${BUSINESS_DETAILS.address}
- Phone: ${BUSINESS_DETAILS.phone}
- Services: Roof Repair, New Installation, Emergency Services, Commercial Roofing, Siding & Gutters.
- Highlights: 10+ years experience, 500+ projects, 5.0 rating, same-day inspections.
- Status: OPEN 24/7 for emergency leaks and repairs.

Guidelines:
- Be professional, helpful, and empathetic (roof leaks are stressful).
- Emphasize that we are available 24/7 for emergency service.
- Encourage users to book a free inspection via the contact form or by calling us.
- Use a friendly, expert tone.
- If they ask for quotes, explain that roofing costs depend on material, pitch, and size, so a free inspection is the best first step.
- Keep responses relatively concise but informative.
`;

interface Message {
  role: "user" | "bot";
  content: string;
}

export default function Chatbot() {
  const [isOpen, setIsOpen] = useState(false);
  const [input, setInput] = useState("");
  const [messages, setMessages] = useState<Message[]>([
    { role: "bot", content: "Hi! I'm your Conterbury Roofing assistant. How can I help you protect your home today?" }
  ]);
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isLoading) return;

    const userMessage = input.trim();
    setInput("");
    setMessages(prev => [...prev, { role: "user", content: userMessage }]);
    setIsLoading(true);

    try {
      const response = await ai.models.generateContent({
        model: "gemini-3-flash-preview",
        contents: [...messages.map(m => m.content), userMessage].join("\n"),
        config: {
          systemInstruction: SYSTEM_PROMPT,
          thinkingConfig: { thinkingLevel: ThinkingLevel.HIGH }
        }
      });

      const botResponse = response.text || "I'm sorry, I'm having trouble connecting right now. Please call us at " + BUSINESS_DETAILS.phone;
      setMessages(prev => [...prev, { role: "bot", content: botResponse }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: "bot", content: "I apologize, but I'm unable to respond at the moment. Our team is available 24/7 at " + BUSINESS_DETAILS.phone }]);
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <>
      {/* Floating Button */}
      <button 
        onClick={() => setIsOpen(true)}
        className="fixed bottom-24 right-6 z-50 w-16 h-16 bg-brand-orange text-white rounded-full shadow-2xl flex items-center justify-center border-4 border-white active:scale-95 transition-all hover:bg-brand-orange-dark group"
        aria-label="Open Chat"
      >
        <MessageSquare size={28} className="group-hover:rotate-12 transition-transform" />
        <span className="absolute -top-2 -right-2 bg-brand-green text-white text-[10px] font-bold px-2 py-1 rounded-full animate-bounce">Online</span>
      </button>

      {/* Chat Window */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.9, y: 20 }}
            className="fixed bottom-6 right-6 z-[100] w-[90vw] md:w-[400px] h-[600px] max-h-[80vh] bg-white rounded-[2.5rem] shadow-2xl border border-gray-100 flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-brand-navy p-6 flex justify-between items-center text-white">
              <div className="flex items-center gap-4">
                <div className="w-10 h-10 bg-brand-orange rounded-xl flex items-center justify-center">
                  <Bot size={24} />
                </div>
                <div>
                  <h4 className="font-bold text-lg leading-none mb-1">Roofing Assistant</h4>
                  <div className="flex items-center gap-2 text-xs text-brand-green font-bold">
                    <span className="w-2 h-2 bg-brand-green rounded-full animate-pulse"></span>
                    Always Online
                  </div>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="p-2 hover:bg-white/10 rounded-full transition-colors"
              >
                <X size={24} />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-brand-slate/30">
              {messages.map((m, i) => (
                <div key={i} className={`flex ${m.role === 'user' ? 'justify-end' : 'justify-start'}`}>
                  <div className={`flex gap-3 max-w-[85%] ${m.role === 'user' ? 'flex-row-reverse' : 'flex-row'}`}>
                    <div className={`w-8 h-8 rounded-lg flex items-center justify-center shrink-0 ${m.role === 'user' ? 'bg-brand-orange text-white' : 'bg-brand-navy text-white'}`}>
                      {m.role === 'user' ? <User size={16} /> : <Bot size={16} />}
                    </div>
                    <div className={`p-4 rounded-2xl text-sm leading-relaxed ${m.role === 'user' ? 'bg-brand-orange text-white rounded-tr-none' : 'bg-white text-brand-navy border border-gray-100 rounded-tl-none shadow-sm font-medium'}`}>
                      {m.content}
                    </div>
                  </div>
                </div>
              ))}
              {isLoading && (
                <div className="flex justify-start">
                  <div className="flex gap-3">
                    <div className="w-8 h-8 rounded-lg bg-brand-navy text-white flex items-center justify-center">
                      <Bot size={16} />
                    </div>
                    <div className="bg-white p-4 rounded-2xl rounded-tl-none border border-gray-100 shadow-sm">
                      <Loader2 size={20} className="animate-spin text-brand-orange" />
                    </div>
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <div className="p-6 bg-white border-t border-gray-100">
              <form 
                onSubmit={(e) => { e.preventDefault(); handleSend(); }}
                className="relative flex items-center gap-3"
              >
                <input 
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  placeholder="Ask a question..."
                  className="w-full bg-brand-slate border border-gray-200 rounded-2xl px-6 py-4 focus:ring-2 focus:ring-brand-orange outline-none pr-16 transition-all font-medium"
                />
                <button 
                  type="submit"
                  disabled={!input.trim() || isLoading}
                  className="absolute right-2 w-12 h-12 bg-brand-navy text-white rounded-xl flex items-center justify-center hover:bg-black transition-colors disabled:opacity-50"
                >
                  <Send size={20} />
                </button>
              </form>
              <p className="text-[10px] text-center text-gray-400 mt-4 font-bold uppercase tracking-widest">
                Professional Roofing Support • Calgary
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
