"use client";

import { useState } from "react";
import { CheckCircle2, MessageCircle, Send } from "lucide-react";
import { buildWhatsAppUrl } from "@/lib/config";
import { trackEvent } from "@/lib/analytics";

interface FormState {
  name: string;
  email: string;
  topic: "host_onboarding" | "agent_inquiry" | "data_correction" | "general";
  preferredApp: string;
  message: string;
}

export function ContactForm() {
  const [form, setForm] = useState<FormState>({
    name: "",
    email: "",
    topic: "host_onboarding",
    preferredApp: "Vone (Poppo Live)",
    message: "",
  });
  const [errors, setErrors] = useState<Partial<Record<keyof FormState, string>>>(
    {}
  );
  const [submitted, setSubmitted] = useState(false);

  const validate = (): boolean => {
    const nextErrors: Partial<Record<keyof FormState, string>> = {};
    if (form.name.trim().length < 2) {
      nextErrors.name = "Please enter your full name (at least 2 characters).";
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      nextErrors.email = "Please enter a valid email address.";
    }
    if (form.message.trim().length < 15) {
      nextErrors.message =
        "Please include at least 15 characters describing your question or correction.";
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    trackEvent("contact_form_submit", {
      source_page: "/contact",
      extra: `${form.topic}|${form.preferredApp}`,
    });
    setSubmitted(true);
  };

  const whatsappPrefillUrl = buildWhatsAppUrl(
    `Hello Livengage! My name is ${form.name || "a LiveAppCompare reader"}. Topic: ${form.topic.replace("_", " ")}. App of interest: ${form.preferredApp}. Message: ${form.message}`,
    "contact_form_handoff"
  );

  if (submitted) {
    return (
      <div className="rounded-3xl border border-emerald-200 bg-emerald-50/70 p-6 sm:p-8">
        <div className="flex items-start gap-3">
          <CheckCircle2 className="mt-0.5 h-6 w-6 shrink-0 text-[#16A36A]" />
          <div>
            <h2 className="text-xl font-bold text-[#111827]">
              Inquiry Validated & Ready to Send
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#344054]">
              Thank you, <strong>{form.name}</strong>. Because LiveAppCompare is
              a static editorial publication without a third-party ticket inbox,
              use the one-click WhatsApp button below to deliver your pre-filled
              inquiry directly to Livengage&apos;s support desk, or email{" "}
              <a
                href={`mailto:support@livengage.com?subject=${encodeURIComponent(`LiveAppCompare Inquiry: ${form.topic}`)}&body=${encodeURIComponent(`Name: ${form.name}\nEmail: ${form.email}\nApp: ${form.preferredApp}\n\n${form.message}`)}`}
                className="font-semibold text-[#5B3DF5] underline"
              >
                support@livengage.com
              </a>
              .
            </p>
            <div className="mt-5 flex flex-wrap gap-3">
              <a
                href={whatsappPrefillUrl}
                target="_blank"
                rel="noopener noreferrer"
                onClick={() =>
                  trackEvent("whatsapp_click", {
                    source_page: "/contact",
                    cta_location: "contact_form_success",
                    destination_url: whatsappPrefillUrl,
                  })
                }
                className="inline-flex items-center gap-2 rounded-xl bg-[#16A36A] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#15803d]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send via Livengage WhatsApp</span>
              </a>
              <button
                type="button"
                onClick={() => setSubmitted(false)}
                className="rounded-xl border border-[#D0D5DD] bg-white px-4 py-3 text-sm font-semibold text-[#111827]"
              >
                Edit Inquiry
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="space-y-5 rounded-3xl border border-[#E4E7EC] bg-white p-6 shadow-xs sm:p-8"
    >
      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-name"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475467]"
          >
            Your Name *
          </label>
          <input
            id="contact-name"
            type="text"
            required
            value={form.name}
            onChange={(e) => setForm({ ...form, name: e.target.value })}
            placeholder="e.g. Aarav Sharma"
            className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#7357F5] focus:outline-none"
          />
          {errors.name && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.name}
            </p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-email"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475467]"
          >
            Email Address *
          </label>
          <input
            id="contact-email"
            type="email"
            required
            value={form.email}
            onChange={(e) => setForm({ ...form, email: e.target.value })}
            placeholder="you@example.com"
            className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#7357F5] focus:outline-none"
          />
          {errors.email && (
            <p className="mt-1 text-xs font-medium text-rose-600">
              {errors.email}
            </p>
          )}
        </div>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        <div>
          <label
            htmlFor="contact-topic"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475467]"
          >
            Inquiry Type
          </label>
          <select
            id="contact-topic"
            value={form.topic}
            onChange={(e) =>
              setForm({
                ...form,
                topic: e.target.value as FormState["topic"],
              })
            }
            className="w-full rounded-xl border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm font-medium text-[#111827] focus:border-[#7357F5] focus:outline-none"
          >
            <option value="host_onboarding">Host Registration Guidance</option>
            <option value="agent_inquiry">Agency / Sub-Agent Inquiry</option>
            <option value="data_correction">
              Report Outdated App Data / Correction
            </option>
            <option value="general">General Editorial Question</option>
          </select>
        </div>

        <div>
          <label
            htmlFor="contact-app"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475467]"
          >
            App of Interest
          </label>
          <select
            id="contact-app"
            value={form.preferredApp}
            onChange={(e) => setForm({ ...form, preferredApp: e.target.value })}
            className="w-full rounded-xl border border-[#D0D5DD] bg-white px-3.5 py-2.5 text-sm font-medium text-[#111827] focus:border-[#7357F5] focus:outline-none"
          >
            <option>Vone (Poppo Live)</option>
            <option>Chill Chat (Chamet)</option>
            <option>Niki Live</option>
            <option>Bigo Live</option>
            <option>Tango</option>
            <option>MICO</option>
            <option>Azaar (Azar)</option>
            <option>Hiyo</option>
            <option>SuperLive</option>
            <option>StreamKar</option>
            <option>Not sure yet — help me compare</option>
          </select>
        </div>
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="mb-1.5 block text-xs font-bold uppercase tracking-wider text-[#475467]"
        >
          Message *
        </label>
        <textarea
          id="contact-message"
          rows={4}
          required
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
          placeholder="Tell us what you are looking for or share a verified official source link for a data update..."
          className="w-full rounded-xl border border-[#D0D5DD] px-3.5 py-2.5 text-sm text-[#111827] focus:border-[#7357F5] focus:outline-none"
        />
        {errors.message && (
          <p className="mt-1 text-xs font-medium text-rose-600">
            {errors.message}
          </p>
        )}
      </div>

      <button
        type="submit"
        className="inline-flex items-center gap-2 rounded-xl bg-[#7357F5] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#5B3DF5]"
      >
        <Send className="h-4 w-4" />
        <span>Prepare Verified Inquiry</span>
      </button>
    </form>
  );
}
