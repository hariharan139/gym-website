import { useEffect, useState, type FormEvent } from "react";
import {
  AlertCircle,
  CheckCircle2,
  Clock,
  Info,
  Mail,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from "lucide-react";
import { gymConfig } from "../config/types";
import { buildWhatsAppUrl, safeUrl } from "../utils/links";

interface ContactProps {
  selectedPlanOrProgram: string;
}

interface FormErrors {
  fullName?: string;
  phone?: string;
  email?: string;
  message?: string;
}

export function Contact({ selectedPlanOrProgram }: ContactProps) {
  const { contact, membership } = gymConfig;

  const planOptions = [
    ...membership.plans.map((p) => p.name),
    "1-on-1 Personal Training",
    "Free Trial Session",
    "General Enquiry",
  ];

  const [fullName, setFullName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [plan, setPlan] = useState(planOptions[1] || planOptions[0] || "General Enquiry");
  const [message, setMessage] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitState, setSubmitState] = useState<{
    type: "idle" | "delivered" | "demo" | "error";
    text: string;
  }>({ type: "idle", text: "" });

  useEffect(() => {
    if (!selectedPlanOrProgram) return;
    if (planOptions.includes(selectedPlanOrProgram)) {
      setPlan(selectedPlanOrProgram);
    } else {
      setPlan("General Enquiry");
      setMessage(
        `Hi, I would like more details about: ${selectedPlanOrProgram}.`
      );
    }
  }, [selectedPlanOrProgram]);

  const validateClient = (): FormErrors => {
    const next: FormErrors = {};
    if (fullName.trim().length < 2) {
      next.fullName = "Please enter your full name.";
    }
    if (!/^[+\d\s()-]{7,20}$/.test(phone.trim())) {
      next.phone = "Enter a valid phone number (7–20 digits).";
    }
    if (email.trim() && !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email.trim())) {
      next.email = "Enter a valid email address.";
    }
    if (message.trim().length > 1000) {
      next.message = "Message must be under 1,000 characters.";
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validateClient();
    setErrors(validationErrors);
    setSubmitState({ type: "idle", text: "" });

    if (Object.keys(validationErrors).length > 0) return;

    setSubmitting(true);
    try {
      const res = await fetch(contact.enquiryEndpoint || "/api/enquiries", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          fullName: fullName.trim(),
          phone: phone.trim(),
          email: email.trim(),
          plan,
          message: message.trim(),
        }),
      });

      const data = (await res.json()) as {
        ok?: boolean;
        mode?: "delivered" | "demo" | "error";
        message?: string;
        errors?: FormErrors;
      };

      if (!res.ok || !data.ok) {
        if (data.errors) setErrors(data.errors);
        setSubmitState({
          type: "error",
          text:
            data.message ||
            "Could not process your enquiry right now. Please message us on WhatsApp.",
        });
        return;
      }

      setSubmitState({
        type: data.mode === "delivered" ? "delivered" : "demo",
        text: data.message || "Enquiry validated.",
      });

      if (data.mode === "delivered") {
        setFullName("");
        setPhone("");
        setEmail("");
        setMessage("");
      }
    } catch {
      setSubmitState({
        type: "error",
        text: "Network error reaching the server. Please reach out directly via WhatsApp or phone.",
      });
    } finally {
      setSubmitting(false);
    }
  };

  const mapEmbedSafe = safeUrl(contact.mapEmbedUrl, "");
  const mapsDirectionsUrl = safeUrl(contact.googleMapsUrl, "#contact");

  return (
    <section
      id="contact"
      className="py-20 sm:py-28 bg-canvas border-t border-white/8"
    >
      <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="text-sm font-medium text-accent mb-3">
            Contact & Visit Us
          </p>
          <h2 className="font-display font-bold text-4xl sm:text-5xl text-[#F5F6F7] uppercase leading-[1.04] tracking-tight text-balance">
            Book a studio tour or ask about membership plans.
          </h2>
        </div>

        <div className="mt-12 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
          {/* Left Column: Location Details + Map */}
          <div className="lg:col-span-5 space-y-6">
            <div className="rounded-xl bg-surface border border-white/8 p-6 sm:p-7 space-y-6">
              <div className="flex items-start gap-3.5">
                <MapPin
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F6F7]">
                    Studio Address
                  </h3>
                  <p className="mt-1 text-sm text-[#B8BEC8] leading-relaxed">
                    {contact.addressLine1}
                    <br />
                    {contact.addressLine2}
                  </p>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-white/8">
                <Phone
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F6F7]">
                    Phone & WhatsApp
                  </h3>
                  <div className="mt-1 space-y-1 text-sm">
                    <a
                      href={safeUrl(`tel:${contact.phoneHref}`, "#contact")}
                      className="block text-[#B8BEC8] hover:text-accent transition-colors tabular-nums"
                    >
                      {contact.phoneDisplay}
                    </a>
                    <a
                      href={buildWhatsAppUrl()}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 text-accent hover:underline text-xs font-medium mt-1"
                    >
                      <MessageCircle className="w-3.5 h-3.5" aria-hidden="true" />
                      <span>Message on WhatsApp</span>
                    </a>
                  </div>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-white/8">
                <Mail
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div>
                  <h3 className="text-sm font-semibold text-[#F5F6F7]">
                    Email
                  </h3>
                  <a
                    href={safeUrl(`mailto:${contact.email}`, "#contact")}
                    className="mt-1 block text-sm text-[#B8BEC8] hover:text-accent transition-colors break-all"
                  >
                    {contact.email}
                  </a>
                </div>
              </div>

              <div className="flex items-start gap-3.5 pt-5 border-t border-white/8">
                <Clock
                  className="w-5 h-5 text-accent shrink-0 mt-0.5"
                  aria-hidden="true"
                />
                <div className="w-full">
                  <h3 className="text-sm font-semibold text-[#F5F6F7] mb-2">
                    Opening Hours
                  </h3>
                  <dl className="space-y-1.5 text-sm">
                    {contact.openingHours.map((row) => (
                      <div
                        key={row.days}
                        className="flex items-center justify-between gap-4"
                      >
                        <dt className="text-[#9DA3AE]">{row.days}</dt>
                        <dd className="text-[#E4E7EC] font-mono text-xs tabular-nums">
                          {row.hours}
                        </dd>
                      </div>
                    ))}
                  </dl>
                </div>
              </div>
            </div>

            {/* Embedded Google Map + Get Directions */}
            <div className="rounded-xl overflow-hidden bg-surface border border-white/8">
              {mapEmbedSafe && mapEmbedSafe.startsWith("https://") ? (
                <iframe
                  title={`${gymConfig.name} location map`}
                  src={mapEmbedSafe}
                  loading="lazy"
                  referrerPolicy="no-referrer-when-downgrade"
                  className="w-full h-56 border-0 grayscale contrast-110 invert-[0.9] hue-rotate-180"
                />
              ) : (
                <div className="h-56 flex items-center justify-center text-xs text-[#9DA3AE] p-6 text-center">
                  Add a valid Google Maps embed URL in gymConfig.js
                </div>
              )}

              <div className="p-4 flex items-center justify-between gap-4 border-t border-white/8">
                <span className="text-xs text-[#9DA3AE] truncate">
                  {contact.isPlaceholderAddress
                    ? "Placeholder map — update in gymConfig.js"
                    : contact.addressLine2}
                </span>
                <a
                  href={mapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-accent hover:text-white transition-colors whitespace-nowrap shrink-0"
                >
                  <Navigation className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>Get Directions</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right Column: Validated Enquiry Form */}
          <div className="lg:col-span-7 rounded-xl bg-surface border border-white/8 p-6 sm:p-8 lg:p-10">
            <h3 className="font-display font-bold text-3xl text-[#F5F6F7] uppercase tracking-tight">
              Send an Enquiry
            </h3>
            <p className="mt-2 text-sm text-[#9DA3AE]">
              Share your goal or preferred plan below to schedule a studio
              walkthrough or request current membership details.
            </p>

            <form onSubmit={handleSubmit} noValidate className="mt-7 space-y-5">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-name"
                    className="block text-xs font-medium text-[#D2D6DC] mb-2"
                  >
                    Full Name <span className="text-accent">*</span>
                  </label>
                  <input
                    id="enquiry-name"
                    type="text"
                    required
                    value={fullName}
                    onChange={(e) => setFullName(e.target.value)}
                    placeholder="Your full name"
                    className="w-full rounded-md bg-canvas border border-white/12 px-4 py-3 text-sm text-[#F5F6F7] placeholder:text-white/30 focus:outline-none focus:border-accent"
                  />
                  {errors.fullName && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.fullName}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-phone"
                    className="block text-xs font-medium text-[#D2D6DC] mb-2"
                  >
                    Phone Number <span className="text-accent">*</span>
                  </label>
                  <input
                    id="enquiry-phone"
                    type="tel"
                    required
                    value={phone}
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="+91 98XXX XXXXX"
                    className="w-full rounded-md bg-canvas border border-white/12 px-4 py-3 text-sm text-[#F5F6F7] placeholder:text-white/30 focus:outline-none focus:border-accent tabular-nums"
                  />
                  {errors.phone && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.phone}
                    </p>
                  )}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                <div>
                  <label
                    htmlFor="enquiry-email"
                    className="block text-xs font-medium text-[#D2D6DC] mb-2"
                  >
                    Email Address
                  </label>
                  <input
                    id="enquiry-email"
                    type="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@example.com"
                    className="w-full rounded-md bg-canvas border border-white/12 px-4 py-3 text-sm text-[#F5F6F7] placeholder:text-white/30 focus:outline-none focus:border-accent"
                  />
                  {errors.email && (
                    <p className="mt-1.5 text-xs text-red-400">
                      {errors.email}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="enquiry-plan"
                    className="block text-xs font-medium text-[#D2D6DC] mb-2"
                  >
                    Interested Membership Plan
                  </label>
                  <select
                    id="enquiry-plan"
                    value={plan}
                    onChange={(e) => setPlan(e.target.value)}
                    className="w-full rounded-md bg-canvas border border-white/12 px-4 py-3 text-sm text-[#F5F6F7] focus:outline-none focus:border-accent"
                  >
                    {planOptions.map((opt) => (
                      <option key={opt} value={opt} className="bg-[#141618]">
                        {opt}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label
                  htmlFor="enquiry-message"
                  className="block text-xs font-medium text-[#D2D6DC] mb-2"
                >
                  Message / Preferred Visit Time
                </label>
                <textarea
                  id="enquiry-message"
                  rows={4}
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell us your fitness goals, preferred morning/evening slot, or any questions..."
                  className="w-full rounded-md bg-canvas border border-white/12 px-4 py-3 text-sm text-[#F5F6F7] placeholder:text-white/30 focus:outline-none focus:border-accent resize-y"
                />
                {errors.message && (
                  <p className="mt-1.5 text-xs text-red-400">
                    {errors.message}
                  </p>
                )}
              </div>

              {/* Transparent Feedback Banner */}
              {submitState.type !== "idle" && (
                <div
                  role="status"
                  className={`rounded-lg p-4 text-sm flex items-start gap-3 border ${
                    submitState.type === "delivered"
                      ? "bg-emerald-950/40 border-emerald-500/30 text-emerald-200"
                      : submitState.type === "demo"
                        ? "bg-amber-950/35 border-amber-500/35 text-amber-100"
                        : "bg-red-950/40 border-red-500/35 text-red-200"
                  }`}
                >
                  {submitState.type === "delivered" ? (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5 text-emerald-400" />
                  ) : submitState.type === "demo" ? (
                    <Info className="w-4 h-4 shrink-0 mt-0.5 text-amber-400" />
                  ) : (
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-red-400" />
                  )}
                  <span>{submitState.text}</span>
                </div>
              )}

              <div className="pt-2 flex flex-wrap items-center gap-3">
                <button
                  type="submit"
                  disabled={submitting}
                  className="inline-flex items-center justify-center gap-2 bg-accent disabled:opacity-60 font-semibold text-xs uppercase tracking-wider px-7 py-3.5 rounded-md cursor-pointer whitespace-nowrap"
                >
                  <Send className="w-3.5 h-3.5" aria-hidden="true" />
                  <span>{submitting ? "Submitting..." : "Submit Enquiry"}</span>
                </button>

                <a
                  href={buildWhatsAppUrl(
                    `Hi! My name is ${fullName || "[Name]"}. I'm interested in the ${plan} at ${gymConfig.name}.`
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 border border-white/15 hover:border-white/35 text-white font-medium text-xs uppercase tracking-wider px-6 py-3.5 rounded-md whitespace-nowrap transition-colors"
                >
                  <MessageCircle
                    className="w-3.5 h-3.5 text-accent"
                    aria-hidden="true"
                  />
                  <span>Send via WhatsApp Instead</span>
                </a>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}
