import { VideoCamera, CheckCircle, Link as LinkIcon } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const CHECKLIST = [
  "90 seconds to 3 minutes total length",
  "Side view and front view footage on intermediate to black terrain",
  "Medium-radius turns in a consistent pitch",
  "At least one run showing your current rhythm and flow",
  "Phone video is acceptable — no editing or music required",
];

export default function VideoSubmission() {
  return (
    <div data-testid="video-submission-page" className="pt-16">
      <section className="pt-20 pb-14 border-b border-[#1A253D] relative">
        <div className="absolute inset-0 grid-skeleton opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 grid md:grid-cols-12 gap-10">
          <div className="md:col-span-7">
            <div className="font-mono-overline text-[#5AC8FA] mb-5">Protocol</div>
            <h1 className="font-display text-white text-[56px] md:text-[112px] leading-[0.88]">
              PRE-CAMP<br />VIDEO.
            </h1>
            <p className="text-white/70 max-w-xl mt-6 leading-relaxed">
              All participants submit a short video before the camp for grouping confirmation. This keeps pacing, safety and training intensity dialed across the whole group.
            </p>
            <Link to="/registration" className="btn-sharp primary mt-8" data-testid="video-submit-cta">
              Submit during registration
            </Link>
          </div>
          <div className="md:col-span-5 border border-[#1A253D] bg-[#0B111F] p-8">
            <VideoCamera size={36} weight="duotone" className="text-[#5AC8FA]" />
            <div className="font-display text-3xl text-white mt-4">CHECKLIST</div>
            <ul className="mt-5 space-y-3">
              {CHECKLIST.map((t) => (
                <li key={t} className="flex gap-3 text-white/85 text-sm">
                  <CheckCircle size={18} weight="duotone" className="text-[#5AC8FA] shrink-0 mt-0.5" />
                  <span>{t}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid md:grid-cols-3 gap-0 border border-[#1A253D]">
          {[
            { n: "01", t: "Record on a typical run", d: "Intermediate/black, medium-radius, consistent pitch. Phone camera is fine." },
            { n: "02", t: "Upload to YouTube, Vimeo or Drive", d: "Make sure the link is set to public or anyone-with-link view access." },
            { n: "03", t: "Paste the URL during registration", d: "A coach reviews and confirms your stream inside 48 hours." },
          ].map((s, i) => (
            <div key={s.n} className={`p-8 md:p-10 ${i !== 2 ? "md:border-r" : ""} border-[#1A253D]`} data-testid={`video-step-${s.n}`}>
              <div className="font-display text-6xl text-[#5AC8FA] leading-none">{s.n}</div>
              <div className="font-display text-2xl text-white mt-4">{s.t}</div>
              <p className="text-white/60 text-sm mt-3 leading-relaxed">{s.d}</p>
            </div>
          ))}
        </div>

        <div className="mx-auto max-w-[1440px] px-6 md:px-10 mt-12">
          <div className="border border-[#1A253D] bg-[#0B111F] p-8 flex flex-wrap items-center justify-between gap-6">
            <div className="flex items-center gap-4">
              <LinkIcon size={26} weight="duotone" className="text-[#5AC8FA]" />
              <div>
                <div className="font-mono-overline text-[#5AC8FA] mb-1">Accepted hosts</div>
                <div className="text-white/85 text-sm">YouTube (unlisted) · Vimeo · Google Drive (shareable link)</div>
              </div>
            </div>
            <Link to="/registration" className="btn-sharp ghost" data-testid="video-register-link">
              Go to registration
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
