import { CheckCircle, Warning, VideoCamera } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

const ADVANCED = [
  "CSIA Level 2 certification",
  "Completed or currently enrolled in the CSIA Level 3 Ski or Teach course",
  "Confident parallel skiing on black terrain",
  "Pre-camp video submission required",
];

const EXPERT = [
  "CSIA Level 3 certification (minimum)",
  "Actively training toward CSIA Level 4 or equivalent",
  "Strong technical proficiency on all terrain",
  "Pre-camp video submission required",
];

function Block({ title, label, items, accent, testid }) {
  return (
    <div data-testid={testid} className="border border-[#1A253D] bg-[#0B111F] p-8 md:p-10 relative">
      <div className={`font-mono-overline mb-4 ${accent}`}>{label}</div>
      <div className="font-display text-5xl md:text-6xl text-white mb-8 leading-none">{title}</div>
      <ul className="space-y-4">
        {items.map((t) => (
          <li key={t} className="flex items-start gap-3 text-white/85">
            <CheckCircle size={22} weight="duotone" className={accent + " shrink-0 mt-0.5"} />
            <span className="text-sm md:text-base leading-relaxed">{t}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function AbilityLevels() {
  return (
    <div data-testid="ability-page" className="pt-16">
      <section className="pt-20 pb-12 border-b border-[#1A253D] relative overflow-hidden">
        <div className="absolute inset-0 grid-skeleton opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="font-mono-overline text-[#5AC8FA] mb-5">Prerequisites</div>
          <h1 className="font-display text-white text-[56px] md:text-[112px] leading-[0.88]">
            ABILITY<br />LEVELS.
          </h1>
          <p className="text-white/70 max-w-2xl mt-6 leading-relaxed">
            To keep groups tight, safe and technically matched, every participant is placed into one of two streams. Requirements are not suggestions.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid md:grid-cols-2 gap-6">
          <Block title="ADVANCED" label="Stream · 01" accent="text-[#5AC8FA]" items={ADVANCED} testid="advanced-block" />
          <Block title="EXPERT" label="Stream · 02" accent="text-white" items={EXPERT} testid="expert-block" />
        </div>
      </section>

      <section className="py-16 border-t border-[#1A253D]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid md:grid-cols-12 gap-6 items-start">
          <div className="md:col-span-6 border border-[#FF3B30]/40 p-8 bg-[#0B111F]">
            <Warning size={28} weight="duotone" className="text-[#FF3B30]" />
            <div className="font-display text-3xl text-white mt-4">MISMATCHED GROUPS COMPROMISE SAFETY.</div>
            <p className="text-white/70 mt-4 text-sm leading-relaxed">
              If you submit inaccurate ability information we reserve the right to reassign or remove you from the camp. Small-group training only works when every member is at the declared level.
            </p>
          </div>
          <div className="md:col-span-6 border border-[#1A253D] p-8 bg-[#0B111F]">
            <VideoCamera size={28} weight="duotone" className="text-[#5AC8FA]" />
            <div className="font-display text-3xl text-white mt-4">VIDEO CONFIRMS PLACEMENT.</div>
            <p className="text-white/70 mt-4 text-sm leading-relaxed">
              Every participant submits a short pre-camp video so that a coach can confirm your group before arrival. It’s a 5-minute task that protects your experience.
            </p>
            <Link to="/video-submission" className="btn-sharp ghost mt-6" data-testid="ability-video-link">
              Video submission rules
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
