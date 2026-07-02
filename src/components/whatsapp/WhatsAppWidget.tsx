"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { MessageCircle, X, Send, Mic } from "lucide-react";

type Msg = { id: number; from: "ai" | "user"; text: string };

const OPENING: Msg[] = [
  { id: 1, from: "ai", text: "Hey 👋 I'm Usman's AI assistant." },
  {
    id: 2,
    from: "ai",
    text: "Want to see how an AI agent could handle this for your business?",
  },
];

const SUGGESTIONS = [
  "Show me a voice AI demo",
  "What does automation cost?",
  "Book a discovery call",
];

const REPLIES: Record<string, string> = {
  "Show me a voice AI demo":
    "I'll have Usman send over a recorded call example — drop your WhatsApp number on the contact form and it'll land in your inbox.",
  "What does automation cost?":
    "Projects typically start around $600 for a single workflow, scaling up for multi-agent systems. Full pricing is in the Pricing section above.",
  "Book a discovery call":
    "Great — head to the Contact section and pick a time on the Calendly link. Usman will confirm within a few hours.",
};

export default function WhatsAppWidget() {
  const [openPanel, setOpenPanel] = useState(false);
  const [messages, setMessages] = useState<Msg[]>([]);
  const [typing, setTyping] = useState(false);
  const [revealed, setRevealed] = useState(0);
  const endRef = useRef<HTMLDivElement>(null);

  function runOpeningSequence() {
    setTyping(true);
    const t1 = setTimeout(() => {
      setMessages([OPENING[0]]);
      setTyping(false);
      const t2 = setTimeout(() => {
        setTyping(true);
        const t3 = setTimeout(() => {
          setMessages(OPENING);
          setTyping(false);
          setRevealed(2);
        }, 900);
        return () => clearTimeout(t3);
      }, 500);
      return () => clearTimeout(t2);
    }, 900);
    return () => clearTimeout(t1);
  }

  function handleToggle() {
    setOpenPanel((v) => {
      const next = !v;
      if (next && revealed === 0) {
        runOpeningSequence();
      }
      return next;
    });
  }

  useEffect(() => {
    endRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, typing]);

  function handleSuggestion(s: string) {
    setMessages((m) => [...m, { id: m.length + 1, from: "user", text: s }]);
    setTyping(true);
    setTimeout(() => {
      setTyping(false);
      setMessages((m) => [
        ...m,
        { id: m.length + 1, from: "ai", text: REPLIES[s] },
      ]);
    }, 1100);
  }

  return (
    <div className="fixed bottom-6 right-6 z-50">
      <AnimatePresence>
        {openPanel && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.25 }}
            className="glass mb-4 flex h-[420px] w-[320px] flex-col overflow-hidden rounded-2xl shadow-2xl shadow-black/50"
          >
            <div className="flex items-center gap-3 border-b border-line bg-bg-raised px-4 py-3">
              <div className="relative">
                <div className="flex h-9 w-9 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-sm font-bold text-white">
                  UZ
                </div>
                <span className="absolute -bottom-0.5 -right-0.5 h-2.5 w-2.5 rounded-full border-2 border-bg-raised bg-emerald-400" />
              </div>
              <div className="flex-1">
                <p className="text-sm font-semibold text-white">UZ.ai Assistant</p>
                <p className="text-[11px] text-emerald-400">Online now</p>
              </div>
              <button
                onClick={() => setOpenPanel(false)}
                className="text-text-dim hover:text-white"
                aria-label="Close chat"
              >
                <X size={18} />
              </button>
            </div>

            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-4">
              {messages.map((m) => (
                <motion.div
                  key={m.id}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.from === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm ${
                      m.from === "ai"
                        ? "rounded-bl-sm bg-white/10 text-white"
                        : "rounded-br-sm bg-secondary text-white"
                    }`}
                  >
                    {m.text}
                  </div>
                </motion.div>
              ))}

              {typing && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1 rounded-2xl rounded-bl-sm bg-white/10 px-4 py-3">
                    {[0, 1, 2].map((d) => (
                      <span
                        key={d}
                        className="h-1.5 w-1.5 animate-pulse-dot rounded-full bg-text-dim"
                        style={{ animationDelay: `${d * 0.15}s` }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {revealed === 2 && !typing && (
                <div className="flex flex-wrap gap-2 pt-1">
                  {SUGGESTIONS.map((s) => (
                    <button
                      key={s}
                      onClick={() => handleSuggestion(s)}
                      className="rounded-full border border-line px-3 py-1.5 text-xs text-accent transition-colors hover:border-secondary hover:bg-white/5"
                    >
                      {s}
                    </button>
                  ))}
                </div>
              )}
              <div ref={endRef} />
            </div>

            <div className="flex items-center gap-2 border-t border-line px-3 py-3">
              <button className="text-text-dim hover:text-accent" aria-label="Voice note">
                <Mic size={18} />
              </button>
              <div className="flex-1 rounded-full border border-line px-3 py-2 text-xs text-text-dim">
                Message UZ.ai...
              </div>
              <button className="text-accent hover:text-white" aria-label="Send message">
                <Send size={18} />
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        onClick={handleToggle}
        whileTap={{ scale: 0.92 }}
        aria-label="Open WhatsApp AI chat"
        className="flex h-14 w-14 items-center justify-center rounded-full bg-gradient-to-br from-secondary to-primary text-white shadow-lg shadow-secondary/30"
      >
        {openPanel ? <X size={24} /> : <MessageCircle size={24} />}
      </motion.button>
    </div>
  );
}
