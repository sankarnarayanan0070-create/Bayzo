"use client";

import { useState, useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft } from "lucide-react";

export default function OTPScreen() {
  const router = useRouter();
  const [otp, setOtp] = useState(["", "", "", "", "", ""]);
  const [timer, setTimer] = useState(50);
  const [error, setError] = useState("");
  const inputRefs = [useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null), useRef<HTMLInputElement>(null)];

  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (timer > 0) {
      interval = setInterval(() => setTimer((prev) => prev - 1), 1000);
    }
    return () => clearInterval(interval);
  }, [timer]);

  const handleChange = (index: number, value: string) => {
    if (isNaN(Number(value))) return;

    const newOtp = [...otp];
    newOtp[index] = value;
    setOtp(newOtp);
    setError("");

    // Auto focus next
    if (value !== "" && index < 5) {
      inputRefs[index + 1].current?.focus();
    }
  };

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Backspace" && otp[index] === "" && index > 0) {
      inputRefs[index - 1].current?.focus();
    }
  };

  const handleVerify = (e: React.FormEvent) => {
    e.preventDefault();
    const code = otp.join("");
    if (code !== "123456") {
      setError("Invalid OTP. Please try 123456.");
      return;
    }
    router.push("/details");
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#1A1A2E] px-6 py-12">
      <div className="mb-4">
        <button onClick={() => router.back()} className="text-[#FFF8F0]">
          <ArrowLeft size={28} />
        </button>
      </div>

      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-3xl font-black text-[#FFF8F0] mb-2 tracking-wide">
          Verify Details
        </h1>
        <p className="text-[#FFF6F6] opacity-70 mb-10 text-base">
          OTP sent to +91 9876543210
        </p>

        <form onSubmit={handleVerify} className="space-y-8 flex flex-col items-center">
          <div className="grid grid-cols-6 gap-2 mx-auto w-full max-w-sm">
            {otp.map((digit, i) => (
              <input
                key={i}
                ref={inputRefs[i]}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={(e) => handleChange(i, e.target.value)}
                onKeyDown={(e) => handleKeyDown(i, e)}
                className={`w-full aspect-square bg-white/10 text-[#FFF8F0] text-center text-2xl font-black rounded-lg border-2 outline-none transition-all ${
                  digit !== "" ? "border-[#FF593C]" : "border-white/30"
                } focus:border-[#FF593C] focus:bg-white/20`}
              />
            ))}
          </div>

          {error && <p className="text-red-500 font-medium text-sm">{error}</p>}

          <div className="text-center w-full">
             <button
              type="submit"
              disabled={otp.join("").length < 6}
              className="w-full bg-[#FF593C] text-black h-16 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform disabled:opacity-50"
            >
              VERIFY
            </button>
            <div className="mt-8 text-sm">
              <span className="text-gray-400">Didn't receive it? </span>
              {timer > 0 ? (
                <span className="text-[#FF593C] font-bold ml-1">00:{timer.toString().padStart(2, "0")}</span>
              ) : (
                <button
                  type="button"
                  onClick={() => { setTimer(50); setOtp(["", "", "", "", "", ""]); setError(""); }}
                  className="text-[#FF593C] font-bold underline ml-1 active:opacity-70 transition-opacity"
                >
                  Resend OTP
                </button>
              )}
            </div>
          </div>
        </form>
      </div>
    </main>
  );
}
