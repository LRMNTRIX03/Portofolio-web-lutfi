import { useState } from "react";
import {
  Check,
  Copy,
  Download,
  Mail,
  MapPin,
  Phone,
  Send,
} from "lucide-react";
import type { HeroData } from "../data/hero";
import SectionHeading from "./ui/SectionHeading";
import Reveal from "./ui/Reveal";
import cv from "../assets/cv/CV_Lutfi_Rizaldi_Mahida.pdf";

interface ContactProps {
  hero: HeroData;
}

interface ContactRowProps {
  icon: typeof Mail;
  label: string;
  value: string;
  href: string;
  copied?: boolean;
  onCopy?: () => void;
  external?: boolean;
}

const ContactRow = ({
  icon: Icon,
  label,
  value,
  href,
  copied,
  onCopy,
  external,
}: ContactRowProps) => {
  return (
    <div className="flex items-center gap-3 rounded-2xl border border-white/[0.07] bg-white/[0.025] p-4">
      <div className="grid h-10 w-10 shrink-0 place-items-center rounded-xl border border-white/[0.06] bg-white/[0.03] text-zinc-400">
        <Icon className="h-[18px] w-[18px]" />
      </div>

      <div className="min-w-0 flex-1">
        <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-zinc-400">
          {label}
        </p>
        <a
          href={href}
          target={external ? "_blank" : undefined}
          rel={external ? "noopener noreferrer" : undefined}
          className="mt-0.5 block truncate text-sm font-medium text-zinc-200 transition-colors hover:text-emerald-300"
        >
          {value}
        </a>
      </div>

      {onCopy && (
        <button
          type="button"
          onClick={onCopy}
          className="grid h-9 w-9 shrink-0 place-items-center rounded-xl border border-white/[0.07] bg-white/[0.03] text-zinc-400 transition-colors hover:border-emerald-400/25 hover:text-emerald-300"
          aria-label={copied ? "Email copied" : "Copy email address"}
        >
          {copied ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
        </button>
      )}
    </div>
  );
};

const Contact = ({ hero }: ContactProps) => {
  const [copied, setCopied] = useState(false);

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(hero.email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${hero.email}`;
    }
  };

  const mapHref = `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    hero.location
  )}`;

  return (
    <section id="contact" className="relative border-t border-white/[0.06] py-24 sm:py-28 lg:py-32">
      <div className="mx-auto w-full max-w-6xl px-5 sm:px-8">
        <SectionHeading
          index="07"
          eyebrow="Contact"
          title="Let's build something reliable."
          description="I'm open to backend and full-stack opportunities. If you're hiring or have a problem worth solving, I'd be glad to hear from you."
        />

        <Reveal>
          <div className="relative overflow-hidden rounded-[2rem] border border-emerald-400/15 bg-gradient-to-br from-emerald-400/[0.08] via-white/[0.02] to-cyan-400/[0.05] p-6 sm:p-8 lg:p-10">
            <div
              className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-emerald-400/[0.1] blur-[90px]"
              aria-hidden="true"
            />
            <div
              className="pointer-events-none absolute inset-0 bg-grid opacity-20"
              aria-hidden="true"
            />

            <div className="relative grid gap-8 lg:grid-cols-2 lg:gap-12">
              <div className="flex flex-col justify-center">
                <p className="text-[10px] font-semibold uppercase tracking-[0.2em] text-emerald-300/80">
                  Start a conversation
                </p>
                <h3 className="mt-3 font-display text-2xl font-semibold text-white sm:text-3xl">
                  The fastest way to reach me is email.
                </h3>
                <p className="mt-3 max-w-md text-sm leading-6 text-zinc-400">
                  Share a little about the role or project, and I'll get back to
                  you with a clear response. My full CV is one click away.
                </p>

                <div className="mt-6 flex flex-wrap gap-3">
                  <a
                    href={`mailto:${hero.email}`}
                    className="inline-flex items-center gap-2 rounded-full bg-emerald-400 px-5 py-3 text-sm font-semibold text-emerald-950 transition-colors hover:bg-emerald-300"
                  >
                    <Send className="h-4 w-4" />
                    Email me
                  </a>
                  <a
                    href={cv}
                    download="CV_Lutfi_Rizaldi_Mahida.pdf"
                    className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.04] px-5 py-3 text-sm font-semibold text-zinc-100 transition-colors hover:border-white/20 hover:bg-white/[0.07]"
                  >
                    <Download className="h-4 w-4" />
                    Download CV
                  </a>
                </div>

                <div className="mt-7 flex items-center gap-2">
                  {hero.socials.map(({ label, href, icon: Icon }) => (
                    <a
                      key={label}
                      href={href}
                      target={href.startsWith("mailto:") ? undefined : "_blank"}
                      rel={href.startsWith("mailto:") ? undefined : "noopener noreferrer"}
                      aria-label={label}
                      className="grid h-10 w-10 place-items-center rounded-xl border border-white/10 bg-white/[0.03] text-zinc-400 transition-colors hover:border-emerald-400/30 hover:text-emerald-300"
                    >
                      <Icon className="h-[18px] w-[18px]" />
                    </a>
                  ))}
                </div>
              </div>

              <div className="space-y-2.5">
                <ContactRow
                  icon={Mail}
                  label="Email"
                  value={hero.email}
                  href={`mailto:${hero.email}`}
                  copied={copied}
                  onCopy={handleCopyEmail}
                />
                <ContactRow
                  icon={Phone}
                  label="Phone"
                  value={hero.phone}
                  href={`tel:${hero.phone.replace(/\s/g, "")}`}
                />
                <ContactRow
                  icon={MapPin}
                  label="Location"
                  value={hero.location}
                  href={mapHref}
                  external
                />
              </div>
            </div>

            <div className="relative mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-white/[0.08] pt-5">
              <p className="inline-flex items-center gap-2 text-xs text-emerald-300">
                <span className="relative flex h-2 w-2">
                  <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-60" />
                  <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
                </span>
                Available for full-time backend & full-stack roles
              </p>
              <p className="text-[11px] text-zinc-400">
                Based in Tangerang Selatan · Open to on-site, hybrid, or remote
              </p>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
};

export default Contact;
