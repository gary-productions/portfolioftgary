"use client";

import React, { useState } from "react";
import { siteConfig } from "@/content/site-config";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Heading } from "@/components/ui/Heading";
import { Button } from "@/components/ui/Button";
import { Mail, CheckCircle2, AlertCircle, ArrowUpRight, Send, Lock, Copy } from "lucide-react";

const CONTACT_ENDPOINT = process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "";

export const ContactSection: React.FC = () => {
  const directEmail =
    siteConfig.socials
      .find((s) => s.platform === "Email")
      ?.href.replace("mailto:", "") || "contact@ompawar.studio";

  const [formState, setFormState] = useState<{
    name: string;
    email: string;
    service: string;
    message: string;
    honeypot: string;
  }>({
    name: "",
    email: "",
    service: "FULL_STACK",
    message: "",
    honeypot: "",
  });

  const [status, setStatus] = useState<"IDLE" | "TRANSMITTING" | "SUCCESS" | "MAILTO_READY" | "ERROR">("IDLE");
  const [errorMessage, setErrorMessage] = useState("");
  const [copied, setCopied] = useState(false);

  const formattedBody = `Name / Organization: ${formState.name}\nReply Email: ${formState.email}\nDomain: ${formState.service}\n\nScope:\n${formState.message}`;
  const mailtoHref = `mailto:${directEmail}?subject=${encodeURIComponent(
    `[INQUIRY // ${formState.service}] ${formState.name}`
  )}&body=${encodeURIComponent(formattedBody)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedBody);
      setCopied(true);
      setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (formState.honeypot) {
      setStatus("SUCCESS");
      return;
    }

    if (!formState.name.trim() || !formState.email.trim() || !formState.message.trim()) {
      setStatus("ERROR");
      setErrorMessage("All required fields must be populated.");
      return;
    }

    if (!formState.email.includes("@") || !formState.email.includes(".")) {
      setStatus("ERROR");
      setErrorMessage("Please supply a valid communication email address.");
      return;
    }

    if (CONTACT_ENDPOINT) {
      setStatus("TRANSMITTING");
      try {
        const res = await fetch(CONTACT_ENDPOINT, {
          method: "POST",
          headers: { "Content-Type": "application/json", Accept: "application/json" },
          body: JSON.stringify({
            name: formState.name,
            email: formState.email,
            service: formState.service,
            message: formState.message,
            // Formspree subject override
            _subject: `[INQUIRY // ${formState.service}] ${formState.name}`,
          }),
        });
        if (res.ok) {
          setStatus("SUCCESS");
        } else {
          // Formspree returns { error: "..." } on 4xx
          const data = await res.json().catch(() => ({}));
          throw new Error((data as { error?: string }).error ?? `HTTP ${res.status}`);
        }
      } catch (err) {
        setStatus("ERROR");
        setErrorMessage(
          err instanceof Error && err.message
            ? err.message
            : "Transmission failed. Use direct email below."
        );
      }
      return;
    }

    // Honest no-backend fallback: open pre-filled email client & copy brief
    await handleCopy();
    window.location.href = mailtoHref;
    setStatus("MAILTO_READY");
  };

  return (
    <Section id="contact" hairlineTop spacing="spacious" className="bg-obsidian">
      <Container>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-start">
          {/* Left Column: Direct Inquiries & Details */}
          <div className="lg:col-span-5 flex flex-col justify-between">
            <div>
              <Eyebrow index="06" label="TRANSMISSION & ENGAGEMENT" />
              <Heading as="h2" variant="section" tone="white" className="mt-3 mb-6">
                COMMISSION INQUIRIES
              </Heading>
              <p className="font-sans text-base text-muted-light leading-relaxed mb-8">
                Available for selective software engineering commissions, AI system architecture, and technical consulting.
              </p>

              {/* Direct Mail Channel Card */}
              <div className="border border-white/[0.08] bg-carbon p-6 mb-8 flex flex-col gap-2">
                <span className="font-mono text-meta-xs text-muted-light uppercase tracking-widest">
                  [ DIRECT TRANSMISSION ]
                </span>
                <a
                  href={`mailto:${directEmail}`}
                  className="font-mono text-base font-semibold text-white hover:text-silver-metallic transition-colors flex items-center gap-2 focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                >
                  <Mail size={16} />
                  <span>{directEmail}</span>
                  <ArrowUpRight size={14} className="text-silver-dark" />
                </a>
                <span className="font-mono text-[0.6875rem] text-muted-light">
                  DIRECT EMAIL CHANNEL // NO THIRD-PARTY TRACKERS
                </span>
              </div>

              {/* Verified Network Links */}
              <div>
                <span className="font-mono text-meta-xs text-muted-light uppercase tracking-widest block mb-3">
                  VERIFIED CHANNELS
                </span>
                <div className="flex flex-col gap-2 font-mono text-xs">
                  {siteConfig.socials.map((s) => (
                    <a
                      key={s.platform}
                      href={s.href}
                      className="border border-white/[0.06] bg-obsidian p-3 text-silver-light hover:border-white/20 hover:text-white transition-colors flex items-center justify-between focus-visible:outline-none focus-visible:ring-1 focus-visible:ring-silver"
                    >
                      <span>{s.platform} {"//"} {s.label}</span>
                      <ArrowUpRight size={12} className="text-silver-dark" />
                    </a>
                  ))}
                </div>
              </div>
            </div>

            <div className="mt-12 pt-6 border-t border-white/[0.08] font-mono text-meta-xs text-muted-light">
              LOC: {siteConfig.location} {"//"} STATUS: ACTIVE
            </div>
          </div>

          {/* Right Column: Transmission Form */}
          <div className="lg:col-span-7 border border-white/[0.08] bg-carbon p-8 sm:p-12 relative">
            <div className="flex items-center justify-between border-b border-white/[0.08] pb-4 mb-8">
              <span className="font-mono text-meta-xs text-silver-metallic uppercase tracking-widest font-semibold flex items-center gap-2">
                <Lock size={12} />
                <span>{CONTACT_ENDPOINT ? "DIRECT API TRANSMISSION" : "EMAIL DISPATCH COMPOSER"}</span>
              </span>
              <span className="font-mono text-[0.6875rem] text-muted-light">TRANSMISSION</span>
            </div>

            {status === "SUCCESS" || status === "MAILTO_READY" ? (
              <div className="py-12 flex flex-col items-center text-center gap-4">
                <div className="h-12 w-12 rounded-full border border-white/20 bg-obsidian text-white flex items-center justify-center">
                  <CheckCircle2 size={24} className="text-silver-metallic" />
                </div>
                <h3 className="font-display text-2xl font-bold uppercase text-white">
                  {status === "SUCCESS" ? "TRANSMISSION RECEIVED" : "EMAIL CLIENT READY"}
                </h3>
                <p className="font-sans text-sm text-muted-light max-w-md">
                  {status === "SUCCESS"
                    ? "Your inquiry has been transmitted. Expect a direct response."
                    : `Your default mail client was invoked for ${directEmail}${copied ? " and your brief was copied to clipboard" : ""}.`}
                </p>
                {status === "MAILTO_READY" && (
                  <div className="flex flex-wrap items-center justify-center gap-4 mt-2">
                    <a
                      href={mailtoHref}
                      className="font-mono text-meta-xs border border-white/20 bg-obsidian px-4 py-2 text-white hover:border-white transition-colors"
                    >
                      OPEN MAIL CLIENT AGAIN
                    </a>
                    <button
                      type="button"
                      onClick={handleCopy}
                      className="font-mono text-meta-xs border border-white/10 bg-obsidian px-4 py-2 text-silver-light hover:text-white inline-flex items-center gap-1.5"
                    >
                      <Copy size={12} />
                      <span>{copied ? "COPIED" : "COPY BRIEF"}</span>
                    </button>
                  </div>
                )}
                <button
                  type="button"
                  onClick={() => setStatus("IDLE")}
                  className="mt-4 font-mono text-meta-xs text-silver-light hover:text-white underline underline-offset-4"
                >
                  COMPOSE ANOTHER INQUIRY
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} className="flex flex-col gap-6" noValidate>
                <input
                  type="text"
                  name="honeypot"
                  aria-hidden="true"
                  tabIndex={-1}
                  value={formState.honeypot}
                  onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                  className="hidden"
                />

                {status === "ERROR" && (
                  <div
                    role="alert"
                    className="border border-white/20 bg-obsidian p-4 font-mono text-xs text-white flex items-center gap-2"
                  >
                    <AlertCircle size={14} className="text-silver-metallic shrink-0" />
                    <span>{errorMessage}</span>
                  </div>
                )}

                <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                  <div className="flex flex-col gap-2">
                    <label htmlFor="name" className="font-mono text-meta-xs uppercase tracking-widest text-silver-light">
                      NAME / ORGANIZATION *
                    </label>
                    <input
                      id="name"
                      type="text"
                      required
                      placeholder="Your name or company"
                      value={formState.name}
                      onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                      className="border border-white/[0.12] bg-obsidian px-4 py-3 font-mono text-xs text-white placeholder:text-muted-light focus:border-white focus:outline-none transition-colors"
                    />
                  </div>

                  <div className="flex flex-col gap-2">
                    <label htmlFor="email" className="font-mono text-meta-xs uppercase tracking-widest text-silver-light">
                      COMMUNICATION EMAIL *
                    </label>
                    <input
                      id="email"
                      type="email"
                      required
                      placeholder="name@domain.com"
                      value={formState.email}
                      onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                      className="border border-white/[0.12] bg-obsidian px-4 py-3 font-mono text-xs text-white placeholder:text-muted-light focus:border-white focus:outline-none transition-colors"
                    />
                  </div>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="service" className="font-mono text-meta-xs uppercase tracking-widest text-silver-light">
                    PRIMARY COMMISSION DOMAIN
                  </label>
                  <select
                    id="service"
                    value={formState.service}
                    onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                    className="border border-white/[0.12] bg-obsidian px-4 py-3 font-mono text-xs text-white focus:border-white focus:outline-none transition-colors"
                  >
                    <option value="FULL_STACK">FULL-STACK SYSTEMS ARCHITECTURE</option>
                    <option value="AI_SYSTEMS">AI AGENTS &amp; APPLIED INTELLIGENCE</option>
                    <option value="INTERACTIVE_3D">INTERACTIVE 3D &amp; WEBGL GRAPHICS</option>
                    <option value="ADVISORY">TECHNICAL ENGINEERING ADVISORY</option>
                  </select>
                </div>

                <div className="flex flex-col gap-2">
                  <label htmlFor="message" className="font-mono text-meta-xs uppercase tracking-widest text-silver-light">
                    PROJECT SCOPE &amp; OBJECTIVE *
                  </label>
                  <textarea
                    id="message"
                    required
                    rows={4}
                    placeholder="Describe your technical architecture requirements, timelines, and scope..."
                    value={formState.message}
                    onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                    className="border border-white/[0.12] bg-obsidian px-4 py-3 font-mono text-xs text-white placeholder:text-muted-light focus:border-white focus:outline-none transition-colors resize-none"
                  />
                </div>

                <div className="pt-2">
                  <Button
                    type="submit"
                    variant="primary"
                    size="lg"
                    disabled={status === "TRANSMITTING"}
                    className="w-full sm:w-auto"
                  >
                    {status === "TRANSMITTING" ? (
                      <span>DISPATCHING...</span>
                    ) : (
                      <span className="flex items-center gap-2">
                        <span>TRANSMIT INQUIRY</span>
                        <Send size={14} />
                      </span>
                    )}
                  </Button>
                </div>
              </form>
            )}
          </div>
        </div>
      </Container>
    </Section>
  );
};
