"use client";

import { useEffect, useState, useRef } from "react";
import { useRouter } from "next/navigation";
import { Bell, Search, MapPin, Plus, ChevronDown, X } from "lucide-react";
import { useAppContext } from "@/context/AppContext";
import { beaches, zones, categories, foods, vendors } from "@/lib/mockData";

export default function HomeScreen() {
  const router = useRouter();
  const { 
    selectedBeachId, setSelectedBeachId, 
    selectedZoneId, setSelectedZoneId, 
    addToCart,
    userName 
  } = useAppContext();
  
  const [activeCategory, setActiveCategory] = useState("c0"); // 'All'

  // Bottom Sheet State
  const [showLocationSheet, setShowLocationSheet] = useState(false);
  const [tempBeachId, setTempBeachId] = useState<string | null>(selectedBeachId);
  const [tempZoneId, setTempZoneId] = useState<string | null>(selectedZoneId);

  // Promo Banner Auto Slide State
  const [activeSlide, setActiveSlide] = useState(0);
  const scrollRef = useRef<HTMLDivElement>(null);

  // Set defaults if empty on mount
  useEffect(() => {
    if (!selectedBeachId && beaches.length > 0) setSelectedBeachId(beaches[0].id);
    if (!selectedZoneId && zones.length > 0) setSelectedZoneId(zones[0].id);
  }, [selectedBeachId, selectedZoneId, setSelectedBeachId, setSelectedZoneId]);

  // Sync temp state when opening sheet
  useEffect(() => {
    if (showLocationSheet) {
      setTempBeachId(selectedBeachId);
      setTempZoneId(selectedZoneId);
    }
  }, [showLocationSheet, selectedBeachId, selectedZoneId]);

  // Handle Banner Interval
  useEffect(() => {
    const slideCount = 3;
    const interval = setInterval(() => {
      setActiveSlide((prev) => {
        const nextSlide = (prev + 1) % slideCount;
        if (scrollRef.current) {
          const slideWidth = scrollRef.current.clientWidth;
          scrollRef.current.scrollTo({ left: slideWidth * nextSlide, behavior: "smooth" });
        }
        return nextSlide;
      });
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  // Handle manual scroll update
  const handleScroll = (e: React.UIEvent<HTMLDivElement>) => {
    const scrollPos = e.currentTarget.scrollLeft;
    const slideWidth = e.currentTarget.clientWidth;
    const currentSlide = Math.round(scrollPos / slideWidth);
    if (currentSlide !== activeSlide) setActiveSlide(currentSlide);
  };

  let displayedFoods = foods;
  if (activeCategory !== "c0") {
    displayedFoods = foods.filter((f) => f.categoryId === activeCategory);
  }

  const currentBeach = beaches.find(b => b.id === selectedBeachId);
  const currentZone = zones.find(z => z.id === selectedZoneId);
  const displayLocation = currentBeach && currentZone 
      ? `${currentBeach.name} • ${currentZone.name.split(' (')[0]}`
      : "Select Location";

  return (
    <main className="flex min-h-screen w-full flex-col bg-gray-50 pb-24 relative overflow-x-hidden">
      
      {/* Location Modal / Bottom Sheet */}
      {showLocationSheet && (
        <div className="fixed inset-0 z-[100] flex flex-col justify-end">
          <div 
            className="absolute inset-0 bg-black/50 backdrop-blur-sm transition-opacity"
            onClick={() => setShowLocationSheet(false)}
          />
          <div className="bg-white w-full rounded-t-3xl min-h-[60vh] max-h-[85vh] flex flex-col relative z-10 animate-in slide-in-from-bottom-full duration-300">
            <div className="w-12 h-1.5 bg-gray-200 rounded-full mx-auto mt-3 mb-2" />
            
            <div className="px-5 py-4 flex justify-between items-center border-b border-gray-100">
               <h2 className="text-xl font-black text-black">Select Location</h2>
               <button onClick={() => setShowLocationSheet(false)} className="text-gray-400 p-1 bg-gray-100 rounded-full">
                 <X size={20} />
               </button>
            </div>

            <div className="flex-1 overflow-y-auto px-5 py-6">
               <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">1. Choose Area</h3>
               <div className="space-y-3 mb-8">
                 {beaches.map((b) => (
                   <div 
                     key={b.id} 
                     onClick={() => {
                       setTempBeachId(b.id);
                       setTempZoneId(null);
                     }}
                     className={`flex items-center justify-between p-4 rounded-xl border ${tempBeachId === b.id ? 'border-[#FF593C] bg-orange-50/30' : 'border-gray-200'} cursor-pointer transition-colors shadow-sm`}
                   >
                     <div className="flex items-center">
                       <MapPin size={20} className={tempBeachId === b.id ? "text-[#FF593C]" : "text-gray-400"} />
                       <span className={`ml-3 font-bold ${tempBeachId === b.id ? "text-black" : "text-gray-600"}`}>{b.name}</span>
                     </div>
                     <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${tempBeachId === b.id ? 'border-[#FF593C]' : 'border-gray-300'}`}>
                        {tempBeachId === b.id && <div className="w-3.5 h-3.5 rounded-full bg-[#FF593C]" />}
                     </div>
                   </div>
                 ))}
               </div>

               {tempBeachId && (() => {
                 const selectedTempBeach = beaches.find(b => b.id === tempBeachId);
                 const allowedZones = selectedTempBeach ? zones.slice(0, selectedTempBeach.maxZones) : [];
                 return (
                 <>
                   <h3 className="text-sm font-bold text-gray-500 uppercase tracking-wider mb-4">2. Choose Delivery Radius</h3>
                   <div className="space-y-3 mb-4">
                     {allowedZones.map((z) => (
                       <div 
                         key={z.id} 
                         onClick={() => setTempZoneId(z.id)} 
                         className={`flex items-center justify-between p-4 rounded-xl border ${tempZoneId === z.id ? 'border-[#FF593C] bg-orange-50/30' : 'border-gray-200'} cursor-pointer transition-colors shadow-sm`}
                       >
                         <div className="flex items-center">
                           <span className={`font-bold ${tempZoneId === z.id ? "text-black" : "text-gray-600"}`}>
                             {z.name.split(' (')[0]}
                           </span>
                           <span className="ml-2 text-xs font-medium text-gray-400">
                             ({z.name.split('(')[1]}
                           </span>
                         </div>
                         <div className={`w-6 h-6 rounded-full border-2 flex items-center justify-center ${tempZoneId === z.id ? 'border-[#FF593C]' : 'border-gray-300'}`}>
                            {tempZoneId === z.id && <div className="w-3.5 h-3.5 rounded-full bg-[#FF593C]" />}
                         </div>
                       </div>
                     ))}
                   </div>
                 </>
                 );
               })()}
            </div>

            <div className="border-t border-gray-100 p-4 pb-6 bg-white shrink-0">
               <button 
                 disabled={!tempBeachId || !tempZoneId}
                 onClick={() => {
                   if(tempBeachId) setSelectedBeachId(tempBeachId);
                   if(tempZoneId) setSelectedZoneId(tempZoneId);
                   setShowLocationSheet(false);
                 }}
                 className="w-full bg-[#FF593C] text-black h-16 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform disabled:opacity-50"
               >
                 CONFIRM LOCATION
               </button>
            </div>
          </div>
        </div>
      )}

      {/* TOP HEADER */}
      <div className="bg-white px-4 pt-6 pb-2 border-b border-gray-100 z-10 sticky top-0 shadow-sm flex flex-col justify-center">
        <div className="flex justify-between items-center mb-4">
          <button 
            onClick={() => setShowLocationSheet(true)}
            className="flex items-center flex-1 pr-2 active:opacity-70 transition-opacity"
          >
            <div className="w-10 h-10 bg-orange-50 text-[#FF593C] rounded-full flex items-center justify-center shrink-0 mr-3">
              <MapPin size={20} />
            </div>
            <div className="flex flex-col items-start truncate">
              <span className="text-xs font-bold text-gray-400 uppercase tracking-wider mb-0.5">Delivering to</span>
              <div className="flex items-center text-black font-extrabold text-[15px] leading-tight truncate">
                <span className="truncate">{displayLocation}</span>
                <ChevronDown size={16} className="ml-1 text-[#FF593C] shrink-0" />
              </div>
            </div>
          </button>

          <div className="pl-4">
            <button className="relative w-10 h-10 bg-gray-100 rounded-full flex items-center justify-center text-gray-700 flex-shrink-0 active:scale-95 transition-transform">
              <Bell size={20} />
              <span className="absolute top-0 right-0 w-3 h-3 bg-[#FF593C] rounded-full border-2 border-white"></span>
            </button>
          </div>
        </div>
        
        <h1 className="text-xl font-black text-black pb-3">
          Hey {userName}, Good Afternoon! 👋
        </h1>
      </div>

      {/* BODY */}
      <div className="px-4 mt-5 space-y-6">
        
        {/* Search */}
        <div 
          onClick={() => router.push("/search")}
          className="flex items-center bg-white h-14 rounded-xl px-4 shadow-sm border border-gray-100"
        >
          <Search size={20} className="text-gray-400 mr-3 shrink-0" />
          <span className="text-gray-400 font-medium truncate flex-1">Search Burger, Corn, Ice Cream...</span>
        </div>

        {/* Promo Banners Wrapper */}
        <div className="flex flex-col relative w-full">
          <div 
            ref={scrollRef}
            onScroll={handleScroll}
            className="flex overflow-x-auto snap-x snap-mandatory hide-scrollbar pb-2 pt-1 gap-4"
          >
            <div className="min-w-full snap-center h-[140px] bg-[#FF593C] rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden shadow-md shrink-0">
              <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-4 translate-y-4">
                <span className="text-8xl">🍔</span>
              </div>
              <h3 className="text-[#FFF8F0] font-black text-2xl mb-1 z-10 w-2/3 leading-tight">50% OFF on Burgers</h3>
              <p className="text-[#FFF6F6] text-sm font-medium z-10">Up to ₹100 • Use TRYBAYZO</p>
            </div>
            <div className="min-w-full snap-center h-[140px] bg-[#1A1A2E] rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden shadow-md shrink-0">
              <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-2 translate-y-2">
                <span className="text-8xl">🍦</span>
              </div>
              <h3 className="text-[#FFF8F0] font-black text-2xl mb-1 z-10 w-2/3 leading-tight">Cool Down</h3>
              <p className="text-gray-300 text-sm font-medium z-10">Free delivery on Ice Creams</p>
            </div>
            <div className="min-w-full snap-center h-[140px] bg-[#F8DE22] rounded-2xl p-5 flex flex-col justify-center relative overflow-hidden shadow-md shrink-0">
              <div className="absolute right-0 bottom-0 opacity-20 transform translate-x-1 translate-y-2">
                <span className="text-8xl">🥤</span>
              </div>
              <h3 className="text-black font-black text-2xl mb-1 z-10 w-2/3 leading-tight">Happy Hour</h3>
              <p className="text-gray-800 text-sm font-bold z-10">Buy 1 Get 1 on Beverages</p>
            </div>
          </div>
          
          {/* Indicators */}
          <div className="flex justify-center items-center space-x-1.5 mt-2">
             {[0, 1, 2].map((i) => (
                <div 
                  key={i} 
                  className={`h-1.5 rounded-full transition-all duration-300 ${activeSlide === i ? "w-4 bg-[#FF593C]" : "w-1.5 bg-gray-300"}`} 
                />
             ))}
          </div>
        </div>

        {/* Categories */}
        <div className="flex overflow-x-auto gap-3 hide-scrollbar pb-2">
          {categories.map((cat) => (
            <button
              key={cat.id}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex flex-col items-center min-w-[72px] p-3 rounded-xl transition-colors shrink-0 ${
                activeCategory === cat.id ? "bg-[#FF593C] text-white shadow-md" : "bg-white text-black border border-gray-100"
              }`}
            >
              <span className="text-2xl mb-1">{cat.icon}</span>
              <span className="text-[11px] font-bold whitespace-nowrap">{cat.name}</span>
            </button>
          ))}
        </div>

        {/* Food Grid */}
        <div>
          <h2 className="text-xl font-bold text-black mb-4">Recommended For You</h2>
          <div className="grid grid-cols-2 gap-4">
            {displayedFoods.map((food) => {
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
                        className="w-8 h-8 bg-[#F8DE22] rounded-lg flex items-center justify-center text-black active:scale-95 shadow-sm shrink-0"
                      >
                        <Plus size={18} />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
        
      </div>
    </main>
  );
}
