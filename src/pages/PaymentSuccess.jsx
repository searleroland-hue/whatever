import { useEffect, useState } from "react";
import { useSearchParams, Link } from "react-router-dom";
import { getPaymentStatus } from "../lib/api";
import { CheckCircle, XCircle, Clock } from "@phosphor-icons/react";

export default function PaymentSuccess() {
  const [params] = useSearchParams();
  const sessionId = params.get("session_id");
  const [status, setStatus] = useState({ state: "polling", data: null, attempts: 0 });

  useEffect(() => {
    if (!sessionId) {
      setStatus({ state: "error", data: null, attempts: 0 });
      return;
    }
    let cancelled = false;
    const maxAttempts = 8;
    const interval = 2000;

    async function poll(attempt) {
      if (cancelled) return;
      try {
        const data = await getPaymentStatus(sessionId);
        if (data.payment_status === "paid") {
          setStatus({ state: "paid", data, attempts: attempt });
          return;
        }
        if (data.status === "expired") {
          setStatus({ state: "expired", data, attempts: attempt });
          return;
        }
        if (attempt >= maxAttempts) {
          setStatus({ state: "timeout", data, attempts: attempt });
          return;
        }
        setStatus({ state: "polling", data, attempts: attempt });
        setTimeout(() => poll(attempt + 1), interval);
      } catch (e) {
        if (attempt >= maxAttempts) {
          setStatus({ state: "error", data: null, attempts: attempt });
          return;
        }
        setTimeout(() => poll(attempt + 1), interval);
      }
    }
    poll(1);
    return () => { cancelled = true; };
  }, [sessionId]);

  return (
    <div data-testid="payment-success-page" className="pt-16 min-h-[90vh] flex items-center">
      <div className="mx-auto max-w-[900px] px-6 md:px-10 w-full">
        <div className="border border-[#1A253D] bg-[#0B111F] p-10 md:p-14">
          {status.state === "paid" && (
            <>
              <CheckCircle size={48} weight="duotone" className="text-[#5AC8FA]" />
              <div className="font-mono-overline text-[#5AC8FA] mt-4">Payment Confirmed</div>
              <h1 className="font-display text-5xl md:text-7xl text-white mt-2 leading-none">YOU'RE IN.</h1>
              <p className="text-white/70 mt-5 leading-relaxed">
                Thank you. Your payment has been received. A coach will review your pre-camp video and confirm your group within 48 hours.
              </p>
              <div className="mt-6 text-sm text-white/60 font-mono-overline">
                Amount: ${status.data?.amount_total?.toFixed(2)} {status.data?.currency?.toUpperCase()}
              </div>
              <div className="mt-8 flex gap-3 flex-wrap">
                <Link to="/camps" className="btn-sharp primary" data-testid="success-camps-link">Browse more camps</Link>
                <Link to="/" className="btn-sharp ghost" data-testid="success-home-link">Back to home</Link>
              </div>
            </>
          )}

          {status.state === "polling" && (
            <>
              <Clock size={48} weight="duotone" className="text-[#5AC8FA] animate-pulse" />
              <div className="font-mono-overline text-[#5AC8FA] mt-4">Verifying</div>
              <h1 className="font-display text-5xl text-white mt-2 leading-none">PROCESSING PAYMENT…</h1>
              <p className="text-white/70 mt-5">Hold tight — checking with Stripe (attempt {status.attempts}).</p>
            </>
          )}

          {(status.state === "expired" || status.state === "error" || status.state === "timeout") && (
            <>
              <XCircle size={48} weight="duotone" className="text-[#FF3B30]" />
              <div className="font-mono-overline text-[#FF3B30] mt-4">Payment Not Confirmed</div>
              <h1 className="font-display text-5xl text-white mt-2 leading-none">SOMETHING WENT WRONG.</h1>
              <p className="text-white/70 mt-5">
                We couldn't confirm your payment. If you were charged, reach out at elite@lakelouiseski-coaching.ca — otherwise try again.
              </p>
              <div className="mt-8 flex gap-3 flex-wrap">
                <Link to="/camps" className="btn-sharp primary">Try again</Link>
                <Link to="/contact" className="btn-sharp ghost">Contact us</Link>
              </div>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
