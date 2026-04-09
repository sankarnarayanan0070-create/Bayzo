"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, MapPin, CheckCircle2 } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { beaches, zones } from "@/lib/mockData";

export default function ReviewOrderScreen() {
  const router = useRouter();
  const { cart, selectedBeachId, selectedZoneId, deliveryFee } = useAppContext();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  const currentBeach = beaches.find(b => b.id === selectedBeachId);
  const currentZone = zones.find(z => z.id === selectedZoneId);

  // Fallback to cart if empty
  if (cart.length === 0) {
    if (typeof window !== "undefined") router.push("/cart");
    return null;
  }

  return (
    <main className="flex min-h-screen w-full flex-col bg-gray-50 pb-48">
      {/* Header */}
      <div className="bg-white flex items-center px-4 h-16 border-b border-gray-100 sticky top-0 z-10">
        <button type="button" onClick={() => router.back()} className="mr-4 text-black">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-black">Review Order</h1>
      </div>

      <div className="px-4 mt-6">
        <h2 className="text-xl font-black text-black mb-4">Final Summary</h2>

        {/* Location Block */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
          <div className="flex items-start">
            <MapPin className="text-[#FF593C] mr-3 mt-1" size={20} />
            <div>
              <p className="text-sm font-bold text-black mb-1">Delivering to:</p>
              <p className="text-xs text-gray-500">{currentBeach?.name}</p>
              <p className="text-xs font-semibold text-black mt-1 bg-gray-100 inline-block px-2 py-1 rounded">
                {currentZone?.name}
              </p>
            </div>
          </div>
        </div>

        {/* Items Block */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-4">
          <div className="flex items-center mb-3 border-b border-gray-50 pb-2">
            <CheckCircle2 className="text-[#FF593C] mr-2" size={16} />
            <span className="font-bold text-sm text-black">{cart.length} Awesome Items</span>
          </div>
          <div className="space-y-3">
            {cart.map((item) => (
              <div key={item.id} className="flex justify-between items-center text-sm">
                <span className="text-gray-600">
                  <span className="font-bold text-black mr-2">{item.quantity}x</span> {item.name}
                </span>
                <span className="font-medium text-black">₹{item.price * item.quantity}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Total Block */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
          <div className="flex justify-between text-gray-600 text-sm mb-2">
            <span>Subtotal</span>
            <span className="font-medium text-black">₹{subtotal}</span>
          </div>
          <div className="flex justify-between text-[#FF593C] text-sm mb-3">
            <span className="font-semibold">Delivery Charge</span>
            <span className="font-bold text-[#FF593C]">₹{deliveryFee}</span>
          </div>
          <div className="flex justify-between border-t border-dashed border-gray-200 pt-3">
            <span className="font-bold text-black">To Pay</span>
            <span className="font-black text-lg text-black">₹{total}</span>
          </div>
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="fixed bottom-16 inset-x-0 w-full bg-white border-t border-gray-100 p-4 pb-6 flex flex-col z-40">
        <button 
          onClick={() => router.push("/payment")}
          className="w-full bg-[#FF593C] text-white h-14 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform flex items-center justify-center"
        >
          CONFIRM ORDER • ₹{total}
        </button>
        <p className="text-[10px] text-gray-400 text-center mt-3">By confirming, you proceed to payment options</p>
      </div>
    </main>
  );
}
