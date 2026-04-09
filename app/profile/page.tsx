"use client";

import { useRouter } from "next/navigation";
import { User, MapPin, Heart, Bell, CreditCard, Clock, Settings, LogOut, ChevronRight } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function ProfileScreen() {
  const router = useRouter();
  const { userName, userPhone } = useAppContext();

  const profileLinks = [
    { name: "Personal Info", icon: User, path: "/personal-info" },
    { name: "My Addresses", icon: MapPin, path: "/addresses" },
    { name: "Favourites", icon: Heart, path: "/favourites" },
    { name: "Notifications", icon: Bell, path: "/notifications" },
    { name: "Payment Methods", icon: CreditCard, path: "/payment-methods" },
    { name: "Order History", icon: Clock, path: "/orders" },
    { name: "Settings", icon: Settings, path: "/settings" },
  ];

  const handleLogout = () => {
    // Clear auth and navigate
    router.replace("/login");
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-gray-50 pb-24">
      {/* Profile Header */}
      <div className="bg-[#1A1A2E] text-white pt-8 pb-10 px-6 rounded-b-[40px] shadow-md">
        <div className="flex items-center space-x-5 mt-4">
          <div className="w-20 h-20 bg-gray-300 border-4 border-white/20 rounded-full flex items-center justify-center text-4xl overflow-hidden shadow-lg">
             {/* // IMAGE PLACEHOLDER - Manual upload required */}
             <span className="text-gray-500 text-[10px] font-bold text-center leading-tight">IMAGE<br/>HERE</span>
          </div>
          <div>
            <h1 className="text-2xl font-black text-[#FFF8F0]">{userName || "Guest"}</h1>
            <p className="text-[#FFF6F6] opacity-70 text-sm font-medium">{userPhone}</p>
            <p className="text-[#FFF6F6] opacity-70 text-sm">user@example.com</p>
          </div>
        </div>
      </div>

      {/* Menu Links */}
      <div className="px-5 mt-6 space-y-3">
        {profileLinks.map((link, index) => {
          const Icon = link.icon;
          return (
            <button
              key={index}
              onClick={() => router.push(link.path)}
              className="w-full bg-white flex items-center justify-between p-4 rounded-xl border border-gray-100 shadow-sm active:scale-95 transition-transform"
            >
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gray-50 rounded-lg flex items-center justify-center mr-4 text-[#FF593C]">
                  <Icon size={20} />
                </div>
                <span className="font-bold text-sm text-black">{link.name}</span>
              </div>
              <ChevronRight size={18} className="text-gray-400" />
            </button>
          );
        })}
      </div>

      <div className="px-5 mt-8 mb-6">
        <button 
          onClick={handleLogout}
          className="w-full bg-red-50 text-red-600 flex items-center justify-center p-4 rounded-xl font-bold shadow-sm active:scale-95 transition-transform"
        >
          <LogOut size={20} className="mr-2" />
          Log Out
        </button>
        <p className="text-center text-gray-400 text-xs mt-6 font-medium">App Version 1.0.0</p>
      </div>
    </main>
  );
}
