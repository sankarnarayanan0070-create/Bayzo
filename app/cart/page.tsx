"use client";

import { useRouter } from "next/navigation";
import { ArrowLeft, Trash2, MapPin } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { beaches, zones } from "@/lib/mockData";

export default function CartScreen() {
  const router = useRouter();
  const { cart, removeFromCart, updateQuantity, selectedBeachId, selectedZoneId, deliveryFee } = useAppContext();

  const subtotal = cart.reduce((acc, item) => acc + item.price * item.quantity, 0);
  const total = subtotal > 0 ? subtotal + deliveryFee : 0;

  const currentBeach = beaches.find(b => b.id === selectedBeachId);
  const currentZone = zones.find(z => z.id === selectedZoneId);

  return (
    <main className="flex min-h-screen w-full flex-col bg-gray-50 pb-48">
      {/* Header */}
      <div className="bg-white flex items-center px-4 h-16 border-b border-gray-100 sticky top-0 z-10">
        <button type="button" onClick={() => router.back()} className="mr-4 text-black">
          <ArrowLeft size={24} />
        </button>
        <h1 className="font-bold text-lg text-black">Your Cart</h1>
      </div>

      <div className="px-4 mt-6">
        {cart.length === 0 ? (
          <div className="flex flex-col items-center justify-center py-20 text-center">
            <div className="w-32 h-32 bg-gray-100 rounded-full flex items-center justify-center mb-6">
              <span className="text-4xl">🛒</span>
            </div>
            <h2 className="text-xl font-black text-black mb-2">Your cart is empty</h2>
            <p className="text-gray-500 mb-8 max-w-[250px]">Looks like you haven't added any beach bites yet.</p>
            <button 
              onClick={() => router.push("/home")}
              className="bg-[#FF593C] text-black px-8 h-14 rounded-xl font-bold shadow-lg"
            >
              Browse Food
            </button>
          </div>
        ) : (
          <>
            {/* Delivery Location Card */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
              <div className="flex items-start">
                <MapPin className="text-[#FF593C] mr-3 mt-1" size={20} />
                <div>
                  <h3 className="font-bold text-sm text-black">Delivery Location</h3>
                  <p className="text-xs text-gray-500 mt-1 mb-2">
                    {currentBeach?.name} • <span className="font-semibold text-black">{currentZone?.name}</span>
                  </p>
                  <p className="text-[10px] text-[#FF593C] font-bold bg-[#FF593C]/10 inline-block px-2 py-1 rounded">
                    Zone-based delivery fee: ₹{deliveryFee}
                  </p>
                </div>
              </div>
            </div>

            {/* Cart Items */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6 space-y-6">
              {cart.map((item) => (
                <div key={item.id} className="flex justify-between items-center border-b border-gray-50 pb-6 last:border-0 last:pb-0">
                  <div className="flex-1 pr-4">
                    <h3 className="font-bold text-sm text-black mb-1 leading-tight">{item.name}</h3>
                    <div className="font-black text-black mb-3">₹{item.price}</div>
                  </div>
                  
                  <div className="flex flex-col items-end">
                    <div className="flex items-center bg-gray-100 rounded-lg h-10 p-1 mb-2">
                      <button 
                        onClick={() => updateQuantity(item.id, -1)}
                        className="w-8 h-full flex items-center justify-center text-black bg-white rounded-md shadow-sm"
                      >
                        -
                      </button>
                      <span className="w-8 text-center font-bold text-sm text-black">{item.quantity}</span>
                      <button 
                        onClick={() => updateQuantity(item.id, 1)}
                        className="w-8 h-full flex items-center justify-center text-black bg-white rounded-md shadow-sm"
                      >
                        +
                      </button>
                    </div>
                    <button onClick={() => removeFromCart(item.id)} className="text-gray-400 p-1">
                      <Trash2 size={16} />
                    </button>
                  </div>
                </div>
              ))}
            </div>

            {/* Bill Details */}
            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-4 mb-6">
              <h3 className="font-bold text-black mb-4">Bill Details</h3>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between text-gray-600">
                  <span>Item Total</span>
                  <span className="font-medium text-black">₹{subtotal}</span>
                </div>
                <div className="flex justify-between text-gray-600 border-b border-dashed border-gray-200 pb-3">
                  <span>Delivery Partner Fee</span>
                  <span className="font-medium text-black">₹{deliveryFee}</span>
                </div>
                <div className="flex justify-between text-lg font-black text-black pt-1">
                  <span>Grand Total</span>
                  <span>₹{total}</span>
                </div>
              </div>
            </div>
          </>
        )}
      </div>

      {/* Sticky Checkout Bar */}
      {cart.length > 0 && (
        <div className="fixed bottom-16 inset-x-0 w-full bg-white border-t border-gray-100 p-4 pb-6 z-40">
          <div className="flex justify-between items-center mb-3 px-1">
            <span className="text-sm font-bold text-gray-500 uppercase tracking-wider">Total to pay</span>
            <span className="font-black text-2xl text-black">₹{total}</span>
          </div>
          <button 
            onClick={() => router.push("/review")}
            className="w-full bg-[#FF593C] text-white h-14 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform flex items-center justify-center"
          >
            PROCEED TO PAYMENT
          </button>
        </div>
      )}
    </main>
  );
}
