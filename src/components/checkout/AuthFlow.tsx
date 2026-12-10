"use client";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ChevronDown, Loader2, Smartphone } from "lucide-react";
import Link from "next/link";
import { useRouter, useSearchParams } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { BackButton } from "@/components/layout/Header";
import { api } from "@/lib/api";
import { cn } from "@/lib/utils";
import { useAuth } from "@/store/auth";
import { toast } from "@/store/ui";

const COUNTRIES = [
  { code: "+91", name: "India", flag: "🇮🇳" },
  { code: "+1", name: "United States", flag: "🇺🇸" },
  { code: "+44", name: "United Kingdom", flag: "🇬🇧" },
  { code: "+971", name: "UAE", flag: "🇦🇪" },
  { code: "+65", name: "Singapore", flag: "🇸🇬" },
];
const OTP_LENGTH = 4;

export function AuthFlow() {
  const router = useRouter();
  const raw = useSearchParams().get("redirect") ?? "/profile";
  const redirect = raw.startsWith("/") && !raw.startsWith("//") ? raw : "/profile";
  const { login, setName } = useAuth();

  const [step, setStep] = useState<"phone" | "otp" | "name">("phone");
  const [country, setCountry] = useState(COUNTRIES[0]);
  const [menu, setMenu] = useState(false);
  const [phone, setPhone] = useState("");
  const [otp, setOtpState] = useState<string[]>(Array(OTP_LENGTH).fill(""));
  // the ref keeps fast typing correct: key events can arrive before React re-renders
  const otpRef = useRef(otp);
  const setOtp = (next: string[]) => {
    otpRef.current = next;
    setOtpState(next);
  };
  const [error, setError] = useState("");
  const [shake, setShake] = useState(0);
  const [busy, setBusy] = useState(false);
  const [seconds, setSeconds] = useState(30);
  const [name, setNameInput] = useState("");
  const boxes = useRef<(HTMLInputElement | null)[]>([]);
  const valid = phone.length === 10 && (country.code !== "+91" || /^[6-9]/.test(phone));

  useEffect(() => {
    if (step !== "otp" || seconds <= 0) return;
    const t = setTimeout(() => setSeconds((s) => s - 1), 1000);
    return () => clearTimeout(t);
  }, [step, seconds]);

  const sendOtp = () => {
    setOtp(Array(OTP_LENGTH).fill(""));
    setError("");
    setSeconds(30);
    setStep("otp");
    toast("Verification code sent");
  };

  const verify = async (code: string) => {
    setBusy(true);
    const ok = await api.verifyOtp(code);
    setBusy(false);
    if (!ok) {
      setError("Incorrect code. Please try again.");
      setShake((n) => n + 1);
      setOtp(Array(OTP_LENGTH).fill(""));
      boxes.current[0]?.focus();
      return;
    }
    login(phone, country.code);
    if (useAuth.getState().user?.name) router.replace(redirect);
    else setStep("name");
  };

  const setDigits = (start: number, digits: string) => {
    const next = [...otpRef.current];
    digits.split("").forEach((d, k) => start + k < OTP_LENGTH && (next[start + k] = d));
    setOtp(next);
    setError("");
    const filled = Math.min(start + digits.length, OTP_LENGTH - 1);
    boxes.current[filled]?.focus();
    if (next.every(Boolean)) verify(next.join(""));
  };

  const onKey = (i: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace") {
      e.preventDefault();
      const next = [...otpRef.current];
      if (next[i]) next[i] = "";
      else if (i > 0) {
        next[i - 1] = "";
        boxes.current[i - 1]?.focus();
      }
      setOtp(next);
    } else if (e.key === "ArrowLeft") boxes.current[i - 1]?.focus();
    else if (e.key === "ArrowRight") boxes.current[i + 1]?.focus();
  };

  const finish = (n: string) => {
    setName(n.trim() || "FixIn user");
    router.replace(redirect);
  };

  return (
    <main id="main" className="mx-auto flex min-h-screen w-full max-w-[440px] flex-col px-5 py-5">
      {step === "otp" ? (
        <button type="button" aria-label="Go back" onClick={() => setStep("phone")} className="flex h-9 w-9 items-center justify-center rounded-full border border-line hover:bg-tile">
          <ArrowLeft className="h-5 w-5" />
        </button>
      ) : (
        <BackButton />
      )}

      <AnimatePresence mode="wait">
        {step === "phone" && (
          <motion.form
            key="phone"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            className="flex flex-1 flex-col pt-8"
            onSubmit={(e) => {
              e.preventDefault();
              if (valid) sendOtp();
            }}
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-tile bg-tile">
              <Smartphone className="h-6 w-6" />
            </span>
            <h1 className="mt-5 text-2xl font-bold">Enter your phone number</h1>
            <p className="mt-1.5 text-sm text-muted">We&apos;ll send you a text with a verification code.</p>
            <div className="mt-6 flex gap-2">
              <div className="relative">
                <button type="button" aria-haspopup="listbox" aria-expanded={menu} aria-label={`Country code ${country.code}`} onClick={() => setMenu((m) => !m)} className="flex h-12 items-center gap-1 rounded-btn border border-line px-3 text-sm font-medium hover:bg-tile">
                  {country.flag} {country.code} <ChevronDown className="h-4 w-4" />
                </button>
                {menu && (
                  <ul role="listbox" className="absolute left-0 top-14 z-10 w-56 overflow-hidden rounded-tile border border-line bg-white py-1 shadow-lift">
                    {COUNTRIES.map((c) => (
                      <li key={c.code}>
                        <button
                          type="button"
                          role="option"
                          aria-selected={c.code === country.code}
                          onClick={() => {
                            setCountry(c);
                            setMenu(false);
                          }}
                          className="flex w-full items-center gap-2 px-3 py-2.5 text-left text-sm hover:bg-tile"
                        >
                          {c.flag} <span className="flex-1">{c.name}</span> <span className="text-muted">{c.code}</span>
                        </button>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
              <input
                autoFocus
                inputMode="numeric"
                autoComplete="tel-national"
                aria-label="Phone number"
                placeholder="Your phone number"
                value={phone}
                onChange={(e) => setPhone(e.target.value.replace(/\D/g, "").slice(0, 10))}
                className="h-12 min-w-0 flex-1 rounded-btn border border-line px-3 text-base tracking-wide outline-none placeholder:text-sm placeholder:tracking-normal placeholder:text-muted focus:border-primary"
              />
            </div>
            {phone.length === 10 && !valid && <p className="mt-2 text-xs text-danger">Enter a valid 10-digit mobile number.</p>}
            <button type="submit" disabled={!valid} className="btn-primary mt-6 w-full !py-3.5">
              Continue
            </button>
            <p className="mt-auto pt-10 text-center text-xs text-muted">
              By continuing, you agree to our{" "}
              <Link href="/terms" className="font-medium text-ink underline">
                T&amp;C
              </Link>{" "}
              and{" "}
              <Link href="/privacy" className="font-medium text-ink underline">
                Privacy policy
              </Link>
              .
            </p>
          </motion.form>
        )}

        {step === "otp" && (
          <motion.div key="otp" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="pt-8">
            <h1 className="text-2xl font-bold">Enter verification code</h1>
            <p className="mt-1.5 text-sm text-muted">
              Sent to {country.code} {phone}
            </p>
            <div key={shake} className={cn("mt-6 flex gap-3", shake > 0 && error && "animate-shake")}>
              {otp.map((d, i) => (
                <input
                  key={i}
                  ref={(el) => {
                    boxes.current[i] = el;
                  }}
                  autoFocus={i === 0}
                  inputMode="numeric"
                  autoComplete={i === 0 ? "one-time-code" : "off"}
                  aria-label={`Digit ${i + 1} of ${OTP_LENGTH}`}
                  aria-invalid={!!error}
                  value={d}
                  disabled={busy}
                  onChange={(e) => {
                    const digits = e.target.value.replace(/\D/g, "");
                    if (!digits) return;
                    // autofill / fast input can land several digits in one box: spill them forward
                    if (d && digits.length > 1 && digits.startsWith(d)) {
                      const empty = otpRef.current.findIndex((x) => !x);
                      setDigits(empty === -1 ? i : empty, digits.slice(d.length));
                    } else setDigits(i, digits);
                  }}
                  onPaste={(e) => {
                    e.preventDefault();
                    const digits = e.clipboardData.getData("text").replace(/\D/g, "").slice(0, OTP_LENGTH);
                    if (digits) setDigits(0, digits);
                  }}
                  onKeyDown={(e) => onKey(i, e)}
                  className={cn("h-14 w-14 rounded-btn border text-center text-xl font-semibold outline-none focus:border-primary", error ? "border-danger" : "border-line")}
                />
              ))}
              {busy && <Loader2 className="h-5 w-5 animate-spin self-center text-primary" aria-label="Verifying" />}
            </div>
            <p className="mt-2 min-h-5 text-sm text-danger" role="alert">
              {error}
            </p>
            <p className="mt-4 text-sm text-muted">
              {seconds > 0 ? (
                <>Resend OTP in 0:{String(seconds).padStart(2, "0")}</>
              ) : (
                <button type="button" onClick={sendOtp} className="font-semibold text-primary hover:underline">
                  Resend
                </button>
              )}
            </p>
            <button type="button" onClick={() => setStep("phone")} className="mt-3 text-sm font-semibold text-primary hover:underline">
              Change number
            </button>
            <p className="mt-8 rounded-btn bg-tile px-3 py-2 text-xs text-muted">Demo build: no SMS is sent. Use the code 1234.</p>
          </motion.div>
        )}

        {step === "name" && (
          <motion.form
            key="name"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            className="pt-8"
            onSubmit={(e) => {
              e.preventDefault();
              finish(name);
            }}
          >
            <h1 className="text-2xl font-bold">What should we call you?</h1>
            <p className="mt-1.5 text-sm text-muted">Your professional will see this name.</p>
            <input autoFocus aria-label="Your name" placeholder="Full name" value={name} onChange={(e) => setNameInput(e.target.value)} className="mt-6 h-12 w-full rounded-btn border border-line px-3 outline-none focus:border-primary" />
            <button type="submit" disabled={name.trim().length < 2} className="btn-primary mt-5 w-full !py-3.5">
              Continue
            </button>
            <button type="button" onClick={() => finish("")} className="mt-3 w-full py-2 text-sm font-semibold text-muted hover:text-ink">
              Skip for now
            </button>
          </motion.form>
        )}
      </AnimatePresence>
    </main>
  );
}
