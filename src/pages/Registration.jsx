import { useEffect, useState } from "react";
import { useSearchParams, useNavigate, Link } from "react-router-dom";
import { listCamps, createRegistration, createCheckoutSession } from "../lib/api";
import { toast } from "sonner";
import { CheckCircle, ShieldCheck, VideoCamera, ArrowRight } from "@phosphor-icons/react";

const INITIAL = {
  full_name: "",
  email: "",
  phone: "",
  camp_id: "",
  ability_level: "",
  certification: "",
  video_url: "",
  notes: "",
  waiver_accepted: false,
};

function fieldClass() {
  return "w-full bg-[#0B111F] border border-[#1A253D] text-white px-4 py-3 outline-none rounded-none focus:border-[#0A84FF] focus:ring-2 focus:ring-[#0A84FF]/40 placeholder-white/30";
}

export default function Registration() {
  const [camps, setCamps] = useState([]);
  const [params] = useSearchParams();
  const [form, setForm] = useState({ ...INITIAL, camp_id: params.get("camp") || "" });
  const [submitting, setSubmitting] = useState(false);
  const [registered, setRegistered] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    listCamps().then(setCamps).catch(() => toast.error("Failed to load camps"));
  }, []);

  const selectedCamp = camps.find((c) => c.id === form.camp_id);
  const validLevels = selectedCamp ? selectedCamp.availability : ["advanced", "expert"];

  function update(key, value) {
    setForm((f) => ({ ...f, [key]: value }));
  }

  async function submit(e) {
    e.preventDefault();
    if (!form.camp_id) return toast.error("Select a camp");
    if (!validLevels.includes(form.ability_level))
      return toast.error(`This camp is only available for: ${validLevels.join(", ")}`);
    if (!form.waiver_accepted) return toast.error("You must accept the liability waiver");
    if (!form.video_url.trim()) return toast.error("Pre-camp video URL is required");

    setSubmitting(true);
    try {
      const reg = await createRegistration(form);
      setRegistered(reg);
      toast.success("Registration received. Proceeding to payment…");
    } catch (err) {
      const msg = err?.response?.data?.detail || "Registration failed";
      toast.error(typeof msg === "string" ? msg : "Registration failed");
      setSubmitting(false);
      return;
    }
    setSubmitting(false);
  }

  async function proceedToPayment(payment_type) {
    try {
      const { url } = await createCheckoutSession({
        camp_id: form.camp_id,
        payment_type,
        origin_url: window.location.origin,
        registration_id: registered?.id,
        email: form.email,
      });
      window.location.href = url;
    } catch (e) {
      toast.error("Unable to start checkout. Please try again.");
    }
  }

  return (
    <div data-testid="registration-page" className="pt-16">
      <section className="pt-20 pb-12 border-b border-[#1A253D] relative">
        <div className="absolute inset-0 grid-skeleton opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="font-mono-overline text-[#5AC8FA] mb-5">Registration</div>
          <h1 className="font-display text-white text-[56px] md:text-[112px] leading-[0.88]">REGISTER.</h1>
          <p className="text-white/70 max-w-2xl mt-6 leading-relaxed">
            Max 4 participants per group. Liability waiver and pre-camp video link are required to confirm your spot.
          </p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <form onSubmit={submit} className="lg:col-span-8 border border-[#1A253D] bg-[#0B111F] p-8 md:p-10 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Full name</label>
                <input
                  data-testid="reg-fullname"
                  required value={form.full_name} onChange={(e) => update("full_name", e.target.value)}
                  className={fieldClass()} placeholder="Jane Anderson"
                />
              </div>
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Email</label>
                <input
                  data-testid="reg-email"
                  required type="email" value={form.email} onChange={(e) => update("email", e.target.value)}
                  className={fieldClass()} placeholder="you@domain.com"
                />
              </div>
            </div>
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Phone (optional)</label>
                <input
                  data-testid="reg-phone"
                  value={form.phone} onChange={(e) => update("phone", e.target.value)}
                  className={fieldClass()} placeholder="+1 403 …"
                />
              </div>
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Certification</label>
                <input
                  data-testid="reg-cert"
                  required value={form.certification} onChange={(e) => update("certification", e.target.value)}
                  className={fieldClass()} placeholder="e.g. CSIA Level 3"
                />
              </div>
            </div>

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Camp</label>
                <select
                  data-testid="reg-camp"
                  required value={form.camp_id} onChange={(e) => update("camp_id", e.target.value)}
                  className={fieldClass()}
                >
                  <option value="">Select camp</option>
                  {camps.map((c) => (
                    <option key={c.id} value={c.id}>{c.name}</option>
                  ))}
                </select>
                {selectedCamp && (
                  <div className="mt-2 text-xs text-white/60 font-mono-overline">
                    Available for: {selectedCamp.availability.join(" · ")}
                  </div>
                )}
              </div>
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Ability stream</label>
                <select
                  data-testid="reg-ability"
                  required value={form.ability_level} onChange={(e) => update("ability_level", e.target.value)}
                  className={fieldClass()}
                >
                  <option value="">Select ability</option>
                  <option value="advanced" disabled={selectedCamp && !selectedCamp.availability.includes("advanced")}>Advanced</option>
                  <option value="expert" disabled={selectedCamp && !selectedCamp.availability.includes("expert")}>Expert</option>
                </select>
                <Link to="/ability-levels" className="text-[#5AC8FA] font-mono-overline text-[10px] mt-2 inline-block">
                  Requirements →
                </Link>
              </div>
            </div>

            <div>
              <label className="font-mono-overline text-white/70 block mb-2">
                <VideoCamera className="inline mr-2" size={14} />
                Pre-camp video URL (YouTube / Vimeo / Google Drive)
              </label>
              <input
                data-testid="reg-video-url"
                required type="url" value={form.video_url} onChange={(e) => update("video_url", e.target.value)}
                className={fieldClass()} placeholder="https://youtu.be/…"
              />
            </div>

            <div>
              <label className="font-mono-overline text-white/70 block mb-2">Notes (optional)</label>
              <textarea
                data-testid="reg-notes"
                value={form.notes} onChange={(e) => update("notes", e.target.value)}
                rows={4} className={fieldClass()}
                placeholder="Injuries, goals, gear preferences…"
              />
            </div>

            <label className="flex items-start gap-3 text-white/80 text-sm cursor-pointer select-none">
              <input
                data-testid="reg-waiver"
                type="checkbox" checked={form.waiver_accepted}
                onChange={(e) => update("waiver_accepted", e.target.checked)}
                className="mt-1 h-5 w-5 accent-[#0A84FF]"
              />
              <span>
                I accept the <strong className="text-white">liability waiver</strong>. I acknowledge skiing carries inherent risk and I participate at my own risk. I confirm the ability information above is accurate.
              </span>
            </label>

            <button
              data-testid="reg-submit"
              type="submit" disabled={submitting || !!registered}
              className="btn-sharp primary w-full md:w-auto"
            >
              {registered ? "Registered ✓" : submitting ? "Submitting…" : "Submit registration"} <ArrowRight size={16} weight="bold" />
            </button>
          </form>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#1A253D] bg-[#0B111F] p-6">
              <ShieldCheck size={28} weight="duotone" className="text-[#5AC8FA]" />
              <div className="font-display text-2xl text-white mt-3">STEP 02 · PAYMENT</div>
              <p className="text-white/60 text-sm mt-2 leading-relaxed">Deposit secures your spot. Balance can be paid on arrival or online via Stripe.</p>

              {registered && selectedCamp && (
                <div className="mt-5 space-y-3" data-testid="post-reg-payment">
                  <button onClick={() => proceedToPayment("deposit")} className="btn-sharp primary w-full justify-center" data-testid="post-reg-deposit">
                    Pay deposit · ${selectedCamp.price_deposit.toFixed(0)}
                  </button>
                  <button onClick={() => proceedToPayment("full")} className="btn-sharp ghost w-full justify-center" data-testid="post-reg-full">
                    Pay in full · ${selectedCamp.price_full.toFixed(0)}
                  </button>
                </div>
              )}
            </div>

            <div className="border border-[#1A253D] bg-[#0B111F] p-6">
              <div className="font-mono-overline text-[#5AC8FA] mb-3">What's included</div>
              <ul className="space-y-2 text-sm text-white/80">
                {["Max 4 skiers per coach", "Full video movement analysis", "Tactical & technical drills", "Personal development plan"].map((t) => (
                  <li key={t} className="flex items-start gap-2"><CheckCircle size={16} weight="duotone" className="text-[#5AC8FA] mt-0.5 shrink-0" />{t}</li>
                ))}
              </ul>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
