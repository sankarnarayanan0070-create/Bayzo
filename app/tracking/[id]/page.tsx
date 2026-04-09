"use client";

import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Navigation, MapPin, Package, CheckCircle2, MoreVertical, Key } from "lucide-react";

export default function OrderTrackingScreen() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.id as string;

  return (
    <main className="flex h-screen w-full flex-col bg-white overflow-hidden relative">
      {/* Header overlaying the map */}
      <div className="absolute top-0 w-full p-4 flex justify-between z-20">
        <button onClick={() => router.push("/home")} className="w-10 h-10 bg-white shadow-md rounded-full flex items-center justify-center text-black">
          <ArrowLeft size={20} />
        </button>
        <button onClick={() => router.push(`/tracking/${orderId}/otp`)} className="bg-[#1A1A2E] text-[#FFF8F0] px-4 py-2 rounded-full font-bold shadow-md text-sm flex items-center shadow-[0_4px_10px_rgba(26,26,46,0.3)]">
          <Key size={16} className="mr-2" /> Show OTP
        </button>
      </div>

      {/* Map View Placeholder (Top 55%) */}
      <div className="w-full h-[55%] bg-gray-200 relative flex items-center justify-center overflow-hidden">
         {/* Map graphical placeholder */}
         <div className="absolute inset-0 bg-[#e0e7ee] opacity-50" />
         <div className="absolute inset-0 pattern-grid opacity-20" />
         
         <div className="flex flex-col items-center z-10 p-4 bg-white/40 backdrop-blur-sm rounded-2xl">
           <MapPin size={40} className="text-[#FF593C] mb-2 drop-shadow-md" />
           <span className="font-bold text-black">// MAP PLACEHOLDER</span>
           <span className="text-xs text-gray-600 font-medium text-center">Google Maps integration required<br/>for live real-time tracking.</span>
         </div>
         
         {/* Mock path */}
         <svg className="absolute inset-0 w-full h-full" xmlns="http://www.w3.org/2000/svg">
           <path d="M 50 150 Q 150 150 200 250 T 350 350" fill="transparent" stroke="#FF593C" strokeWidth="4" strokeDasharray="8 8" />
           <circle cx="50" cy="150" r="8" fill="#1A1A2E" />
           <circle cx="350" cy="350" r="8" fill="#1A1A2E" />
         </svg>
      </div>

      {/* Bottom Sheet tracking info (Bottom 45%) */}
      <div className="absolute bottom-0 w-full h-[48%] bg-white rounded-t-3xl shadow-[0_-10px_40px_rgba(0,0,0,0.1)] flex flex-col z-30">
        <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 mb-2" />
        
        <div className="flex-1 overflow-y-auto px-6 py-4">
          <div className="flex justify-between items-center mb-6">
            <div>
              <h2 className="text-2xl font-black text-black">Arriving in 15 mins</h2>
              <p className="text-sm font-semibold text-gray-500">Order #{orderId}</p>
            </div>
            <div className="w-12 h-12 bg-orange-50 rounded-xl flex items-center justify-center">
              <Package className="text-[#FF593C]" />
            </div>
          </div>

          <div className="flex items-center bg-gray-50 rounded-xl p-3 mb-6 border border-gray-100">
            <div className="w-10 h-10 bg-gray-200 rounded-full flex items-center justify-center mr-3">
               <span className="text-sm">👨‍🚀</span>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-sm text-black">Delivery Boy ID: DB-2804</h4>
              <p className="text-xs text-gray-500">He is waiting for vendor</p>
            </div>
            <div className="flex space-x-2">
              <div className="w-8 h-8 rounded-full bg-green-100 flex items-center justify-center text-green-600">📞</div>
            </div>
          </div>

          <div className="space-y-0 relative">
            {/* Stepper Logic */}
            <div className="absolute left-[11px] top-4 bottom-4 w-0.5 bg-gray-200 z-0"/>
            
            <div className="flex items-start relative z-10 mb-5">
              <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center mr-4 shadow-sm">
                <CheckCircle2 size={14} className="stroke-[3]" />
              </div>
              <div className="pt-0.5">
                <h4 className="font-bold text-sm text-black">Order Confirmed</h4>
                <p className="text-xs text-gray-500">12:30 PM</p>
              </div>
            </div>

            <div className="flex items-start relative z-10 mb-5">
              <div className="w-6 h-6 rounded-full bg-green-500 text-white flex items-center justify-center mr-4 shadow-sm">
                <CheckCircle2 size={14} className="stroke-[3]" />
              </div>
              <div className="pt-0.5">
                <h4 className="font-bold text-sm text-black">Vendor Preparing</h4>
                <p className="text-xs text-gray-500">12:35 PM</p>
              </div>
            </div>

            <div className="flex items-start relative z-10 mb-5">
               <div className="w-6 h-6 rounded-full bg-[#1A1A2E] text-[#FFF8F0] flex items-center justify-center mr-4 shadow-md shadow-[#1A1A2E]/20">
                <div className="w-2 h-2 rounded-full bg-[#FFF8F0] animate-pulse" />
              </div>
              <div className="pt-0.5">
                <h4 className="font-bold text-sm text-black">Waiting for Pickup</h4>
                <p className="text-xs text-[#FF593C] font-semibold">Delivery partner arrived at stall</p>
              </div>
            </div>

            <div className="flex items-start relative z-10 opacity-40">
               <div className="w-6 h-6 rounded-full bg-gray-200 border-2 border-white flex items-center justify-center mr-4" />
              <div className="pt-0.5">
                <h4 className="font-bold text-sm text-black">On the Way</h4>
              </div>
            </div>
          </div>

          <button onClick={() => router.push(`/rating/${orderId}`)} className="text-center w-full mt-6 mb-4 text-[#F8DE22] font-semibold text-sm">
            Mock: Skip to Deliver / Rate
          </button>
        </div>
      </div>
    </main>
  );
}
