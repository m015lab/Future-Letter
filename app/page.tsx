"use client";

import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Send, Clock, Mail, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const [content, setContent] = useState('');
  const [futureDate, setFutureDate] = useState('');
  const [recipient, setRecipient] = useState('');
  const [isSubmitted, setIsSubmitted] = useState(false);
  const [minDate, setMinDate] = useState('');

  useEffect(() => {
    const tomorrow = new Date();
    tomorrow.setDate(tomorrow.getDate() + 1);
    setMinDate(tomorrow.toISOString().split('T')[0]);
  }, []);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!content || !futureDate) return;
    
    // In a real app, this would be an API call
    console.log("Saving letter:", { content, futureDate, recipient });
    
    setIsSubmitted(true);
  };

  return (
    <div className="min-h-screen flex flex-col font-sans overflow-hidden bg-[#F9F8F6] text-[#2C2C2C] selection:bg-[#E5E1DA] selection:text-[#1A1A1A]">
      {/* Header */}
      <header className="flex items-center justify-between px-6 md:px-12 py-8 border-b border-[#E5E1DA]">
        <div className="flex items-center space-x-4">
          <Mail className="w-5 h-5 text-[#8C8273]" />
          <span className="tracking-[0.3em] uppercase text-[10px] font-bold text-[#8C8273]">
            Time Capsule
          </span>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto flex items-center justify-center px-6 py-10 md:px-12">
        <div className="max-w-4xl w-full">
          <AnimatePresence mode="wait">
            {!isSubmitted ? (
              <motion.div
                key="compose-form"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col gap-10"
              >
                {/* Title */}
                <div className="space-y-6 text-center">
                  <motion.h1 
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 1 }}
                    className="text-5xl md:text-7xl font-serif italic text-[#1A1A1A] leading-tight"
                  >
                    未来回信
                  </motion.h1>
                  <motion.p 
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 0.4, duration: 1 }}
                    className="text-[#6B6B6B] text-base md:text-lg max-w-lg mx-auto font-light leading-relaxed"
                  >
                    寄给未来的自己。在时间的长河中，留下今天的印记。
                  </motion.p>
                </div>

                {/* Form */}
                <motion.form 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.5, duration: 0.8 }}
                  onSubmit={handleSubmit} 
                  className="bg-white p-8 md:p-10 rounded-2xl shadow-sm border border-[#F0EDE8] flex flex-col gap-6"
                >
                  <div className="hidden" />
                  
                  <div className="flex flex-col gap-2">
                    <label className="text-[10px] font-bold uppercase tracking-widest text-[#A19A91] pl-1">内容</label>
                    <textarea
                      value={content}
                      onChange={(e) => setContent(e.target.value)}
                      placeholder="写下你现在的疑惑、期盼，或是想对未来的自己说的话..."
                      className="w-full bg-[#F9F8F6] border border-[#E5E1DA] rounded-xl p-5 min-h-[200px] text-[#2C2C2C] placeholder:text-[#A19A91] focus:outline-none focus:ring-1 focus:ring-[#8B9A96] focus:border-[#8B9A96] transition-all resize-none font-serif text-base md:text-lg italic leading-relaxed"
                      required
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                     <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#A19A91] pl-1">收信日期</label>
                      <div className="relative">
                        <Clock className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-[#A19A91]" />
                        <input
                          type="date"
                          value={futureDate}
                          min={minDate}
                          onChange={(e) => setFutureDate(e.target.value)}
                          className="w-full bg-[#F9F8F6] border border-[#E5E1DA] rounded-xl py-3 pl-12 pr-4 text-[#2C2C2C] focus:outline-none focus:ring-1 focus:ring-[#8B9A96] focus:border-[#8B9A96] transition-all"
                          required
                        />
                      </div>
                    </div>
                    
                    <div className="flex flex-col gap-2">
                      <label className="text-[10px] font-bold uppercase tracking-widest text-[#A19A91] pl-1">称呼 (可选)</label>
                      <input
                        type="text"
                        value={recipient}
                        onChange={(e) => setRecipient(e.target.value)}
                        placeholder="未来的我"
                        className="w-full bg-[#F9F8F6] border border-[#E5E1DA] rounded-xl py-3 px-5 text-[#2C2C2C] placeholder:text-[#D4CFC7] focus:outline-none focus:ring-1 focus:ring-[#8B9A96] focus:border-[#8B9A96] transition-all"
                      />
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="mt-4 self-center md:self-end bg-[#1A1A1A] hover:bg-black text-white px-8 py-3 flex items-center gap-3 transition-all duration-300 group rounded-full text-xs uppercase tracking-[0.2em]"
                  >
                    <span className="font-medium">封存信件</span>
                    <Send className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                  </button>
                </motion.form>
              </motion.div>
            ) : (
              <motion.div
                key="success-message"
                initial={{ opacity: 0, scale: 0.9, y: 20 }}
                animate={{ opacity: 1, scale: 1, y: 0 }}
                transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center justify-center text-center gap-6 py-16 min-h-[400px] bg-white rounded-2xl shadow-sm border border-[#F0EDE8]"
              >
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", stiffness: 200, damping: 20, delay: 0.2 }}
                  className="w-20 h-20 rounded-full bg-[#F9F8F6] border border-[#E5E1DA] flex items-center justify-center relative"
                >
                  <div className="absolute inset-0 rounded-full animate-ping opacity-30 border border-[#8B9A96]"></div>
                  <CheckCircle2 className="w-8 h-8 text-[#8B9A96]" />
                </motion.div>
                
                <div className="space-y-4">
                  <h2 className="font-serif italic text-3xl md:text-4xl text-[#1A1A1A]">信件已封存</h2>
                  <p className="text-[#6B6B6B] text-sm md:text-base max-w-sm mx-auto font-light leading-relaxed">
                    在 <span className="text-[#1A1A1A] font-medium border-b border-[#E5E1DA] pb-1">{futureDate}</span> 那一天，记得回来查收。祝你一切安好。
                  </p>
                </div>

                <motion.button
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => {
                    setIsSubmitted(false);
                    setContent('');
                    setFutureDate('');
                  }}
                  className="px-8 py-3 mt-4 rounded-full border border-[#E5E1DA] text-[#5E5E5E] hover:text-[#1A1A1A] hover:border-[#8B9A96] transition-all text-[10px] tracking-widest uppercase outline-none"
                >
                  再写一封
                </motion.button>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </main>

      {/* Footer */}
      <footer className="w-full py-6 md:py-8 text-center border-t border-[#E5E1DA]">
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 1 }}
          className="text-[10px] tracking-[0.2em] text-[#A19A91] uppercase"
        >
          © {new Date().getFullYear()} <span className="text-[#8C8273] px-1 font-bold">团岛科技</span> 出品
        </motion.p>
      </footer>
    </div>
  );
}
