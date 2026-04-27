import { Link } from "react-router-dom";
import { ArrowRight, Snowflake, Mountains, Target, VideoCamera, Certificate, UsersFour } from "@phosphor-icons/react";
import { COACHES, CAMPS_META } from "../lib/camps";

function Stat({ value, label, testid }) {
  return (
    <div className="border border-[#1A253D] p-5" data-testid={testid}>
      <div className="font-display text-4xl md:text-5xl text-white">{value}</div>
      <div className="font-mono-overline text-[#5AC8FA] mt-2">{label}</div>
    </div>
  );
}

export default function Home() {
  return (
    <div data-testid="home-page" className="pt-16">
      {/* HERO */}
      <section className="relative h-[92vh] min-h-[640px] w-full overflow-hidden">
        <img
          src="https://images.pexels.com/photos/14971519/pexels-photo-14971519.jpeg"
          alt="Lake Louise winter landscape"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(90deg, #050811 0%, rgba(5,8,17,0.88) 40%, rgba(5,8,17,0.35) 80%, rgba(5,8,17,0) 100%)",
          }}
        />
        <div className="absolute inset-0 grid-skeleton opacity-40" />

        <div className="relative z-10 h-full mx-auto max-w-[1440px] px-6 md:px-10 flex flex-col justify-end pb-16">
          <div className="flex items-center gap-3 mb-6">
            <Snowflake size={16} className="text-[#5AC8FA]" weight="bold" />
            <div className="font-mono-overline text-[#5AC8FA]">Lake Louise · Alberta · Canada</div>
          </div>
          <h1 className="font-display text-white text-[64px] md:text-[120px] lg:text-[148px] leading-[0.88] tracking-[-0.03em] max-w-[1100px]">
            TECHNICAL<br />
            <span className="text-[#5AC8FA]">SKI</span> TRAINING<br />
            FOR THE 1%.
          </h1>
          <p className="text-white/75 text-base md:text-lg max-w-xl mt-8 leading-relaxed">
            Biomechanics-driven coaching from CSIA Level 4 Examiners. Small groups — max four skiers. Engineered for advanced and expert performance.
          </p>
          <div className="mt-10 flex flex-wrap items-center gap-4">
            <Link to="/camps" data-testid="hero-view-camps" className="btn-sharp primary">
              View Camps <ArrowRight size={16} weight="bold" />
            </Link>
            <Link to="/registration" data-testid="hero-register" className="btn-sharp ghost">
              Register Now
            </Link>
          </div>
        </div>

        <div className="absolute bottom-0 left-0 right-0 z-10 border-t border-white/10 bg-[#050811]/70 backdrop-blur">
          <div className="mx-auto max-w-[1440px] px-6 md:px-10 py-4 flex items-center justify-between text-white/70 text-xs">
            <div className="font-mono-overline">SCROLL ↓ · ENGAGED AT EDGE</div>
            <div className="hidden md:flex items-center gap-6 font-mono-overline">
              <span>MAX 4 PARTICIPANTS</span>
              <span>CSIA L4 EXAMINERS</span>
              <span>EST. LAKE LOUISE</span>
            </div>
          </div>
        </div>
      </section>

      {/* MARQUEE */}
      <section className="border-y border-[#1A253D] py-6 overflow-hidden">
        <div className="marquee-track flex gap-12 whitespace-nowrap">
          {Array.from({ length: 2 }).map((_, r) => (
            <div key={r} className="flex gap-12 items-center shrink-0">
              {[
                "CSIA LEVEL 4 EXAMINERS",
                "2027 INTERSKI TEAM",
                "MAX 4 PER GROUP",
                "BIOMECHANICS DRIVEN",
                "VIDEO MOVEMENT ANALYSIS",
                "LAKE LOUISE · ALBERTA",
              ].map((t) => (
                <span key={t} className="font-display text-3xl md:text-4xl text-white/80">
                  {t} <span className="text-[#5AC8FA]">◆</span>
                </span>
              ))}
            </div>
          ))}
        </div>
      </section>

      {/* VALUE PROPOSITION GRID */}
      <section className="py-24 md:py-32">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-8">
            <div className="md:col-span-5">
              <div className="font-mono-overline text-[#5AC8FA] mb-5">The Program · 01</div>
              <h2 className="font-display text-5xl md:text-6xl text-white">
                COACHING<br />ENGINEERED<br />AROUND MOVEMENT.
              </h2>
            </div>
            <div className="md:col-span-7 grid grid-cols-2 gap-5">
              <Stat value="4" label="Max per group" testid="stat-group-size" />
              <Stat value="L4" label="CSIA examiner coaches" testid="stat-coaches" />
              <Stat value="6" label="Specialist camps" testid="stat-camps" />
              <Stat value="2027" label="Interski team" testid="stat-interski" />
            </div>
          </div>

          <div className="grid md:grid-cols-3 gap-0 mt-16 border border-[#1A253D]">
            {[
              { icon: UsersFour, title: "Small Group Format", body: "Never more than four skiers per coach. Maximum feedback loops, minimum wait time. Every run is coached." },
              { icon: Target, title: "Biomechanics-Driven", body: "Movement patterns diagnosed with video, corrected with tactical drills, locked in with pressure and edge work." },
              { icon: Certificate, title: "Examiner-Level Coaching", body: "Every coach on staff is a CSIA Level 4 Examiner. The same people who evaluate instructors are now training you." },
            ].map((f, i) => (
              <div key={i} className={`p-8 md:p-10 ${i !== 2 ? "md:border-r" : ""} border-[#1A253D]`}>
                <f.icon size={32} className="text-[#5AC8FA]" weight="duotone" />
                <div className="font-display text-2xl text-white mt-6">{f.title}</div>
                <p className="text-white/60 text-sm leading-relaxed mt-3">{f.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CAMP PREVIEW */}
      <section className="py-24 md:py-32 border-t border-[#1A253D]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="flex items-end justify-between flex-wrap gap-6 mb-12">
            <div>
              <div className="font-mono-overline text-[#5AC8FA] mb-4">Camps · 02</div>
              <h2 className="font-display text-5xl md:text-6xl text-white max-w-2xl">SIX SPECIALIST CAMPS. TWO DAYS. ZERO FLUFF.</h2>
            </div>
            <Link to="/camps" className="btn-sharp ghost" data-testid="home-view-all-camps">
              View all camps <ArrowRight size={16} weight="bold" />
            </Link>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {Object.values(CAMPS_META).map((c) => (
              <Link
                to={`/camps/${c.id}`}
                key={c.id}
                data-testid={`home-camp-card-${c.id}`}
                className="group border border-[#1A253D] hover:border-[#5AC8FA] transition-all block bg-[#0B111F]"
              >
                <div className="aspect-[4/3] overflow-hidden relative">
                  <img src={c.image} alt={c.short} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#050811] via-transparent to-transparent" />
                </div>
                <div className="p-6">
                  <div className="font-mono-overline text-[#5AC8FA] mb-3">{c.tag}</div>
                  <div className="font-display text-2xl text-white">{c.short} Camp</div>
                  <div className="flex items-center justify-between mt-4 text-white/60 text-xs font-mono-overline">
                    <span>2 Days</span>
                    <span className="group-hover:text-[#5AC8FA]">Details →</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* COACHES PREVIEW */}
      <section className="py-24 md:py-32 border-t border-[#1A253D]">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="grid md:grid-cols-12 gap-10">
            <div className="md:col-span-4">
              <div className="font-mono-overline text-[#5AC8FA] mb-4">Coaches · 03</div>
              <h2 className="font-display text-5xl text-white leading-none">BUILT BY EXAMINERS.</h2>
              <p className="text-white/60 mt-6 text-sm leading-relaxed">
                Four CSIA Level 4 Examiners. Interski Team members. Head Trainers. These aren’t coaches who passed — these are the coaches who grade the pass.
              </p>
              <Link to="/coaches" className="btn-sharp ghost mt-8" data-testid="home-meet-coaches">
                Meet the team <ArrowRight size={16} weight="bold" />
              </Link>
            </div>
            <div className="md:col-span-8 grid grid-cols-2 md:grid-cols-4 gap-4">
              {COACHES.map((c) => (
                <div key={c.id} className="border border-[#1A253D] bg-[#0B111F]" data-testid={`home-coach-${c.id}`}>
                  <div className="aspect-[3/4] overflow-hidden">
                    <img src={c.image} alt={c.name} className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-500" />
                  </div>
                  <div className="p-4">
                    <div className="font-display text-lg text-white leading-none">{c.name}</div>
                    <div className="font-mono-overline text-[#5AC8FA] mt-2 text-[10px]">CSIA L4</div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA BAND */}
      <section className="py-20 border-t border-[#1A253D] relative overflow-hidden">
        <img
          src="https://images.pexels.com/photos/18351627/pexels-photo-18351627.jpeg"
          alt="Expert skier"
          className="absolute inset-0 w-full h-full object-cover opacity-40"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-[#050811] via-[#050811]/80 to-transparent" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10 grid md:grid-cols-2 gap-8 items-center">
          <div>
            <div className="font-mono-overline text-[#5AC8FA] mb-4">Next Step</div>
            <h2 className="font-display text-5xl md:text-6xl text-white leading-none">READY TO RAISE YOUR CEILING?</h2>
            <p className="text-white/70 mt-5 max-w-md text-sm">Submit a pre-camp video. Get placed into the right group. Train with examiners at Lake Louise.</p>
          </div>
          <div className="flex md:justify-end">
            <div className="flex flex-wrap gap-4">
              <Link to="/video-submission" className="btn-sharp ghost" data-testid="cta-video">
                <VideoCamera size={16} weight="bold" /> Video requirements
              </Link>
              <Link to="/registration" className="btn-sharp primary" data-testid="cta-register">
                <Mountains size={16} weight="bold" /> Register
              </Link>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
