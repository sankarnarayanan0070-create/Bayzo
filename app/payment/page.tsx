"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, CreditCard, Banknote, ShieldCheck } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { NEXT_PUBLIC_RAZORPAY_KEY_ID, initializeRazorpay } from "@/lib/razorpay";

export default function PaymentScreen() {
  const router = useRouter();
  const { cart, deliveryFee } = useAppContext();
  const [method, setMethod] = useState("upi");

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  const handlePlaceOrder = async () => {
    if (method === "cod") {
      router.push("/orders/placed");
      return;
    }

    const isLoaded = await initializeRazorpay();
    if (!isLoaded) {
      alert("Failed to load Razorpay SDK. Please check your connection.");
      return;
    }

    const options = {
      key: NEXT_PUBLIC_RAZORPAY_KEY_ID,
      amount: total * 100, // exact amount in paise
      currency: "INR",
      name: "Bayzo Beach Bites",
      description: "Order Payment",
      handler: function () {
        router.push("/orders/placed");
      },
      prefill: {
        name: "Test User",
        email: "test@example.com",
        contact: "9876543210",
      },
      theme: {
        color: "#FF593C",
      },
    };

    // eslint-disable-next-line @typescript-eslint/no-explicit-any
    const rzp = new (window as any).Razorpay(options);
    rzp.open();
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-gray-50 pb-48">
      {/* Header */}
      <div className="bg-white flex items-center px-4 h-16 border-b border-gray-100 sticky top-0 z-10">
        <button type="button" onClick={() => router.back()} className="mr-4 text-black">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-black">Payments</h1>
      </div>

      <div className="px-4 mt-6">
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 py-5 mb-6 text-center">
          <p className="text-gray-500 text-sm mb-1">Amount to pay</p>
          <p className="text-3xl font-black text-black">₹{total}</p>
        </div>

        <h3 className="font-bold text-black mb-4 px-1">Select Payment Method</h3>
        
        <div className="space-y-4 mt-2">
          {/* Methods */}
          <label className={`flex items-center p-4 bg-white rounded-2xl border-2 transition-all shadow-sm ${method === 'upi' ? 'border-[#FF593C] bg-[#FF593C]/5 shadow-md transform scale-[1.02]' : 'border-gray-100 hover:border-gray-200'} cursor-pointer`}>
             <input type="radio" value="upi" checked={method === 'upi'} onChange={() => setMethod('upi')} className="hidden" />
             <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 transition-colors ${method === 'upi' ? 'bg-[#FF593C]/20 text-[#FF593C]' : 'bg-gray-50 text-gray-600'}`}>
               <span className="font-extrabold text-sm">UPI</span>
             </div>
             <div className="flex-1">
               <div className={`text-base font-black transition-colors ${method === 'upi' ? 'text-black' : 'text-gray-700'}`}>UPI Apps</div>
               <div className="text-xs font-semibold text-gray-400 mt-0.5">GPay, PhonePe, Paytm</div>
             </div>
             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${method === 'upi' ? 'border-[#FF593C]' : 'border-gray-300'}`}>
                {method === 'upi' && <div className="w-3 h-3 rounded-full bg-[#FF593C]" />}
             </div>
          </label>

          <label className={`flex items-center p-4 bg-white rounded-2xl border-2 transition-all shadow-sm ${method === 'card' ? 'border-[#FF593C] bg-[#FF593C]/5 shadow-md transform scale-[1.02]' : 'border-gray-100 hover:border-gray-200'} cursor-pointer`}>
             <input type="radio" value="card" checked={method === 'card'} onChange={() => setMethod('card')} className="hidden" />
             <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 transition-colors ${method === 'card' ? 'bg-[#FF593C]/20 text-[#FF593C]' : 'bg-gray-50 text-gray-600'}`}>
               <CreditCard size={22} />
             </div>
             <div className="flex-1">
               <div className={`text-base font-black transition-colors ${method === 'card' ? 'text-black' : 'text-gray-700'}`}>Credit / Debit Card</div>
               <div className="text-xs font-semibold text-gray-400 mt-0.5">Visa, Mastercard, RuPay</div>
             </div>
             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${method === 'card' ? 'border-[#FF593C]' : 'border-gray-300'}`}>
                {method === 'card' && <div className="w-3 h-3 rounded-full bg-[#FF593C]" />}
             </div>
          </label>

          <label className={`flex items-center p-4 bg-white rounded-2xl border-2 transition-all shadow-sm ${method === 'cod' ? 'border-[#FF593C] bg-[#FF593C]/5 shadow-md transform scale-[1.02]' : 'border-gray-100 hover:border-gray-200'} cursor-pointer`}>
             <input type="radio" value="cod" checked={method === 'cod'} onChange={() => setMethod('cod')} className="hidden" />
             <div className={`w-12 h-12 rounded-xl flex items-center justify-center mr-4 transition-colors ${method === 'cod' ? 'bg-[#FF593C]/20 text-[#FF593C]' : 'bg-gray-50 text-gray-600'}`}>
               <Banknote size={22} />
             </div>
             <div className="flex-1">
               <div className={`text-base font-black transition-colors ${method === 'cod' ? 'text-black' : 'text-gray-700'}`}>Cash on Delivery</div>
               <div className="text-xs font-semibold text-gray-400 mt-0.5">Pay exactly upon arrival</div>
             </div>
             <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-colors ${method === 'cod' ? 'border-[#FF593C]' : 'border-gray-300'}`}>
                {method === 'cod' && <div className="w-3 h-3 rounded-full bg-[#FF593C]" />}
             </div>
          </label>
        </div>
      </div>

      {/* Sticky Bottom */}
      <div className="fixed bottom-16 inset-x-0 w-full bg-white border-t border-gray-100 p-4 pb-6 flex flex-col z-40">
        <div className="flex items-center justify-center mb-3">
          <ShieldCheck size={14} className="text-green-500 mr-1" />
          <p className="text-[10px] text-gray-500 font-medium">100% Secure Payments • Powered by Razorpay</p>
        </div>
        <button 
          onClick={handlePlaceOrder}
          disabled={total === 0}
          className="w-full bg-[#FF593C] text-white h-14 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform flex items-center justify-center disabled:opacity-50"
        >
          PLACE ORDER
        </button>
      </div>
    </main>
  );
}
