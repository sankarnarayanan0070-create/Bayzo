"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { ArrowLeft, Star, Clock, MapPin, Plus, Minus } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { foods, vendors } from "@/lib/mockData";

export default function FoodDetailScreen() {
  const router = useRouter();
  const params = useParams();
  const foodId = params.id as string;
  const { addToCart } = useAppContext();
  
  const [quantity, setQuantity] = useState(1);

  const food = foods.find(f => f.id === foodId);
  if (!food) {
    return <div className="p-8 text-center bg-gray-50 h-screen">Loading or Not Found...</div>;
  }
  const vendor = vendors.find(v => v.id === food.vendorId);
  const currentPrice = food.offerPrice || food.price;

  return (
    <main className="flex min-h-screen w-full flex-col bg-white overflow-y-auto pb-24">
      {/* Header Image Area */}
      <div className="relative w-full h-72 bg-gray-200 flex flex-col justify-between">
        <div className="absolute top-0 left-0 w-full p-4 flex justify-between z-10">
          <button onClick={() => router.back()} className="w-10 h-10 bg-white/80 backdrop-blur-md rounded-full flex items-center justify-center text-black shadow-sm">
            <ArrowLeft size={20} />
          </button>
        </div>
        
        {food.imagePlaceholder && (
          <div className="flex-1 flex items-center justify-center text-gray-500 flex-col">
            <span className="mb-2">📷</span>
            <span className="text-sm font-medium">// IMAGE PLACEHOLDER</span>
            <span className="text-xs">Manual upload required</span>
          </div>
        )}
        
        {/* Curved bottom edge */}
        <div className="absolute bottom-0 w-full h-6 bg-white rounded-t-3xl border-t border-white" />
      </div>

      {/* Content */}
      <div className="px-5 -mt-2">
        <div className="flex justify-between items-start mb-2">
          <h1 className="text-2xl font-black text-black leading-tight w-3/4">{food.name}</h1>
          <div className="flex items-center bg-green-50 px-2 py-1 rounded-lg">
            <Star size={14} className="text-green-600 fill-green-600 mr-1" />
            <span className="text-green-700 font-bold text-sm">{food.rating}</span>
          </div>
        </div>
        
        <p className="text-gray-500 font-medium text-sm flex items-center mb-6">
          <MapPin size={14} className="mr-1" />
          {vendor?.name}
        </p>

        <div className="flex items-center space-x-6 mb-8 border-y border-gray-100 py-4">
          <div className="flex items-center">
            <Clock size={18} className="text-[#FF593C] mr-2" />
            <span className="text-sm font-bold text-black">15-20 Min</span>
          </div>
          <div className="flex flex-col">
            <span className="text-[10px] text-gray-400 font-bold uppercase tracking-wider">Price</span>
            <div className="flex items-end">
              <span className="font-black text-xl text-black">₹{currentPrice}</span>
              {food.offerPrice && <span className="text-xs text-gray-400 line-through ml-2 mb-1">₹{food.price}</span>}
            </div>
          </div>
        </div>

        <div>
          <h3 className="font-bold text-black text-lg mb-2">Description</h3>
          <p className="text-gray-500 text-sm leading-relaxed mb-6">
            {food.description}
          </p>
        </div>
      </div>

      {/* Sticky Bottom Bar */}
      <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 p-4 pb-6 flex items-center justify-between z-50">
        <div className="flex items-center bg-gray-100 rounded-xl h-14 p-1">
          <button 
            onClick={() => setQuantity(Math.max(1, quantity - 1))}
            className="w-10 h-full flex items-center justify-center text-black bg-white rounded-lg shadow-sm"
          >
            <Minus size={18} />
          </button>
          <span className="w-12 text-center font-bold text-black">{quantity}</span>
          <button 
            onClick={() => setQuantity(quantity + 1)}
            className="w-10 h-full flex items-center justify-center text-black bg-white rounded-lg shadow-sm"
          >
            <Plus size={18} />
          </button>
        </div>

        <button 
          onClick={() => {
            addToCart({ id: food.id, name: food.name, price: currentPrice, quantity, vendorId: food.vendorId });
            router.push('/cart');
          }}
          className="flex-1 ml-4 bg-[#F8DE22] text-black h-14 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform"
        >
          Add to Cart <span className="text-sm ml-1 font-medium opcaity-80">• ₹{currentPrice * quantity}</span>
        </button>
      </div>
    </main>
  );
}
