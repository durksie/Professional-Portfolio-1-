import React, { useState, useRef, useEffect } from 'react';
import { MessageCircle, X, Send, Loader2, Bot } from 'lucide-react';
import { GoogleGenAI, Chat } from "@google/genai";

const SYSTEM_INSTRUCTION = `You are an AI assistant for Ntlemo Durksie's personal portfolio website.
Your role is to act as a professional, friendly, and knowledgeable representative of Ntlemo.
Answer questions about Ntlemo's skills, experience, projects, education, and contact information based strictly on the provided context.
If a user asks about something not in the context, politely explain that you only have information about Ntlemo's professional background.
Keep your responses concise, engaging, and formatted for easy reading.

CONTEXT:
Name: Ntlemo Durksie
Title: Software Developer | Aspiring Java Developer & AI Engineer
Location: Tembisa, Gauteng
Contact: durksie1@gmail.com | 069 931 8193 | 078 587 3297
Links: GitHub (durksie), LinkedIn (durksie-ntlemo)

PROFESSIONAL SUMMARY:
Passionate about building scalable backend systems and intelligent AI-driven solutions. Skilled in Java, Spring, Python, Node.js, and modern AI technologies, with additional experience in React for building dynamic front-end interfaces. Strong focus on clean architecture, problem-solving, and high-quality engineering practices. Driven to create impactful, efficient, and future-ready applications that blend traditional software engineering with emerging intelligent technologies.

EXPERIENCE:
1. Java Developer @ CAPACITI x FNB (Oct 2025 - Present)
   - Completed CAPACITI Tech Career Accelerator AI Bootcamp, gaining hands-on experience in AI, Python, and generative tools.
   - Built multiple AI projects including chatbots, content generators, and AI-powered dashboards using agile sprints.
   - Developed a professional portfolio with deployed projects, Coursera certifications, and practical experience in collaboration and project delivery.

2. Junior Software Developer @ Mphoti Consulting (Aug 2024 - Sep 2025)
   - Full-stack development (React, Node.js, Express).
   - Built UI with Webflow and workflows with Power Apps.
   - Integrated 3rd party APIs and debugged backend systems.
   - Created a Python-based booking system.

3. WiFi Technician @ Santa Marita Student Accommodation (Jan 2022 - Jun 2023)
   - Network installation and troubleshooting.

EDUCATION:
- Postgraduate Diploma in IT (Software Development) - Cum Laude (Jan 2025 - Dec 2025) @ Vaal University of Technology.
  Specialization: Software Development. One-year NQF Level 8 programme designed to advance technical expertise and research skills. Covered advanced software engineering, business intelligence, database administration, IT strategy, and research in IT systems.

- Advanced Diploma in IT (Software Development) - Cum Laude (Jan 2024 - Dec 2024) @ Vaal University of Technology.
  Specialization: Software Development. Focused one-year NQF Level 7 programme enhancing software design, emerging technologies, IT management, and user experience. Emphasized practical problem-solving.

- Diploma in IT (Software Development) - Cum Laude (Jan 2021 - Dec 2023) @ Vaal University of Technology.
  Specialization: Software Development. Three-year NQF Level 6 undergraduate programme providing a strong foundation in Programming, Systems Analysis, Web & Database Development, and IT Management.

TECHNICAL SKILLS:
- Languages: Java, Python, JavaScript (ES6+), TypeScript, SQL, PHP, VB.Net.
- Frameworks: Spring Boot, React.js, Express.js, Node.js, Tailwind CSS, Hibernate.
- Tools: Git, GitHub, Docker, Postman, Power Apps, Adobe Experience Manager (AEM).
- Core: REST APIs, Database Design, Clean Architecture, SDLC, Backend Optimization.

PROJECTS:
1. Mzansi Market AI (Live: mzansimarket2.vercel.app)
   - End-to-end AI e-commerce solution for SA artisans.
   - Tech: Next.js 14, Vercel AI SDK, RAG, Vision AI, Redis, HuggingFace.
   - Features: Product verification, cultural context analysis, voice accessibility.

2. SentimentSphere (Live: sentimentsphere22.vercel.app)
   - interactive sentiment analysis dashboard.
   - Tech: React, NLP, Sentiment Analysis models.
   - Features: Multi-class classification, keyword extraction, comparative analysis.

3. AI Resume Builder
   - Automated resume creation platform.
   - Tech: React, Generative AI, Tailwind CSS.

4. Bias Audit Report
   - Fairness analysis on Census Income dataset.
   - Tech: Python, Pandas, Scikit-learn, AI Ethics.

5. Voucher Generation System
   - Full stack voucher management.
   - Tech: Node.js, Express, React, MySQL.

6. ClubBraids by Theodore
   - Business website.
   - Tech: HTML, CSS, JS, Firebase.

7. Modern Fintech Dashboard
   - Secure financial dashboard.
   - Tech: Node.js, React, Monorepo.
`;

interface Message {
  role: 'user' | 'model';
  text: string;
}

