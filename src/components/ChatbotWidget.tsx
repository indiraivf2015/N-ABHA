"use client";

import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, Send, Bot } from "lucide-react";
import { useNightMode } from "@/contexts/NightModeContext";

interface Message {
  from: "bot" | "user";
  text: string;
}

const quickReplies = [
  "What is IVF?",
  "How much does it cost?",
  "Success rates",
  "Is it painful?",
  "Book consultation",
];

const botResponses: Record<string, string> = {
  "what is ivf": "IVF (In Vitro Fertilisation) is a process where eggs are fertilised by sperm outside the body in a lab, and the resulting embryo is transferred to the uterus. It's the most effective fertility treatment available today! 🧬\n\nAt Abha Surgy Centre, we've helped 3,200+ families through IVF and related treatments since 1995.",
  "how much does it cost": "IVF at Abha Surgy Centre starts from ₹1.4L per cycle. No bundled packages, no upsells — only what your tests and history call for. 💰\n\nOur pricing is transparent and itemised. Scroll down to our cost calculator for a detailed estimate.",
  "success rates": "Success rates depend on age, condition, and treatment plan. Abha Surgy Centre has a 68% clinical pregnancy rate (ages 30–34, 12,400+ cycles) — significantly above the national average of ~42%. 🎯\n\nUse our Success Rate Calculator on this page for a personalised estimate!",
  "is it painful": "Modern IVF is virtually painless! 💊\n\n• Egg retrieval: Done under light sedation, 15–20 min. Most patients go home the same day.\n• Daily injections: Feel like a small pinch.\n• Embryo transfer: 15 minutes, painless, no anaesthesia needed.\n\nMost patients tell us it was much easier than they expected.",
  "book consultation": "I'd love to help you book a free consultation! 📅\n\n📞 Call: +91 98310 95626 (Mon–Sat)\n💬 WhatsApp: wa.me/919831095626\n\nOr scroll down to our booking section — a specialist can see you within 3–5 days.",
};

function findResponse(input: string): string {
  const lower = input.toLowerCase();

  if (lower.includes("fail") || lower.includes("didn't work") || lower.includes("not working")) {
    return "I understand how heartbreaking that must feel. 💙 Please know — many of our 3,200+ success stories came from patients who had previously unsuccessful cycles. Each cycle gives us valuable data. Would you like to speak with a specialist about reviewing your case with fresh eyes? Call +91 98310 95626 — we're here for you.";
  }

  for (const [key, value] of Object.entries(botResponses)) {
    if (lower.includes(key) || key.split(" ").every((w) => lower.includes(w))) return value;
  }

  if (lower.includes("cost") || lower.includes("price") || lower.includes("emi") || lower.includes("afford")) return botResponses["how much does it cost"];
  if (lower.includes("pain") || lower.includes("hurt") || lower.includes("scared")) return botResponses["is it painful"];
  if (lower.includes("success") || lower.includes("rate") || lower.includes("chance")) return botResponses["success rates"];
  if (lower.includes("book") || lower.includes("appointment") || lower.includes("consult")) return botResponses["book consultation"];
  if (lower.includes("ivf") || lower.includes("what is")) return botResponses["what is ivf"];

  return "Great question! 🙏 For the most accurate answer for your specific situation, I'd recommend speaking with our specialist directly. Shall I help you book a free consultation? 📅\n\nCall +91 98310 95626 or WhatsApp us anytime.";
}

const ChatbotWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { from: "bot", text: "Namaste! 🙏 I'm your Abha Surgy fertility care assistant. I'm here to help you understand your options, answer your questions, and guide you toward the right treatment. How can I help today?" },
  ]);
  const [input, setInput] = useState("");
  const { isDark } = useNightMode();
  const messagesEndRef = useRef<HTMLDivElement>(null);
  const hasTriggeredNight = useRef(false);

  // Night mode auto-trigger
  useEffect(() => {
    const hour = new Date().getHours();
    if ((hour >= 22 || hour < 6) && !hasTriggeredNight.current) {
      hasTriggeredNight.current = true;
      const timer = setTimeout(() => {
        if (!isOpen) {
          setIsOpen(true);
          setMessages((prev) => [
            ...prev,
            { from: "bot", text: "We know fertility worries don't wait for business hours. 🌙 Our team is here. Can I help you with anything tonight?" },
          ]);
        }
      }, 45000);
      return () => clearTimeout(timer);
    }
  }, [isOpen]);

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;
    const userMsg: Message = { from: "user", text: text.trim() };
    const botMsg: Message = { from: "bot", text: findResponse(text) };
    setMessages((prev) => [...prev, userMsg, botMsg]);
    setInput("");
  };

  return (
    <>
      <AnimatePresence>
        {!isOpen && (
          <motion.button
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            exit={{ scale: 0 }}
            onClick={() => setIsOpen(true)}
            className="fixed bottom-20 right-6 z-50 w-14 h-14 rounded-full bg-primary text-primary-foreground shadow-card flex items-center justify-center hover:scale-105 transition-transform"
            aria-label="Open chat assistant"
          >
            <Bot className="w-6 h-6" />
            <span className="absolute -top-0.5 -right-0.5 w-3 h-3 rounded-full bg-green-wa border-2 border-card" />
          </motion.button>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 20, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.95 }}
            transition={{ duration: 0.2 }}
            className="fixed bottom-20 right-6 z-50 w-[340px] sm:w-[380px] max-h-[500px] bg-card rounded-2xl shadow-card border border-border flex flex-col overflow-hidden"
          >
            {/* Header */}
            <div className="bg-primary text-primary-foreground px-4 py-3 flex items-center justify-between flex-shrink-0 rounded-t-2xl">
              <div className="flex items-center gap-2">
                <Bot className="w-5 h-5" />
                <div>
                  <p className="font-body font-semibold text-sm">Abha Surgy — Your Fertility Guide 🌸</p>
                  <p className="text-xs opacity-80 flex items-center gap-1">
                    <span className="w-1.5 h-1.5 rounded-full bg-green-wa inline-block" /> Online
                  </p>
                </div>
              </div>
              <button onClick={() => setIsOpen(false)} className="hover:opacity-80" aria-label="Close chat">
                <X className="w-5 h-5" />
              </button>
            </div>

            {/* Messages */}
            <div className="flex-1 overflow-y-auto p-4 space-y-3 min-h-[240px]">
              {messages.map((msg, i) => (
                <div key={i} className={`flex ${msg.from === "user" ? "justify-end" : "justify-start"}`}>
                  <div
                    className={`max-w-[80%] px-3 py-2 rounded-2xl text-sm leading-relaxed font-body whitespace-pre-line ${
                      msg.from === "user"
                        ? "bg-primary text-primary-foreground rounded-br-sm"
                        : "bg-muted text-foreground rounded-bl-sm"
                    }`}
                  >
                    {msg.text}
                  </div>
                </div>
              ))}
              <div ref={messagesEndRef} />
            </div>

            {/* Quick replies */}
            {messages.length <= 2 && (
              <div className="px-4 pb-2 flex flex-wrap gap-1.5">
                {quickReplies.map((q) => (
                  <button
                    key={q}
                    onClick={() => sendMessage(q)}
                    className="font-body text-xs px-2.5 py-1 rounded-pill border border-primary/30 text-primary hover:bg-primary-pale transition-colors"
                  >
                    {q}
                  </button>
                ))}
              </div>
            )}

            {/* Input */}
            <div className="border-t border-border p-3 flex gap-2 flex-shrink-0">
              <input
                value={input}
                onChange={(e) => setInput(e.target.value)}
                onKeyDown={(e) => e.key === "Enter" && sendMessage(input)}
                placeholder="Type your question..."
                className="flex-1 text-sm font-body bg-muted rounded-xl px-3 py-2 focus:outline-none focus:ring-1 focus:ring-primary/30"
                aria-label="Chat message"
              />
              <button
                onClick={() => sendMessage(input)}
                className="w-9 h-9 rounded-xl bg-primary text-primary-foreground flex items-center justify-center hover:bg-primary-light transition-colors"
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

export default ChatbotWidget;