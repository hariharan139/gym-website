import { useEffect, useState } from "react";
import { ArrowUp, MessageCircle, MessageSquareText } from "lucide-react";
import { gymConfig } from "../config/types";
import { buildWhatsAppUrl } from "../utils/links";

interface WhatsAppButtonProps {
  chatbotOpen: boolean;
  onToggleChatbot: () => void;
}

export function WhatsAppButton({
  chatbotOpen,
  onToggleChatbot,
}: WhatsAppButtonProps) {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 560);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  if (chatbotOpen) return null;

  return (
    <div className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-40 flex flex-col items-end gap-2.5">
      {showTop && (
        <button
          type="button"
          onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
          aria-label="Back to top"
          className="w-10 h-10 rounded-full bg-surface/95 border border-white/15 hover:border-white/35 text-[#D2D6DC] hover:text-white flex items-center justify-center shadow-lg transition-colors cursor-pointer"
        >
          <ArrowUp className="w-4 h-4" />
        </button>
      )}

      {gymConfig.chatbot.enabled && (
        <button
          type="button"
          onClick={onToggleChatbot}
          aria-label="Open Membership Plan Assistant"
          className="h-11 px-4 rounded-full bg-surface/95 border border-accent/60 hover:border-accent text-[#F5F6F7] shadow-lg inline-flex items-center gap-2 text-xs font-semibold tracking-wide transition-colors cursor-pointer whitespace-nowrap"
        >
          <MessageSquareText
            className="w-4 h-4 text-accent shrink-0"
            aria-hidden="true"
          />
          <span className="hidden sm:inline">Ask About Plans</span>
        </button>
      )}

      <a
        href={buildWhatsAppUrl()}
        target="_blank"
        rel="noopener noreferrer"
        aria-label={`Chat with ${gymConfig.name} on WhatsApp`}
        className="h-11 px-4 rounded-full bg-[#25D366] hover:bg-[#20bd5a] text-[#081A0E] font-semibold text-xs tracking-wide shadow-lg inline-flex items-center gap-2 transition-transform duration-150 active:scale-[0.98] whitespace-nowrap"
      >
        <MessageCircle className="w-4 h-4 shrink-0" aria-hidden="true" />
        <span className="hidden sm:inline">WhatsApp</span>
      </a>
    </div>
  );
}
