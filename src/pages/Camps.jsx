import { useEffect, useState } from "react";
import { Link, useParams, useNavigate } from "react-router-dom";
import { ArrowRight, CheckCircle, Snowflake, UsersFour, Clock } from "@phosphor-icons/react";
import { listCamps, createCheckoutSession } from "../lib/api";
import { CAMPS_META } from "../lib/camps";
import { toast } from "sonner";

function AvailabilityBadge({ availability }) {
  return (
    <div className="flex gap-2 flex-wrap">
      {availability.includes("advanced") && (
        <span className="font-mono-overline border border-[#5AC8FA]/60 text-[#5AC8FA] px-2 py-1">Advanced</span>
      )}
      {availability.includes("expert") && (
        <span className="font-mono-overline border border-white/50 text-white px-2 py-1">Expert</span>
      )}
    </div>
  );
}

export function CampsList() {
  const [camps, setCamps] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    listCamps()
      .then(setCamps)
      .catch(() => toast.error("Failed to load camps"))
      .finally(() => setLoading(false));
  }, []);

  return (
    <div data-testid="camps-page" className="pt-16">
      <section className="pt-20 pb-12 border-b border-[#1A253D] relative">
        <div className="absolute inset-0 grid-skeleton opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="font-mono-overline text-[#5AC8FA] mb-5">Programs</div>
          <h1 className="font-display text-white text-[56px] md:text-[112px] leading-[0.88]">CAMPS.</h1>
          <p className="text-white/70 max-w-2xl mt-6 leading-relaxed">
            Six 2-day specialist camps. Small groups. Technical focus. Each camp targets a specific aspect of performance.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10">
          {loading ? (
            <div className="text-white/60 font-mono-overline">Loading camps…</div>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {camps.map((c, i) => {
                const meta = CAMPS_META[c.id] || {};
                return (
                  <Link
                    key={c.id}
                    to={`/camps/${c.id}`}
                    data-testid={`camp-card-${c.id}`}
                    className="group border border-[#1A253D] hover:border-[#5AC8FA] bg-[#0B111F] transition-all block"
                  >
                    <div className="grid grid-cols-5">
                      <div className="col-span-2 aspect-square overflow-hidden">
                        <img src={meta.image} alt={c.name} className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-500" />
                      </div>
                      <div className="col-span-3 p-6 flex flex-col">
                        <div className="flex items-center justify-between">
                          <div className="font-mono-overline text-[#5AC8FA]">Camp · 0{i + 1}</div>
                          <AvailabilityBadge availability={c.availability} />
                        </div>
                        <div className="font-display text-2xl md:text-3xl text-white mt-3 leading-none">{c.name}</div>
                        <p className="text-white/60 text-xs md:text-sm leading-relaxed mt-3 line-clamp-3">{c.summary}</p>
                        <div className="mt-auto pt-4 flex items-center justify-between text-xs text-white/70">
                          <span className="flex items-center gap-1.5 font-mono-overline"><Clock size={14} /> 2 Days</span>
                          <span className="flex items-center gap-1.5 font-mono-overline"><UsersFour size={14} /> Max 4</span>
                          <span className="font-display text-lg text-white">
                            ${c.price_deposit.toFixed(0)}<span className="text-[10px] text-white/50 ml-1">deposit</span>
                          </span>
                        </div>
                      </div>
                    </div>
                  </Link>
                );
              })}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

export function CampDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const [camps, setCamps] = useState([]);
  const [paying, setPaying] = useState(false);

  useEffect(() => {
    listCamps().then(setCamps).catch(() => toast.error("Failed to load camp"));
  }, []);

  const camp = camps.find((c) => c.id === id);
  const meta = CAMPS_META[id] || {};

  async function handlePay(payment_type) {
    if (!camp) return;
    setPaying(true);
    try {
      const origin = window.location.origin;
      const { url } = await createCheckoutSession({
        camp_id: camp.id,
        payment_type,
        origin_url: origin,
      });
      window.location.href = url;
    } catch (e) {
      toast.error("Unable to start checkout. Please try again.");
      setPaying(false);
    }
  }

  if (!camps.length) {
    return <div className="pt-32 px-6 text-white/60 font-mono-overline">Loading…</div>;
  }
  if (!camp) {
    return (
      <div className="pt-32 px-6 text-center">
        <div className="font-display text-4xl text-white">Camp not found.</div>
        <Link to="/camps" className="btn-sharp ghost mt-6">Back to camps</Link>
      </div>
    );
  }

  return (
    <div data-testid={`camp-detail-${camp.id}`} className="pt-16">
      <section className="relative h-[60vh] min-h-[420px] overflow-hidden border-b border-[#1A253D]">
        <img src={meta.image} alt={camp.name} className="absolute inset-0 w-full h-full object-cover" />
        <div className="absolute inset-0" style={{ background: "linear-gradient(90deg, #050811 0%, rgba(5,8,17,0.8) 50%, rgba(5,8,17,0.4) 100%)" }} />
        <div className="relative z-10 h-full mx-auto max-w-[1440px] px-6 md:px-10 flex flex-col justify-end pb-14">
          <div className="font-mono-overline text-[#5AC8FA] mb-3">{meta.tag}</div>
          <h1 className="font-display text-white text-[44px] md:text-[96px] leading-[0.9] max-w-4xl">{camp.name.toUpperCase()}</h1>
          <div className="mt-4"><AvailabilityBadge availability={camp.availability} /></div>
        </div>
      </section>

      <section className="py-16 md:py-20">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <div className="lg:col-span-7">
            <div className="font-mono-overline text-[#5AC8FA] mb-4">Brief</div>
            <p className="text-white/85 text-lg leading-relaxed">{camp.summary}</p>

            <div className="mt-12">
              <div className="font-mono-overline text-[#5AC8FA] mb-4">Technical Focus</div>
              <ul className="grid sm:grid-cols-2 gap-3">
                {camp.focus.map((f) => (
                  <li key={f} className="border border-[#1A253D] p-4 flex items-start gap-3 bg-[#0B111F]">
                    <CheckCircle size={18} weight="duotone" className="text-[#5AC8FA] mt-0.5" />
                    <span className="text-white/85 text-sm">{f}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          <div className="lg:col-span-5">
            <div className="border border-[#1A253D] bg-[#0B111F] p-8 sticky top-24">
              <div className="font-mono-overline text-[#5AC8FA] mb-3">Book this camp</div>
              <div className="font-display text-4xl md:text-5xl text-white leading-none">${camp.price_full.toFixed(0)}<span className="text-sm text-white/50 ml-2">{camp.currency.toUpperCase()}</span></div>
              <div className="flex gap-4 mt-4 text-white/70 text-sm">
                <span className="flex items-center gap-1.5 font-mono-overline"><Clock size={14} /> {camp.duration_days} Days</span>
                <span className="flex items-center gap-1.5 font-mono-overline"><UsersFour size={14} /> Max 4</span>
                <span className="flex items-center gap-1.5 font-mono-overline"><Snowflake size={14} /> Lake Louise</span>
              </div>

              <div className="mt-6 space-y-3">
                <button
                  onClick={() => handlePay("deposit")}
                  disabled={paying}
                  data-testid="pay-deposit-btn"
                  className="btn-sharp primary w-full justify-center"
                >
                  Pay deposit · ${camp.price_deposit.toFixed(0)} <ArrowRight size={16} weight="bold" />
                </button>
                <button
                  onClick={() => handlePay("full")}
                  disabled={paying}
                  data-testid="pay-full-btn"
                  className="btn-sharp ghost w-full justify-center"
                >
                  Pay in full · ${camp.price_full.toFixed(0)}
                </button>
                <button
                  onClick={() => navigate(`/registration?camp=${camp.id}`)}
                  data-testid="camp-register-first"
                  className="w-full text-center font-mono-overline text-white/60 hover:text-[#5AC8FA] pt-2"
                >
                  or register first →
                </button>
              </div>

              <p className="text-white/50 text-xs mt-6 leading-relaxed">
                Payment is processed securely by Stripe. Waiver and pre-camp video are collected at registration.
              </p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
