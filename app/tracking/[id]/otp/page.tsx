"use client";

import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, KeyRound } from "lucide-react";

export default function DeliveryOTPScreen() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.id as string;

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#FF593C] px-6 py-8">
      <div className="mb-4">
        <button type="button" onClick={() => router.back()} className="text-[#FFF8F0] active:scale-95 transition-transform">
          <ArrowLeft size={28} />
        </button>
      </div>

      <div className="flex-1 flex flex-col items-center justify-center -mt-12 text-center">
        <div className="w-24 h-24 bg-white/20 rounded-full flex items-center justify-center mb-6">
          <KeyRound size={48} className="text-[#FFF8F0]" />
        </div>
        
        <h1 className="text-3xl font-black text-[#FFF8F0] tracking-wide mb-2">
          Your Delivery OTP
        </h1>
        <p className="text-[#FFF6F6] opacity-90 mb-10 text-base font-medium max-w-[250px]">
          Show this securely to your delivery partner to receive your food.
        </p>

        <div className="bg-[#FFF8F0] p-6 rounded-3xl shadow-xl w-full max-w-[280px]">
          <p className="text-[#FF593C] font-black text-6xl tracking-[0.2em] ml-3">
            7894
          </p>
        </div>

        <div className="mt-10 bg-white/10 px-6 py-3 rounded-full">
          <span className="text-[#FFF6F6] font-bold opacity-90 text-sm">Order ID: #{orderId}</span>
        </div>
      </div>
    </main>
  );
}
