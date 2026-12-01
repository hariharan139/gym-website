import { Router } from "express";
import { gymConfig } from "../../src/config/gymConfig.js";

const router = Router();

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const PHONE_REGEX = /^[+\d\s()-]{7,20}$/;

function isSafeWebhookUrl(rawUrl: string): boolean {
  try {
    const parsed = new URL(rawUrl);
    if (parsed.protocol !== "https:") return false;
    const host = parsed.hostname.toLowerCase();
    if (
      host === "localhost" ||
      host === "127.0.0.1" ||
      host === "::1" ||
      host.startsWith("10.") ||
      host.startsWith("192.168.") ||
      host.startsWith("169.254.") ||
      /^172\.(1[6-9]|2\d|3[0-1])\./.test(host)
    ) {
      return false;
    }
    return true;
  } catch {
    return false;
  }
}

router.post("/", async (req, res) => {
  const body = req.body as Record<string, unknown>;

  const fullName =
    typeof body.fullName === "string" ? body.fullName.trim() : "";
  const phone = typeof body.phone === "string" ? body.phone.trim() : "";
  const email = typeof body.email === "string" ? body.email.trim() : "";
  const plan = typeof body.plan === "string" ? body.plan.trim() : "";
  const message = typeof body.message === "string" ? body.message.trim() : "";

  const errors: Record<string, string> = {};

  if (fullName.length < 2 || fullName.length > 100) {
    errors.fullName = "Please enter your full name (2–100 characters).";
  }
  if (!PHONE_REGEX.test(phone)) {
    errors.phone = "Please enter a valid phone number.";
  }
  if (email && !EMAIL_REGEX.test(email)) {
    errors.email = "Please enter a valid email address.";
  }
  if (plan.length > 100) {
    errors.plan = "Invalid plan selection.";
  }
  if (message.length > 1000) {
    errors.message = "Message must be under 1,000 characters.";
  }

  if (Object.keys(errors).length > 0) {
    return res.status(400).json({
      ok: false,
      message: "Please review the highlighted fields.",
      errors,
    });
  }

  const record = {
    gymName: gymConfig.name,
    fullName,
    phone,
    email: email || null,
    plan: plan || "General Enquiry",
    message: message || null,
    submittedAt: new Date().toISOString(),
  };

  const webhookUrl = process.env.ENQUIRY_WEBHOOK_URL?.trim();

  if (webhookUrl && isSafeWebhookUrl(webhookUrl)) {
    try {
      const hookRes = await fetch(webhookUrl, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(record),
        signal: AbortSignal.timeout(8000),
      });

      if (!hookRes.ok) {
        return res.status(502).json({
          ok: false,
          mode: "error",
          message:
            "The enquiry could not be delivered to the gym's inbox right now. Please message us directly on WhatsApp.",
        });
      }

      return res.json({
        ok: true,
        mode: "delivered",
        message: `Thank you, ${fullName}. Your enquiry has been sent to ${gymConfig.name}. Our team will get back to you shortly.`,
      });
    } catch {
      return res.status(502).json({
        ok: false,
        mode: "error",
        message:
          "Network error while forwarding your enquiry. Please use WhatsApp or call the gym directly.",
      });
    }
  }

  // Honest template demo state when no live CRM/webhook endpoint is configured
  return res.json({
    ok: true,
    mode: "demo",
    message:
      "Demo Mode Notice: Your enquiry passed validation, but no live CRM/email webhook (ENQUIRY_WEBHOOK_URL) is connected yet so nothing was externally delivered. For real enquiries, use the WhatsApp button below.",
  });
});

export default router;
