import { useEffect, useRef, useState, type FormEvent } from "react";
import {
  AlertCircle,
  FileSliders,
  Loader2,
  MessageCircle,
  MessageSquareText,
  RotateCcw,
  Send,
  X,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { gymConfig } from "../config/types";
import { buildWhatsAppUrl } from "../utils/links";

interface ChatMessage {
  id: string;
  role: "user" | "assistant" | "error";
  text: string;
}

interface PlanChatbotProps {
  open: boolean;
  onClose: () => void;
  initialPrompt?: string | null;
  onInitialPromptConsumed?: () => void;
}

const DEFAULT_CUSTOM_FEED_HINT = `Example custom plan input you can feed to test:
- Student Plan: ₹1,800/month with valid college ID (6 AM – 4 PM access)
- Couple Quarterly Plan: ₹11,500 for 2 members (3 months)
- Personal Training: ₹8,000/month (12 guided sessions)`;

export function PlanChatbot({
  open,
  onClose,
  initialPrompt,
  onInitialPromptConsumed,
}: PlanChatbotProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: gymConfig.chatbot.welcomeMessage,
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);

  // Collapsible panel allowing gym owners/visitors to feed custom plan data on the fly
  const [showDataFeeder, setShowDataFeeder] = useState(false);
  const [customPlanInput, setCustomPlanInput] = useState("");
  const [savedNotice, setSavedNotice] = useState(false);

  const listRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    if (listRef.current) {
      listRef.current.scrollTop = listRef.current.scrollHeight;
    }
  }, [messages, loading, open]);

  useEffect(() => {
    if (!open) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open, onClose]);

  const sendMessage = async (rawText: string) => {
    const trimmed = rawText.trim();
    if (!trimmed || loading) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      role: "user",
      text: trimmed,
    };

    const nextHistory = messages
      .filter((m) => m.role === "user" || m.role === "assistant")
      .slice(-8)
      .map((m) => ({ role: m.role as "user" | "assistant", text: m.text }));

    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          message: trimmed,
          history: nextHistory,
          customPlanInput: customPlanInput.trim(),
        }),
      });

      const data = (await res.json()) as { reply?: string; error?: string };

      if (!res.ok || !data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `err-${Date.now()}`,
            role: "error",
            text:
              data.error ||
              "Could not get a response right now. Please try again or reach out on WhatsApp.",
          },
        ]);
        return;
      }

      setMessages((prev) => [
        ...prev,
        {
          id: `asst-${Date.now()}`,
          role: "assistant",
          text: data.reply || "",
        },
      ]);
    } catch {
      setMessages((prev) => [
        ...prev,
        {
          id: `err-${Date.now()}`,
          role: "error",
          text: "Network error reaching the Plan Assistant. Please check your connection or use WhatsApp.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (open && initialPrompt) {
      void sendMessage(initialPrompt);
      onInitialPromptConsumed?.();
    }
  }, [open, initialPrompt]);

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    void sendMessage(input);
  };

  const handleReset = () => {
    setMessages([
      {
        id: "welcome",
        role: "assistant",
        text: gymConfig.chatbot.welcomeMessage,
      },
    ]);
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.aside
          aria-label="Gym membership plan assistant"
          initial={{ opacity: 0, y: 16, scale: 0.97 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 16, scale: 0.97 }}
          transition={{ duration: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-50 w-[calc(100vw-2rem)] sm:w-[410px] max-h-[82vh] rounded-xl bg-surface border border-white/14 shadow-2xl flex flex-col overflow-hidden"
        >
          {/* Header */}
          <div className="px-5 py-4 bg-canvas border-b border-white/10 flex items-center justify-between gap-3">
            <div className="flex items-center gap-3 min-w-0">
              <div className="w-9 h-9 rounded-md bg-accent flex items-center justify-center shrink-0">
                <MessageSquareText className="w-4 h-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <h2 className="text-sm font-semibold text-[#F5F6F7] truncate">
                  {gymConfig.chatbot.assistantName}
                </h2>
                <p className="text-[11px] text-[#9DA3AE] truncate">
                  {customPlanInput.trim()
                    ? "Using gymConfig + custom fed plan data"
                    : `Fed from ${gymConfig.name} plan sheet`}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1 shrink-0">
              <button
                type="button"
                onClick={() => setShowDataFeeder((prev) => !prev)}
                title="Feed or override plan data"
                aria-label="Feed or override plan data"
                aria-expanded={showDataFeeder}
                className={`w-8 h-8 rounded-md flex items-center justify-center border transition-colors cursor-pointer ${
                  showDataFeeder || customPlanInput.trim()
                    ? "border-accent/60 text-accent bg-white/[0.04]"
                    : "border-white/10 text-[#B8BEC8] hover:text-white"
                }`}
              >
                <FileSliders className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={handleReset}
                title="Reset conversation"
                aria-label="Reset conversation"
                className="w-8 h-8 rounded-md border border-white/10 text-[#B8BEC8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5" />
              </button>
              <button
                type="button"
                onClick={onClose}
                aria-label="Close Plan Assistant"
                className="w-8 h-8 rounded-md border border-white/10 text-[#B8BEC8] hover:text-white flex items-center justify-center transition-colors cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Optional Custom Plan Data Feeder Drawer */}
          <AnimatePresence initial={false}>
            {showDataFeeder && (
              <motion.div
                initial={{ opacity: 0, height: 0 }}
                animate={{ opacity: 1, height: "auto" }}
                exit={{ opacity: 0, height: 0 }}
                className="overflow-hidden border-b border-white/10 bg-[#101214]"
              >
                <div className="p-4 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <label
                      htmlFor="custom-plan-feed"
                      className="text-xs font-semibold text-[#F5F6F7]"
                    >
                      Feed Custom Plan Data (Live Override)
                    </label>
                    {customPlanInput.trim() && (
                      <button
                        type="button"
                        onClick={() => {
                          setCustomPlanInput("");
                          setSavedNotice(false);
                        }}
                        className="text-[11px] text-[#9DA3AE] hover:text-white cursor-pointer"
                      >
                        Clear
                      </button>
                    )}
                  </div>
                  <p className="text-[11px] text-[#9DA3AE] leading-relaxed">
                    Paste custom gym fees, student/couple offers, or rules here.
                    The assistant immediately responds using this fed input
                    alongside <span className="font-mono">gymConfig.js</span>.
                  </p>
                  <textarea
                    id="custom-plan-feed"
                    rows={4}
                    value={customPlanInput}
                    onChange={(e) => {
                      setCustomPlanInput(e.target.value);
                      setSavedNotice(false);
                    }}
                    placeholder={DEFAULT_CUSTOM_FEED_HINT}
                    className="w-full rounded-md bg-canvas border border-white/12 p-2.5 text-xs text-[#F5F6F7] placeholder:text-white/30 focus:outline-none focus:border-accent resize-y"
                  />
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-[11px] text-accent">
                      {savedNotice ? "Fed to assistant." : ""}
                    </span>
                    <button
                      type="button"
                      onClick={() => {
                        setSavedNotice(true);
                        setShowDataFeeder(false);
                      }}
                      className="bg-accent font-semibold text-[11px] uppercase tracking-wider px-3.5 py-1.5 rounded-md cursor-pointer"
                    >
                      Apply Plan Data
                    </button>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>

          {/* Messages List */}
          <div
            ref={listRef}
            className="flex-1 overflow-y-auto p-4 space-y-3.5 min-h-[260px] max-h-[420px]"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex ${
                  msg.role === "user" ? "justify-end" : "justify-start"
                }`}
              >
                <div
                  className={`max-w-[86%] rounded-lg px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-wrap ${
                    msg.role === "user"
                      ? "bg-accent font-medium"
                      : msg.role === "error"
                        ? "bg-red-950/50 border border-red-500/35 text-red-200 flex items-start gap-2"
                        : "bg-canvas border border-white/10 text-[#E4E7EC]"
                  }`}
                >
                  {msg.role === "error" && (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  )}
                  <span>{msg.text}</span>
                </div>
              </div>
            ))}

            {loading && (
              <div className="flex justify-start">
                <div className="rounded-lg px-3.5 py-2.5 bg-canvas border border-white/10 text-xs text-[#9DA3AE] inline-flex items-center gap-2">
                  <Loader2 className="w-3.5 h-3.5 animate-spin text-accent" />
                  <span>Checking gym plan sheet...</span>
                </div>
              </div>
            )}

            {/* Suggested Prompts on Fresh Chat */}
            {messages.length <= 1 && !loading && (
              <div className="pt-2 flex flex-wrap gap-2">
                {gymConfig.chatbot.quickPrompts.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => void sendMessage(prompt)}
                    className="text-left text-xs text-[#D2D6DC] hover:text-accent bg-canvas border border-white/10 hover:border-accent/50 rounded-md px-3 py-2 transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Input Bar */}
          <form
            onSubmit={handleSubmit}
            className="p-3 bg-canvas border-t border-white/10"
          >
            <div className="flex items-center gap-2">
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Ask about plans, fees, timings, PT..."
                aria-label="Ask about gym plans"
                className="flex-1 rounded-md bg-surface border border-white/12 px-3.5 py-2.5 text-sm text-[#F5F6F7] placeholder:text-white/35 focus:outline-none focus:border-accent"
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="w-10 h-10 rounded-md bg-accent disabled:opacity-50 flex items-center justify-center shrink-0 cursor-pointer"
              >
                <Send className="w-4 h-4" />
              </button>
            </div>
            <div className="mt-2 flex items-center justify-between text-[11px] text-[#9DA3AE] px-0.5">
              <span>Answers strictly from configured gym data</span>
              <a
                href={buildWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 text-accent hover:underline"
              >
                <MessageCircle className="w-3 h-3" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </form>
        </motion.aside>
      )}
    </AnimatePresence>
  );
}
