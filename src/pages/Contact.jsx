import { useState } from "react";
import { createContact } from "../lib/api";
import { toast } from "sonner";
import { EnvelopeSimple, Phone, MapPin, ArrowRight } from "@phosphor-icons/react";

const cls = "w-full bg-[#0B111F] border border-[#1A253D] text-white px-4 py-3 outline-none rounded-none focus:border-[#0A84FF] focus:ring-2 focus:ring-[#0A84FF]/40 placeholder-white/30";

export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", subject: "", message: "" });
  const [sending, setSending] = useState(false);
  const [sent, setSent] = useState(false);

  async function submit(e) {
    e.preventDefault();
    setSending(true);
    try {
      await createContact(form);
      setSent(true);
      toast.success("Message sent. We'll be in touch shortly.");
      setForm({ name: "", email: "", subject: "", message: "" });
    } catch (e) {
      toast.error("Unable to send message.");
    }
    setSending(false);
  }

  return (
    <div data-testid="contact-page" className="pt-16">
      <section className="pt-20 pb-12 border-b border-[#1A253D] relative">
        <div className="absolute inset-0 grid-skeleton opacity-30" />
        <div className="relative z-10 mx-auto max-w-[1440px] px-6 md:px-10">
          <div className="font-mono-overline text-[#5AC8FA] mb-5">Contact</div>
          <h1 className="font-display text-white text-[56px] md:text-[112px] leading-[0.88]">GET IN TOUCH.</h1>
          <p className="text-white/70 max-w-2xl mt-6 leading-relaxed">Questions about camps, custom coaching, or private bookings? Send a note and we’ll respond within 48 hours.</p>
        </div>
      </section>

      <section className="py-16">
        <div className="mx-auto max-w-[1440px] px-6 md:px-10 grid lg:grid-cols-12 gap-10">
          <form onSubmit={submit} className="lg:col-span-8 border border-[#1A253D] bg-[#0B111F] p-8 md:p-10 space-y-6">
            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Name</label>
                <input data-testid="contact-name" required className={cls} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              </div>
              <div>
                <label className="font-mono-overline text-white/70 block mb-2">Email</label>
                <input data-testid="contact-email" required type="email" className={cls} value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              </div>
            </div>
            <div>
              <label className="font-mono-overline text-white/70 block mb-2">Subject</label>
              <input data-testid="contact-subject" className={cls} value={form.subject} onChange={(e) => setForm({ ...form, subject: e.target.value })} placeholder="Camp inquiry / private booking / custom" />
            </div>
            <div>
              <label className="font-mono-overline text-white/70 block mb-2">Message</label>
              <textarea data-testid="contact-message" required rows={6} className={cls} value={form.message} onChange={(e) => setForm({ ...form, message: e.target.value })} />
            </div>
            <button data-testid="contact-submit" disabled={sending} className="btn-sharp primary">
              {sent ? "Sent ✓" : sending ? "Sending…" : "Send message"} <ArrowRight size={16} weight="bold" />
            </button>
          </form>

          <aside className="lg:col-span-4 space-y-6">
            <div className="border border-[#1A253D] bg-[#0B111F] p-6">
              <div className="font-mono-overline text-[#5AC8FA] mb-4">Direct</div>
              <ul className="space-y-4 text-white/85">
                <li className="flex items-center gap-3"><EnvelopeSimple size={20} className="text-[#5AC8FA]" weight="duotone" /><span className="text-sm">elite@lakelouiseski-coaching.ca</span></li>
                <li className="flex items-center gap-3"><Phone size={20} className="text-[#5AC8FA]" weight="duotone" /><span className="text-sm">+1 (403) 000-0000</span></li>
                <li className="flex items-center gap-3"><MapPin size={20} className="text-[#5AC8FA]" weight="duotone" /><span className="text-sm">Lake Louise Ski Resort · Alberta · Canada</span></li>
              </ul>
            </div>
            <div className="border border-[#1A253D] bg-[#0B111F] p-6">
              <div className="font-mono-overline text-white/60 mb-2">Response Time</div>
              <div className="font-display text-3xl text-white">Within 48 hrs</div>
              <p className="text-white/60 text-sm mt-2">During peak season (Nov–Apr) we respond faster.</p>
            </div>
          </aside>
        </div>
      </section>
    </div>
  );
}
