"use client";

import { useEffect, useState } from "react";
import { useRouter } from "next/navigation";
import { PartyPopper, CheckCircle2 } from "lucide-react";

export default function OrderPlacedScreen() {
  const router = useRouter();
  const [orderId, setOrderId] = useState("");

  useEffect(() => {
    // Generate mock ID
    const mockId = "BYZ" + Math.floor(Math.random() * 1000000);
    setOrderId(mockId);
  }, []);

  return (
    <main className="flex min-h-screen w-full flex-col items-center justify-center bg-gray-50 px-6 overflow-hidden relative">
      {/* Confetti Mock background */}
      <div className="absolute top-0 w-full h-full pointer-events-none opacity-20">
        <div className="absolute top-10 left-10 text-4xl animate-bounce">🎉</div>
        <div className="absolute top-20 right-20 text-4xl animate-pulse">🎊</div>
        <div className="absolute bottom-40 left-32 text-4xl animate-bounce" style={{ animationDelay: '0.2s' }}>🎉</div>
        <div className="absolute top-40 left-1/2 text-4xl animate-pulse" style={{ animationDelay: '0.5s' }}>🎊</div>
      </div>

      <div className="bg-white p-8 rounded-3xl shadow-2xl w-full flex flex-col items-center z-10 transition-transform transform scale-100 animate-in zoom-in duration-500 max-w-sm mx-auto">
        <div className="relative mb-8 mt-2">
          <div className="absolute inset-0 bg-green-200 rounded-full animate-ping opacity-30"></div>
          <div className="w-24 h-24 bg-gradient-to-br from-green-100 to-green-50 rounded-full flex items-center justify-center shadow-inner border border-green-100 relative z-10">
            <CheckCircle2 size={48} className="text-green-500 drop-shadow-sm" />
          </div>
        </div>
        
        <h1 className="text-3xl font-black text-black text-center mb-3 leading-tight">Order Placed<br/>Successfully!</h1>
        <p className="text-gray-500 text-center mb-8 px-2 leading-relaxed">We've received your order and the vendor is gearing up to prepare it.</p>

        <div className="w-full bg-gray-50 rounded-2xl p-6 mb-10 border border-gray-100">
          <div className="flex flex-col items-center justify-center mb-6">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-2">Order ID</span>
            <span className="text-[#FF593C] font-black text-3xl tracking-tight">#{orderId}</span>
          </div>
          <div className="w-full h-px bg-gray-200 border-dashed border-t border-gray-300 my-4"></div>
          <div className="flex flex-col items-center justify-center mt-4">
            <span className="text-gray-400 text-xs font-bold uppercase tracking-widest mb-1">Estimated Time</span>
            <span className="text-black font-extrabold text-xl">20 - 25 Mins</span>
          </div>
        </div>

        <button 
          onClick={() => router.push(`/tracking/${orderId}`)}
          className="w-full bg-[#FF593C] text-white h-14 rounded-xl font-bold text-lg shadow-lg shadow-[#FF593C]/30 active:scale-95 transition-transform flex items-center justify-center"
        >
          TRACK ORDER
        </button>

        <button 
          onClick={() => router.push("/home")}
          className="w-full mt-4 text-gray-500 hover:text-black font-bold h-12 flex items-center justify-center active:scale-95 transition-colors"
        >
          Back to Home
        </button>
      </div>
    </main>
  );
}
