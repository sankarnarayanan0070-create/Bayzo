"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowLeft, Search, X, Plus } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { foods, vendors } from "@/lib/mockData";

export default function SearchScreen() {
  const router = useRouter();
  const { addToCart } = useAppContext();
  const [query, setQuery] = useState("");

  const filteredFoods = query.length > 0 
    ? foods.filter(food => food.name.toLowerCase().includes(query.toLowerCase()) || 
                           vendors.find(v => v.id === food.vendorId)?.name.toLowerCase().includes(query.toLowerCase()))
    : [];

  return (
    <main className="flex min-h-screen w-full flex-col bg-white pb-20">
      <div className="bg-white border-b border-gray-100 p-4 sticky top-0 z-10 shadow-sm flex items-center space-x-3">
        <button onClick={() => router.back()} className="text-black shrink-0">
          <ArrowLeft size={24} />
        </button>
        <div className="relative flex-1">
          <Search size={20} className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search for Burgers, Fries..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full h-12 bg-gray-100 rounded-xl pl-10 pr-10 text-black font-medium outline-none focus:ring-2 focus:ring-[#FF593C]"
            autoFocus
          />
          {query.length > 0 && (
            <button 
              onClick={() => setQuery("")}
              className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-black p-1"
            >
              <X size={16} />
            </button>
          )}
        </div>
      </div>

      <div className="px-4 mt-6">
        {query.length === 0 ? (
          <div>
             <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-4">Popular Searches</h3>
             <div className="flex flex-wrap gap-2">
                {["Cheeseburger", "Pasta", "Ice Cream", "Fried Rice", "Mojito", "Fish Fry"].map(term => (
                  <button 
                    key={term}
                    onClick={() => setQuery(term)}
                    className="px-4 py-2 bg-gray-50 border border-gray-200 rounded-full text-sm font-semibold text-gray-700 active:bg-gray-100"
                  >
                    {term}
                  </button>
                ))}
             </div>
          </div>
        ) : filteredFoods.length === 0 ? (
           <div className="flex flex-col items-center justify-center py-20 text-center">
             <div className="w-20 h-20 bg-gray-50 rounded-full flex items-center justify-center text-3xl mb-4">
               🔍
             </div>
             <h2 className="text-xl font-black text-black mb-2">No results found</h2>
             <p className="text-gray-500 text-sm">We couldn't find anything matching "{query}". Try another search term!</p>
           </div>
        ) : (
          <div className="grid grid-cols-2 gap-4 animate-in fade-in duration-300">
            {filteredFoods.map((food) => {
              const vendor = vendors.find(v => v.id === food.vendorId);
              return (
                <div key={food.id} className="bg-white rounded-xl shadow-sm border border-gray-50 overflow-hidden flex flex-col">
                  <div 
                    className="h-32 bg-gray-100 w-full relative flex items-center justify-center cursor-pointer"
                    onClick={() => router.push(`/food/${food.id}`)}
                  >
                    {food.imagePlaceholder && (
                      <span className="text-gray-400 text-xs text-center px-4">
                        // IMAGE PLACEHOLDER<br/>Manual upload required
                      </span>
                    )}
                  </div>
                  <div className="p-3 flex-1 flex flex-col">
                    <h3 className="font-bold text-black text-sm leading-tight mb-1 line-clamp-2">{food.name}</h3>
                    <p className="text-xs text-gray-500 mb-2 truncate">{vendor?.name}</p>
                    
                    <div className="flex items-center mb-2">
                      <span className="text-yellow-400 text-xs mr-1">⭐</span>
                      <span className="text-xs font-bold text-gray-700">{food.rating}</span>
                    </div>

                    <div className="mt-auto flex items-center justify-between">
                      <div className="flex flex-col">
                        {food.offerPrice ? (
                          <>
                            <span className="font-black text-black">₹{food.offerPrice}</span>
                            <span className="text-[10px] text-gray-400 line-through">₹{food.price}</span>
                          </>
                        ) : (
                          <span className="font-black text-black">₹{food.price}</span>
                        )}
                      </div>
                      <button 
                        onClick={(e) => {
                          e.stopPropagation();
                          addToCart({ id: food.id, name: food.name, price: food.offerPrice || food.price, quantity: 1, vendorId: food.vendorId });
                        }}
                        className="w-8 h-8 bg-[#F8DE22] rounded-lg flex items-center justify-center text-black active:scale-95 shadow-sm"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </main>
  );
}
