"use client";

import React, { useState } from "react";
import { Container } from "@/components/ui/Container";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { chaptersConfig } from "@/content/chapters";
import { Mail, CheckCircle2, AlertCircle, Send, ArrowUpRight, Github, Linkedin } from "lucide-react";

const CONTACT_ENDPOINT =
  process.env.NEXT_PUBLIC_CONTACT_ENDPOINT || "https://formspree.io/f/meagdylq";

export const ChapterContact: React.FC = () => {
  const chapter = chaptersConfig[3];
  const directEmail = "ompawar2897@gmail.com";

  const [formState, setFormState] = useState({
    name: "",
    email: "",
    service: "FULL_STACK",
    message: "",
    honeypot: "",
  });

  const [status, setStatus] = useState<"IDLE" | "TRANSMITTING" | "SUCCESS" | "ERROR">("IDLE");
  const [errorMessage, setErrorMessage] = useState("");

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
          _subject: `[INQUIRY // ${formState.service}] ${formState.name}`,
        }),
      });

      if (res.ok) {
        setStatus("SUCCESS");
      } else {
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
  };

  return (
    <section
      id="contact"
      aria-label="Chapter 04: Contact and Transmission"
      className="relative min-h-screen w-full flex flex-col justify-between pt-28 pb-20 sm:pt-32 sm:pb-24 select-none overflow-hidden"
    >
      <Container className="relative z-20 flex-1 flex flex-col justify-between">
        {/* Top Eyebrow */}
        <div className="flex items-center justify-between">
          <Eyebrow index={chapter.index} label="TRANSMISSION &amp; ENGAGEMENT" />
          <span className="font-mono text-[0.6875rem] text-silver-metallic uppercase tracking-widest">
            AVAILABLE FOR COMMISSIONS
          </span>
        </div>

        {/* Center Content: Two Column Minimal Grid */}
        <div className="my-auto py-8">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-start max-w-6xl">
            {/* Left Column: Headline & Direct Channels */}
            <div className="lg:col-span-5">
              <h2 className="font-display text-3xl sm:text-5xl font-extrabold uppercase tracking-tight text-white">
                {chapter.headline}
              </h2>
              <p className="mt-3 font-sans text-sm sm:text-base text-muted-light leading-relaxed mb-6">
                {chapter.supportLine}
              </p>

              {/* Direct Mail Pill */}
              <div className="glass-surface p-4 rounded-xl mb-6 border border-white/[0.08]">
                <span className="font-mono text-[0.625rem] text-muted uppercase tracking-widest block mb-1">
                  DIRECT TRANSMISSION
                </span>
                <a
                  href={`mailto:${directEmail}`}
                  data-cursor="pointer"
                  className="font-mono text-sm sm:text-base font-semibold text-white hover:text-silver-metallic transition-colors flex items-center gap-2"
                >
                  <Mail size={16} className="text-silver-metallic" />
                  <span>{directEmail}</span>
                </a>
              </div>

              {/* Social Channels */}
              <div className="flex flex-col gap-2 font-mono text-xs">
                <a
                  href="https://github.com/gary-production-ft"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 text-muted hover:text-white transition-colors"
                >
                  <Github size={14} />
                  <span>github.com/gary-production-ft</span>
                  <ArrowUpRight size={12} />
                </a>
                <a
                  href="https://www.linkedin.com/in/om-pawar-b6337b320/"
                  target="_blank"
                  rel="noopener noreferrer"
                  data-cursor="pointer"
                  className="inline-flex items-center gap-2 text-muted hover:text-white transition-colors"
                >
                  <Linkedin size={14} />
                  <span>linkedin.com/in/om-pawar-b6337b320</span>
                  <ArrowUpRight size={12} />
                </a>
              </div>
            </div>

            {/* Right Column: Formspree Form (Glass Surface #3) */}
            <div className="lg:col-span-7">
              <div className="glass-surface p-6 sm:p-8 rounded-2xl border border-white/[0.08]">
                {status === "SUCCESS" ? (
                  <div className="py-8 text-center">
                    <CheckCircle2 size={36} className="mx-auto text-silver-metallic mb-3" />
                    <h3 className="font-display text-xl font-bold uppercase text-white">
                      TRANSMISSION RECEIVED
                    </h3>
                    <p className="mt-2 font-mono text-xs text-muted">
                      Your inquiry has been dispatched to Om Pawar. Expected response within 24 hours.
                    </p>
                  </div>
                ) : (
                  <form onSubmit={handleSubmit} className="flex flex-col gap-4">
                    {/* Honeypot anti-spam */}
                    <input
                      type="text"
                      name="website_catch"
                      value={formState.honeypot}
                      onChange={(e) => setFormState({ ...formState, honeypot: e.target.value })}
                      className="hidden"
                      tabIndex={-1}
                      autoComplete="off"
                    />

                    {status === "ERROR" && (
                      <div className="border border-white/20 bg-obsidian/80 p-3 font-mono text-xs text-white flex items-center gap-2">
                        <AlertCircle size={14} className="text-silver-metallic shrink-0" />
                        <span>{errorMessage}</span>
                      </div>
                    )}

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="name"
                          className="font-mono text-[0.625rem] uppercase tracking-widest text-silver-light"
                        >
                          NAME / ORG *
                        </label>
                        <input
                          id="name"
                          type="text"
                          required
                          data-cursor="hidden"
                          placeholder="Your name or organization"
                          value={formState.name}
                          onChange={(e) => setFormState({ ...formState, name: e.target.value })}
                          className="border border-white/[0.12] bg-obsidian/80 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-muted focus:border-white focus:outline-none transition-colors rounded-lg"
                        />
                      </div>

                      <div className="flex flex-col gap-1.5">
                        <label
                          htmlFor="email"
                          className="font-mono text-[0.625rem] uppercase tracking-widest text-silver-light"
                        >
                          COMMUNICATION EMAIL *
                        </label>
                        <input
                          id="email"
                          type="email"
                          required
                          data-cursor="hidden"
                          placeholder="name@domain.com"
                          value={formState.email}
                          onChange={(e) => setFormState({ ...formState, email: e.target.value })}
                          className="border border-white/[0.12] bg-obsidian/80 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-muted focus:border-white focus:outline-none transition-colors rounded-lg"
                        />
                      </div>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="service"
                        className="font-mono text-[0.625rem] uppercase tracking-widest text-silver-light"
                      >
                        COMMISSION DOMAIN
                      </label>
                      <select
                        id="service"
                        value={formState.service}
                        onChange={(e) => setFormState({ ...formState, service: e.target.value })}
                        className="border border-white/[0.12] bg-obsidian/80 px-3.5 py-2.5 font-mono text-xs text-white focus:border-white focus:outline-none transition-colors rounded-lg"
                      >
                        <option value="FULL_STACK">FULL-STACK SYSTEMS ARCHITECTURE</option>
                        <option value="MERN_SYSTEMS">MERN STACK APPLICATIONS</option>
                        <option value="INTERACTIVE_3D">INTERACTIVE 3D &amp; WEBGL</option>
                        <option value="ADVISORY">TECHNICAL ENGINEERING ADVISORY</option>
                      </select>
                    </div>

                    <div className="flex flex-col gap-1.5">
                      <label
                        htmlFor="message"
                        className="font-mono text-[0.625rem] uppercase tracking-widest text-silver-light"
                      >
                        PROJECT SCOPE &amp; OBJECTIVE *
                      </label>
                      <textarea
                        id="message"
                        required
                        rows={3}
                        data-cursor="hidden"
                        placeholder="Describe your technical requirements, scope, and timeline..."
                        value={formState.message}
                        onChange={(e) => setFormState({ ...formState, message: e.target.value })}
                        className="border border-white/[0.12] bg-obsidian/80 px-3.5 py-2.5 font-mono text-xs text-white placeholder:text-muted focus:border-white focus:outline-none transition-colors resize-none rounded-lg"
                      />
                    </div>

                    <div className="pt-2">
                      <button
                        type="submit"
                        disabled={status === "TRANSMITTING"}
                        data-cursor="pointer"
                        data-magnetic="true"
                        className="w-full sm:w-auto inline-flex items-center justify-center gap-2 border border-white/20 bg-white text-obsidian px-6 py-2.5 font-mono text-xs font-bold uppercase tracking-widest hover:bg-silver hover:border-white transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-silver"
                      >
                        <span>
                          {status === "TRANSMITTING" ? "TRANSMITTING..." : "TRANSMIT INQUIRY"}
                        </span>
                        <Send size={13} />
                      </button>
                    </div>
                  </form>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Bottom Bar Footer (Simple Minimal Ending) */}
        <div className="flex flex-col sm:flex-row items-center justify-between border-t border-white/[0.08] pt-6 font-mono text-meta-xs text-muted">
          <div>&copy; {new Date().getFullYear()} OM PAWAR. ALL RIGHTS RESERVED.</div>
          <div className="mt-2 sm:mt-0 text-silver-dark">
            BUILT WITH PRECISION &bull; MONOCHROME CORE &bull; THREE.JS
          </div>
        </div>
      </Container>
    </section>
  );
};
