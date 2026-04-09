"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { Phone } from "lucide-react";

export default function MobileScreen() {
  const router = useRouter();
  const [mobile, setMobile] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/otp");
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#1A1A2E] px-6 py-12">
      <div className="flex-1 flex flex-col justify-center">
        <h1 className="text-4xl font-black text-[#FFF8F0] mb-2 tracking-wide">
          Get Started
        </h1>
        <p className="text-[#FFF6F6] opacity-70 mb-10 text-lg">
          Enter your mobile number to continue.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative flex items-center bg-white/10 rounded-xl focus-within:ring-2 focus-within:ring-[#FF593C]">
            <Phone className="absolute left-4 text-gray-400" size={20} />
            <div className="pl-12 pr-2 text-[#FFF8F0] font-bold border-r border-white/20 select-none">
              +91
            </div>
            <input
              type="tel"
              maxLength={10}
              placeholder="Mobile Number"
              value={mobile}
              onChange={(e) => setMobile(e.target.value.replace(/\D/g, ''))}
              className="flex-1 bg-transparent text-[#FFF8F0] h-14 pl-4 pr-4 outline-none font-bold text-lg tracking-widest placeholder:tracking-normal placeholder:font-normal placeholder:text-gray-400"
              required
            />
          </div>

          <button
            type="submit"
            disabled={mobile.length < 10}
            className="w-full bg-[#FF593C] text-black h-16 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform mt-10 disabled:opacity-50"
          >
            SEND OTP
          </button>
        </form>
      </div>
    </main>
  );
}
