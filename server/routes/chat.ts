import { Router } from "express";
import { GoogleGenAI } from "@google/genai";
import { gymConfig } from "../../src/config/gymConfig.js";

const router = Router();

interface ChatHistoryTurn {
  role: "user" | "assistant";
  text: string;
}

function buildGymKnowledgeContext(customPlanInput?: string): string {
  const confirmedFacilities = gymConfig.facilities
    .filter((f) => f.confirmed)
    .map((f) => `- ${f.title}: ${f.description}`)
    .join("\n");

  const programs = gymConfig.programs
    .map(
      (p) =>
        `- ${p.name} (${p.level} | ${p.format}): ${p.shortDescription} Highlights: ${p.highlights.join("; ")}`
    )
    .join("\n");

  const plans = gymConfig.membership.plans
    .map(
      (plan) =>
        `- ${plan.name} (${plan.duration})${plan.recommended ? " [Recommended]" : ""}:
  Price: ${plan.price} (${plan.numericHint})
  Best for: ${plan.bestFor}
  Billing note: ${plan.billingNote}
  Features: ${plan.features.join("; ")}
  Benefits: ${plan.benefits.join("; ")}`
    )
    .join("\n");

  const hours = gymConfig.contact.openingHours
    .map((h) => `- ${h.days}: ${h.hours}`)
    .join("\n");

  const faqs = gymConfig.faqs
    .map((f) => `Q: ${f.question}\nA: ${f.answer}`)
    .join("\n");

  const customBlock = customPlanInput?.trim()
    ? `\n\n=== ADDITIONAL CUSTOM PLAN DATA FED BY USER/GYM OWNER (PRIORITIZE THIS OVER DEFAULT DEMO PRICING) ===\n${customPlanInput.trim()}\n`
    : "";

  return `You are the helpful, accurate Membership & Plan Assistant for "${gymConfig.name}" ("${gymConfig.tagline}").

STRICT GROUNDING RULES:
1. Answer ONLY using the gym data provided below (and any custom plan data fed by the user/owner below).
2. If custom plan data is provided below, treat it as the latest authoritative plan/pricing input from the gym owner and answer directly from it.
3. If using the default template demo plans where isDemoPricing is true (and no custom pricing was fed), explicitly mention that the listed prices are demo placeholder rates and invite the visitor to confirm the latest fee via WhatsApp (${gymConfig.contact.phoneDisplay}) or the enquiry form.
4. NEVER invent unstated prices, discounts, trainer certifications, Google ratings, or medical/weight-loss guarantees. If information is not in the provided data, honestly say it isn't listed and direct the visitor to WhatsApp or the Contact section.
5. Keep replies crisp, structured, friendly, and concise (2–5 sentences or a tight bullet comparison when comparing plans). Plain text only—avoid overly long essays.

=== GYM PROFILE ===
Name: ${gymConfig.name}
Tagline: ${gymConfig.tagline}
Address: ${gymConfig.contact.fullAddress}
Phone: ${gymConfig.contact.phoneDisplay}
Email: ${gymConfig.contact.email}

=== OPENING HOURS ===
${hours}

=== MEMBERSHIP PLANS (isDemoPricing: ${gymConfig.membership.isDemoPricing}) ===
Disclaimer: ${gymConfig.membership.pricingDisclaimer}
Personal Training Note: ${gymConfig.membership.personalTrainingAddonNote}
Trial Policy: ${gymConfig.membership.trialPolicy}
Extra Plan Notes: ${gymConfig.chatbot.extraPlanNotes}

${plans}

=== CONFIRMED FACILITIES ===
${confirmedFacilities}

=== TRAINING PROGRAMS ===
${programs}

=== FAQS ===
${faqs}${customBlock}`;
}

router.post("/", async (req, res) => {
  const apiKey = process.env.GEMINI_API_KEY?.trim();
  if (!apiKey) {
    return res.status(503).json({
      error:
        "The AI Plan Assistant requires GEMINI_API_KEY to be configured in Settings > Secrets on the server.",
    });
  }

  const body = req.body as Record<string, unknown>;
  const message =
    typeof body.message === "string" ? body.message.trim() : "";
  const customPlanInput =
    typeof body.customPlanInput === "string"
      ? body.customPlanInput.slice(0, 4000)
      : "";
  const rawHistory = Array.isArray(body.history) ? body.history : [];

  if (!message || message.length > 1000) {
    return res.status(400).json({
      error: "Please enter a question between 1 and 1,000 characters.",
    });
  }

  const history: ChatHistoryTurn[] = rawHistory
    .slice(-8)
    .filter(
      (item): item is ChatHistoryTurn =>
        Boolean(item) &&
        typeof item === "object" &&
        ((item as ChatHistoryTurn).role === "user" ||
          (item as ChatHistoryTurn).role === "assistant") &&
        typeof (item as ChatHistoryTurn).text === "string"
    )
    .map((item) => ({
      role: item.role,
      text: item.text.slice(0, 1000),
    }));

  const transcript = history
    .map((h) => `${h.role === "user" ? "Visitor" : "Assistant"}: ${h.text}`)
    .join("\n");

  const promptContents = transcript
    ? `Recent conversation:\n${transcript}\n\nLatest visitor question:\n${message}`
    : message;

  try {
    const ai = new GoogleGenAI({
      apiKey,
      httpOptions: {
        headers: {
          "User-Agent": "aistudio-build",
        },
      },
    });

    const response = await ai.models.generateContent({
      model: "gemini-4-hydrogen",
      contents: promptContents,
      config: {
        systemInstruction: buildGymKnowledgeContext(customPlanInput),
      },
    });

    const reply = response.text?.trim();
    if (!reply) {
      return res.status(502).json({
        error: "No response generated. Please try rephrasing your question.",
      });
    }

    return res.json({ reply });
  } catch (err) {
    const errMsg = err instanceof Error ? err.message : "";
    if (errMsg.includes("API_KEY_INVALID") || errMsg.includes("403")) {
      return res.status(403).json({
        error:
          "Please verify GEMINI_API_KEY in Settings > Secrets to enable the Plan Assistant.",
      });
    }
    if (errMsg.includes("429") || errMsg.includes("RESOURCE_EXHAUSTED")) {
      return res.status(429).json({
        error:
          "The Plan Assistant is momentarily busy due to rate limits. Please retry in a few seconds.",
      });
    }
    return res.status(502).json({
      error:
        "Unable to reach the Plan Assistant service right now. Please check our plans section or message us on WhatsApp.",
    });
  }
});

export default router;
