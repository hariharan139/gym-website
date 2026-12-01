import { useCallback, useEffect, useState } from "react";
import { type GoogleReviewsPayload } from "../config/types";
import { applyGymTheme } from "../utils/links";
import { SeoHead } from "../components/SeoHead";
import { Navbar } from "../components/Navbar";
import { Hero } from "../components/Hero";
import { Stats } from "../components/Stats";
import { About } from "../components/About";
import { Facilities } from "../components/Facilities";
import { Programs } from "../components/Programs";
import { Trainers } from "../components/Trainers";
import { Membership } from "../components/Membership";
import { Gallery } from "../components/Gallery";
import { WhyChooseUs } from "../components/WhyChooseUs";
import { SuccessStories } from "../components/SuccessStories";
import { FAQ } from "../components/FAQ";
import { Contact } from "../components/Contact";
import { Footer } from "../components/Footer";
import { PlanChatbot } from "../components/PlanChatbot";
import { WhatsAppButton } from "../components/WhatsAppButton";

export function Home() {
  const [googleData, setGoogleData] = useState<GoogleReviewsPayload | null>(
    null,
  );
  const [reviewsLoading, setReviewsLoading] = useState(true);
  const [selectedPlanOrProgram, setSelectedPlanOrProgram] = useState("");
  const [chatbotOpen, setChatbotOpen] = useState(false);
  const [pendingChatPrompt, setPendingChatPrompt] = useState<string | null>(
    null,
  );

  useEffect(() => {
    applyGymTheme();
  }, []);

  const loadGoogleReviews = useCallback(async () => {
    setReviewsLoading(true);
    try {
      const res = await fetch("/api/google-reviews");
      const json = (await res.json()) as GoogleReviewsPayload;
      setGoogleData(json);
    } catch {
      setGoogleData({
        status: "error",
        reviews: [],
        message:
          "Could not reach the Google Reviews endpoint right now. Please view reviews directly on Google.",
      });
    } finally {
      setReviewsLoading(false);
    }
  }, []);

  useEffect(() => {
    void loadGoogleReviews();
  }, [loadGoogleReviews]);

  const scrollToContact = (selection?: string) => {
    if (selection) {
      setSelectedPlanOrProgram(selection);
    }
    const el = document.getElementById("contact");
    if (el) {
      el.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleOpenChatbotWithPrompt = (prompt: string) => {
    setPendingChatPrompt(prompt);
    setChatbotOpen(true);
  };

  return (
    <div className="min-h-screen bg-canvas text-[#F5F6F7]">
      <SeoHead googleData={googleData} />

      <Navbar onJoinClick={() => scrollToContact("Quarterly Membership")} />

      <main>
        <Hero
          googleData={googleData}
          onJoinClick={() => scrollToContact("Quarterly Membership")}
        />
        <Stats googleData={googleData} />
        <About />
        <Facilities />
        <Programs onEnquireProgram={(name) => scrollToContact(name)} />
        <Trainers />
        <Membership
          onSelectPlan={(planName) => scrollToContact(planName)}
          onOpenChatbotWithPrompt={handleOpenChatbotWithPrompt}
        />

        <Gallery />
        <WhyChooseUs />
        <SuccessStories />
        <FAQ onOpenChatbot={() => setChatbotOpen(true)} />
        <Contact selectedPlanOrProgram={selectedPlanOrProgram} />
      </main>

      <Footer />

      <WhatsAppButton
        chatbotOpen={chatbotOpen}
        onToggleChatbot={() => setChatbotOpen((prev) => !prev)}
      />

      <PlanChatbot
        open={chatbotOpen}
        onClose={() => setChatbotOpen(false)}
        initialPrompt={pendingChatPrompt}
        onInitialPromptConsumed={() => setPendingChatPrompt(null)}
      />
    </div>
  );
}
