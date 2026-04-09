"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

export default function SplashScreen() {
  const router = useRouter();

  useEffect(() => {
    const timer = setTimeout(() => {
      router.push("/onboarding");
    }, 2000);

    return () => clearTimeout(timer);
  }, [router]);

  return (
    <main className="flex h-screen w-full flex-col items-center justify-center bg-[#FF593C]">
      <div className="flex flex-col items-center animate-bounce">
        {/* Render the provided logo image */}
        <div className="relative w-48 h-48 mb-4">
          <img 
            src="/bayzo_logo.png" 
            alt="Bayzo Logo" 
            className="w-full h-full object-contain"
          />
        </div>
        
        <h1 className="text-5xl font-black text-[#FFF8F0] tracking-widest uppercase">
          BAYZO
        </h1>
        <p className="mt-3 text-lg font-medium text-[#FFF6F6] opacity-90">
          Sit, Relax, Enjoy
        </p>
      </div>
    </main>
  );
}