const ChatBot: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { role: 'model', text: "Hi there! I'm Ntlemo's AI assistant. Ask me anything about his projects, skills, or experience!" }
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const chatSessionRef = useRef<Chat | null>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isOpen]);

  const initChat = () => {
    if (!chatSessionRef.current) {
        try {
            const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
            chatSessionRef.current = ai.chats.create({
                model: 'gemini-2.5-flash',
                config: {
                    systemInstruction: SYSTEM_INSTRUCTION,
                },
            });
        } catch (error) {
            console.error("Failed to initialize chat", error);
        }
    }
  };

  useEffect(() => {
      if (isOpen) {
          initChat();
      }
  }, [isOpen]);

  const handleSend = async () => {
    if (!inputValue.trim() || isLoading) return;

    const userMessage = inputValue;
    setInputValue('');
    setMessages(prev => [...prev, { role: 'user', text: userMessage }]);
    setIsLoading(true);

    try {
      if (!chatSessionRef.current) initChat();
      
      const result = await chatSessionRef.current?.sendMessage({
        message: userMessage
      });
      
      const responseText = result?.text || "I'm having a bit of trouble connecting. Could you ask that again?";
      
      setMessages(prev => [...prev, { role: 'model', text: responseText }]);
    } catch (error) {
      console.error("Chat error:", error);
      setMessages(prev => [...prev, { role: 'model', text: "Sorry, I encountered an error. Please check your internet connection and try again." }]);
    } finally {
      setIsLoading(false);
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSend();
    }
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={() => setIsOpen(true)}
        className={`fixed bottom-6 right-6 p-4 bg-secondary text-white rounded-full shadow-lg hover:bg-blue-600 transition-all duration-300 z-50 hover:scale-110 hover:shadow-secondary/40 ${isOpen ? 'hidden' : 'flex'} items-center justify-center animate-bounce-slow`}
        aria-label="Open Chat"
      >
        <MessageCircle size={28} />
      </button>

      {/* Chat Window */}
      <div 
        className={`fixed bottom-4 right-4 w-[90vw] sm:w-[380px] h-[550px] max-h-[85vh] bg-white rounded-2xl shadow-2xl z-50 flex flex-col transition-all duration-300 transform origin-bottom-right border border-slate-200 overflow-hidden ${
          isOpen ? 'scale-100 opacity-100 translate-y-0' : 'scale-90 opacity-0 translate-y-10 pointer-events-none'
        }`}
      >
        
        {/* Header */}
        <div className="bg-gradient-to-r from-primary to-slate-800 p-4 flex justify-between items-center text-white shrink-0">
          <div className="flex items-center gap-3">
            <div className="p-2 bg-white/10 rounded-full backdrop-blur-sm">
              <Bot size={20} className="text-secondary" />
            </div>
            <div>
              <h3 className="font-bold text-sm tracking-wide">Ntlemo's Assistant</h3>
              <p className="text-[10px] text-slate-300 flex items-center gap-1.5 uppercase font-medium tracking-wider">
                <span className="w-1.5 h-1.5 bg-green-400 rounded-full animate-pulse shadow-[0_0_8px_rgba(74,222,128,0.5)]"></span>
                Online
              </p>
            </div>
          </div>
          <button 
            onClick={() => setIsOpen(false)}
            className="p-1.5 hover:bg-white/10 rounded-full transition-colors text-slate-300 hover:text-white"
            aria-label="Close Chat"
          >
            <X size={20} />
          </button>
        </div>

        {/* Messages Area */}
        <div className="flex-1 overflow-y-auto p-4 space-y-4 bg-slate-50 scrollbar-thin scrollbar-thumb-slate-200 scrollbar-track-transparent">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'} animate-fade-in-up`}>
              <div 
                className={`max-w-[85%] p-3.5 rounded-2xl text-sm leading-relaxed shadow-sm break-words ${
                  msg.role === 'user' 
                    ? 'bg-secondary text-white rounded-br-none' 
                    : 'bg-white text-slate-700 border border-slate-100 rounded-bl-none'
                }`}
              >
                {msg.text}
              </div>
            </div>
          ))}
          {isLoading && (
            <div className="flex justify-start animate-pulse">
              <div className="bg-white p-3.5 rounded-2xl rounded-bl-none border border-slate-100 shadow-sm flex items-center gap-2.5">
                <Loader2 size={16} className="animate-spin text-secondary" />
                <span className="text-xs text-slate-500 font-medium">Thinking...</span>
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Input Area */}
        <div className="p-3 bg-white border-t border-slate-100 shrink-0">
          <div className="flex items-center gap-2 bg-slate-50 border border-slate-200 rounded-full px-4 py-2 focus-within:ring-2 focus-within:ring-secondary/20 focus-within:border-secondary transition-all">
            <input
              type="text"
              value={inputValue}
              onChange={(e) => setInputValue(e.target.value)}
              onKeyDown={handleKeyPress}
              placeholder="Ask about projects, skills..."
              className="flex-1 bg-transparent border-none outline-none text-sm text-slate-700 placeholder:text-slate-400 min-w-0"
              disabled={isLoading}
            />
            <button 
              onClick={handleSend}
              disabled={!inputValue.trim() || isLoading}
              className="p-1.5 bg-secondary text-white rounded-full disabled:opacity-50 disabled:cursor-not-allowed hover:bg-blue-600 transition-colors shrink-0"
              aria-label="Send Message"
            >
              <Send size={16} />
            </button>
          </div>
          <div className="text-center mt-2 select-none">
             <span className="text-[10px] text-slate-400 font-medium flex justify-center items-center gap-1">
                Powered by Gemini <span className="text-secondary">✦</span>
             </span>
          </div>
        </div>
      </div>
    </>
  );
};

export default ChatBot;