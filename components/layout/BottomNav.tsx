"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, User } from "lucide-react";

export default function BottomNav() {
  const pathname = usePathname();

  // Don't show nav on auth, splash, or onboarding pages
  const hidePaths = ["/", "/signup", "/login", "/otp", "/details", "/onboarding"];
  if (hidePaths.includes(pathname)) return null;

  const tabs = [
    { name: "Home", href: "/home", icon: Home },
    { name: "Cart", href: "/cart", icon: ShoppingCart },
    { name: "Profile", href: "/profile", icon: User },
  ];

  return (
    <div className="fixed bottom-0 w-full max-w-md bg-white border-t border-gray-100 flex justify-around items-center h-16 px-2 z-50 shadow-[0_-4px_6px_-1px_rgba(0,0,0,0.05)]">
      {tabs.map((tab) => {
        const Icon = tab.icon;
        const isActive = pathname.startsWith(tab.href);
        return (
          <Link
            key={tab.name}
            href={tab.href}
            className={`flex flex-col items-center justify-center w-16 h-full transition-colors ${
              isActive ? "text-[#FF593C]" : "text-gray-400"
            }`}
          >
            <Icon size={24} className={`mb-1 ${isActive ? "fill-[#FF593C]/10" : ""}`} />
            <span className="text-[10px] font-semibold">{tab.name}</span>
          </Link>
        );
      })}
    </div>
  );
}
