import { COACHES } from "../lib/camps";
import { Certificate, Flag, Mountains } from "@phosphor-icons/react";
import { Link } from "react-router-dom";

export default function Coaches() {
  return (
    <div data-testid="coaches-page" className="pt-16">
      <section className="relative pt-20 pb-16 border-b border-[#1A253D]">
        <div className="absolute inset-0 grid-skeleton opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="font-mono-overline text-[#5AC8FA] mb-5">Dossier · The Team</div>
          <h1 className="font-display text-white text-[64px] md:text-[120px] leading-[0.88]">
            COACHED BY<br /><span className="text-[#5AC8FA]">EXAMINERS.</span>
          </h1>
          <p className="text-white/70 max-w-xl mt-6 text-base leading-relaxed">
            Every coach on staff is a CSIA Level 4 Examiner with national and international leadership roles. You are trained by the people who grade the pass.
          </p>
        </div>
      </section>

      <section className="py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid md:grid-cols-2 gap-6">
          {COACHES.map((c, i) => (
            <div
              key={c.id}
              data-testid={`coach-card-${c.id}`}
              className="group border border-[#1A253D] bg-[#0B111F] hover:border-[#5AC8FA] transition-all"
            >
              <div className="grid md:grid-cols-5">
                <div className="md:col-span-2 relative aspect-[3/4] md:aspect-auto overflow-hidden bg-[#050811]">
                  <img src={c.image} alt={c.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700" />
                </div>
                <div className="md:col-span-3 p-8 flex flex-col">
                  <div className="font-mono-overline text-[#5AC8FA] mb-3">Dossier · 0{i + 1}</div>
                  <div className="font-display text-4xl md:text-5xl text-white leading-none">{c.name}</div>
                  <div className="flex items-center gap-2 mt-4 text-[#5AC8FA]">
                    <Certificate size={18} weight="bold" />
                    <span className="font-mono-overline">{c.title}</span>
                  </div>
                  <ul className="mt-6 space-y-3">
                    {c.roles.map((r) => (
                      <li key={r} className="flex items-start gap-3 text-white/80 text-sm">
                        <Flag size={16} weight="bold" className="text-[#5AC8FA] mt-0.5 shrink-0" />
                        <span>{r}</span>
                      </li>
                    ))}
                  </ul>
                  <div className="mt-auto pt-8 border-t border-[#1A253D]">
                    <div className="font-mono-overline text-white/50 mb-3">Specialties</div>
                    <div className="flex flex-wrap gap-2">
                      {c.specialties.map((s) => (
                        <span key={s} className="border border-[#1A253D] px-3 py-1.5 text-xs text-white/80">{s}</span>
                      ))}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="py-20 border-t border-[#1A253D]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 flex flex-wrap items-center justify-between gap-6">
          <div>
            <div className="font-mono-overline text-[#5AC8FA] mb-3">Ready to train</div>
            <h2 className="font-display text-4xl md:text-5xl text-white">TRAIN WITH THE TEAM.</h2>
          </div>
          <Link to="/camps" className="btn-sharp primary" data-testid="coaches-see-camps">
            See available camps <Mountains size={16} weight="bold" />
          </Link>
        </div>
      </section>
    </div>
  );
}
