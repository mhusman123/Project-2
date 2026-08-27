import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MessageSquare, X, Send, Sparkles, Heart, MessageCircle } from 'lucide-react';
import { CHATBOT_KNOWLEDGE_BASE } from '../../data/faqsData';
import type { ChatMessage } from '../../types';

export const ChatbotWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [inputText, setInputText] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement | null>(null);

  const initialMessages: ChatMessage[] = [
    {
      id: 'm-1',
      sender: 'bot',
      text: "Welcome to Handmade Treasures! I am Noor, your gift guide. How can I help you make your special moment memorable?",
      timestamp: 'Just now',
      quickReplies: [
        'Delivery times & areas',
        'Custom Order Process',
        'Payment methods',
        '8 Product Categories',
        'Sukkur studio pickup',
        'Price ranges'
      ]
    }
  ];

  const [messages, setMessages] = useState<ChatMessage[]>(initialMessages);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen, isTyping]);

  const handleSendMessage = (textToSend: string) => {
    if (!textToSend.trim()) return;

    const userMsg: ChatMessage = {
      id: `u-${Date.now()}`,
      sender: 'user',
      text: textToSend.trim(),
      timestamp: 'Just now'
    };

    setMessages((prev) => [...prev, userMsg]);
    setInputText('');
    setIsTyping(true);

    // Smart NLP / Keyword Matching
    setTimeout(() => {
      const lower = textToSend.toLowerCase();
      let matched = CHATBOT_KNOWLEDGE_BASE.find((entry) =>
        entry.keywords.some((kw) => lower.includes(kw))
      );

      let botReply: ChatMessage;

      if (matched) {
        botReply = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: matched.response,
          timestamp: 'Just now',
          showWhatsAppCTA: matched.showWhatsAppCTA,
          whatsappCustomText: matched.whatsappCustomText,
          quickReplies: ['Custom Orders', 'Delivery Info', 'Payment Methods']
        };
      } else if (lower.includes('hello') || lower.includes('hi') || lower.includes('salam')) {
        botReply = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: "Hello! You can ask me anything about our handmade bouquets, hampers, scrapbooks, magazines, prices, or Sukkur/Pakistan delivery.",
          timestamp: 'Just now',
          quickReplies: ['8 Product Categories', 'Pricing Ranges', 'Delivery Info']
        };
      } else {
        // Fallback to WhatsApp Human Team
        botReply = {
          id: `b-${Date.now()}`,
          sender: 'bot',
          text: "I'll connect you directly with our artisan team on WhatsApp so we can discuss the exact details for you.",
          timestamp: 'Just now',
          showWhatsAppCTA: true,
          whatsappCustomText: `Hi! I have a question about: "${textToSend.slice(0, 40)}..."`,
          quickReplies: ['Delivery Info', 'Payment Methods', 'Sukkur Pickup']
        };
      }

      setIsTyping(false);
      setMessages((prev) => [...prev, botReply]);
    }, 700);
  };

  return (
    <>
      {/* Floating Chat Bubble Button on Left */}
      <div className="fixed bottom-[72px] sm:bottom-7 left-3 sm:left-7 z-50 font-sans pointer-events-auto">
        <motion.button
          whileHover={{ scale: 1.08 }}
          whileTap={{ scale: 0.94 }}
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-12 h-12 sm:w-15 sm:h-15 rounded-full bg-gradient-to-tr from-blush-400 via-rosegold to-deeprose text-white flex items-center justify-center shadow-xl hover:shadow-2xl border-2 border-white dark:border-darkbg-border focus:outline-none group shrink-0"
          aria-label="Open Gift Assistant"
        >
          {isOpen ? (
            <X className="w-5 h-5 sm:w-6 sm:h-6" />
          ) : (
            <>
              <MessageSquare className="w-5 h-5 sm:w-6 sm:h-6 group-hover:rotate-6 transition-transform" />
              <Sparkles className="w-3 h-3 sm:w-3.5 sm:h-3.5 text-yellow-200 absolute top-1.5 right-1.5 animate-bounce" />
            </>
          )}

          {/* Badge */}
          {!isOpen && (
            <span className="absolute -top-1 -right-1 w-3 h-3 sm:w-3.5 sm:h-3.5 bg-wagreen border-2 border-white rounded-full" />
          )}
        </motion.button>
      </div>

      {/* Interactive Chatbot Modal Panel */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.9 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            className="fixed bottom-[130px] sm:bottom-26 left-3 sm:left-7 z-50 w-[calc(100vw-24px)] sm:w-96 max-h-[520px] bg-cream dark:bg-darkbg-card rounded-3xl shadow-2xl border border-blush-200/90 dark:border-darkbg-border overflow-hidden flex flex-col font-sans transition-colors"
          >
            {/* Chatbot Header */}
            <div className="p-4 bg-gradient-to-r from-blush-300 via-rosegold-dark to-deeprose text-white flex items-center justify-between shadow-sm">
              <div className="flex items-center gap-3">
                <div className="relative">
                  <div className="w-10 h-10 rounded-full bg-white/20 backdrop-blur-md flex items-center justify-center text-white border border-white/30">
                    <Heart className="w-5 h-5 text-blush-100 fill-blush-200" />
                  </div>
                  <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-wagreen border-2 border-white rounded-full" />
                </div>
                <div>
                  <h4 className="font-extrabold text-sm leading-tight">Noor · Gift Assistant</h4>
                  <p className="text-[11px] text-blush-100 flex items-center gap-1 font-medium">
                    <span>Handmade Treasures</span>
                    <span>· Sukkur</span>
                  </p>
                </div>
              </div>

              <button
                onClick={() => setIsOpen(false)}
                className="p-1.5 rounded-full bg-white/15 hover:bg-white/25 text-white transition-colors"
                aria-label="Close chat"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Chat Messages Body */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3.5 max-h-80 bg-gradient-to-b from-cream to-white/70 dark:from-darkbg-card dark:to-darkbg-paper">
              {messages.map((msg) => (
                <div
                  key={msg.id}
                  className={`flex flex-col ${msg.sender === 'user' ? 'items-end' : 'items-start'}`}
                >
                  <div
                    className={`max-w-[85%] p-3 rounded-2xl text-xs leading-relaxed ${
                      msg.sender === 'user'
                        ? 'bg-deeprose text-white rounded-br-xs shadow-xs font-medium'
                        : 'bg-white dark:bg-darkbg-paper text-charcoal dark:text-darkbg-text border border-blush-200 dark:border-darkbg-border rounded-bl-xs shadow-xs font-normal'
                    }`}
                  >
                    {msg.text}

                    {/* WhatsApp CTA Button inside Bot Message */}
                    {msg.showWhatsAppCTA && (
                      <div className="mt-2.5 pt-2 border-t border-blush-100 dark:border-darkbg-border">
                        <a
                          href={`https://wa.me/923048844719?text=${encodeURIComponent(
                            msg.whatsappCustomText || "Hi Handmade Treasures! I'd like to chat with your team."
                          )}`}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-wagreen hover:bg-wagreen-dark text-white font-bold text-[11px] shadow-xs transition-colors"
                        >
                          <MessageCircle className="w-3.5 h-3.5 fill-white" />
                          <span>Chat on WhatsApp</span>
                        </a>
                      </div>
                    )}
                  </div>

                  {/* Quick Reply Chips if provided */}
                  {msg.quickReplies && msg.quickReplies.length > 0 && (
                    <div className="flex flex-wrap gap-1.5 mt-2 max-w-[95%]">
                      {msg.quickReplies.map((chip, idx) => (
                        <button
                          key={idx}
                          onClick={() => handleSendMessage(chip)}
                          className="text-[11px] font-semibold px-2.5 py-1 rounded-full bg-blush-100 dark:bg-darkbg-paper hover:bg-deeprose dark:hover:bg-deeprose hover:text-white dark:hover:text-white text-charcoal dark:text-darkbg-text border border-blush-200 dark:border-darkbg-border transition-all text-left shadow-xs"
                        >
                          {chip}
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}

              {/* Typing Animation */}
              {isTyping && (
                <div className="flex items-center gap-1.5 p-3 rounded-2xl bg-white dark:bg-darkbg-paper border border-blush-200 dark:border-darkbg-border w-16 shadow-xs">
                  <span className="w-2 h-2 rounded-full bg-deeprose animate-bounce" />
                  <span className="w-2 h-2 rounded-full bg-deeprose animate-bounce [animation-delay:0.2s]" />
                  <span className="w-2 h-2 rounded-full bg-deeprose animate-bounce [animation-delay:0.4s]" />
                </div>
              )}

              <div ref={messagesEndRef} />
            </div>

            {/* Input Bar */}
            <div className="p-3 bg-white dark:bg-darkbg-paper border-t border-blush-200 dark:border-darkbg-border flex items-center gap-2">
              <input
                type="text"
                value={inputText}
                onChange={(e) => setInputText(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === 'Enter') handleSendMessage(inputText);
                }}
                placeholder="Ask about gifts, delivery, prices..."
                className="flex-1 text-xs px-3.5 py-2.5 rounded-2xl bg-cream dark:bg-darkbg-card border border-blush-200 dark:border-darkbg-border text-charcoal dark:text-darkbg-text placeholder:text-charcoal-light dark:placeholder:text-darkbg-muted focus:outline-none focus:ring-2 focus:ring-deeprose/40 font-medium"
              />
              <button
                onClick={() => handleSendMessage(inputText)}
                disabled={!inputText.trim()}
                className="p-2.5 rounded-2xl bg-deeprose text-white hover:bg-deeprose-hover disabled:opacity-40 disabled:cursor-not-allowed transition-colors shadow-xs"
                aria-label="Send message"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
};
