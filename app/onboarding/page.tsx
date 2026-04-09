"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { ArrowRight, Utensils, Navigation, Ticket } from "lucide-react";

const ONBOARDING_STEPS = [
  {
    title: "All Your Favorites",
    desc: "Discover the best beach bites right around you.",
    icon: Utensils,
  },
  {
    title: "Order From Beach Vendors",
    desc: "Direct support to local stalls with fast, zone-based delivery.",
    icon: Navigation,
  },
  {
    title: "Free Delivery Offers",
    desc: "Enjoy the sunset with free delivery on your first order.",
    icon: Ticket,
  },
];

export default function OnboardingScreen() {
  const router = useRouter();
  const [step, setStep] = useState(0);

  const handleNext = () => {
    if (step < ONBOARDING_STEPS.length - 1) {
      setStep(step + 1);
    } else {
      router.push("/mobile"); // or signup
    }
  };

  const currentStep = ONBOARDING_STEPS[step];
  const Icon = currentStep.icon;

  return (
    <main className="flex h-screen w-full flex-col bg-[#FF593C] p-6 relative overflow-hidden">
      <button 
        onClick={() => router.push("/mobile")}
        className="absolute top-8 right-6 text-[#FFF8F0] font-semibold text-sm opacity-80"
      >
        Skip
      </button>

      <div className="flex-1 flex flex-col items-center justify-center mt-12">
        <div className="bg-[#FFF8F0] p-10 rounded-full mb-10 shadow-xl transition-all duration-300 transform">
          <Icon size={72} color="#FF593C" />
        </div>
        
        <h2 className="text-3xl font-black text-center text-black mb-4 min-h-[80px]">
          {currentStep.title}
        </h2>
        <p className="text-center text-black opacity-80 font-medium text-lg max-w-[280px]">
          {currentStep.desc}
        </p>
      </div>

      <div className="mb-12 flex flex-col items-center">
        {/* Dot Indicators */}
        <div className="flex space-x-3 mb-10">
          {ONBOARDING_STEPS.map((_, i) => (
            <div 
              key={i} 
              className={`h-2.5 rounded-full transition-all duration-300 ${i === step ? "w-8 bg-[#1A1A2E]" : "w-2.5 bg-[#1A1A2E] opacity-30"}`} 
            />
          ))}
        </div>

        <button 
          onClick={handleNext}
          className="w-full bg-[#1A1A2E] text-[#FFF8F0] h-16 rounded-xl font-bold text-lg flex items-center justify-center shadow-lg active:scale-95 transition-transform"
        >
          {step === ONBOARDING_STEPS.length - 1 ? "GET STARTED" : "NEXT"}
          <ArrowRight className="ml-2" size={20} />
        </button>
      </div>
    </main>
  );
}
