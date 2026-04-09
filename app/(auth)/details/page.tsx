"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { User, Calendar } from "lucide-react";
import { useAppContext } from "@/context/AppContext";

export default function BasicDetailsScreen() {
  const router = useRouter();
  const { setUserName } = useAppContext();
  
  const [name, setName] = useState("");
  const [age, setAge] = useState("");
  const [gender, setGender] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (name) {
       setUserName(name);
    }
    router.push("/home");
  };

  const genders = ["Male", "Female", "Other"];

  return (
    <main className="flex min-h-screen w-full flex-col bg-[#1A1A2E] px-6 py-12 overflow-y-auto">
      <div className="mb-6 flex-1 flex flex-col justify-center">
        <h1 className="text-3xl font-black text-[#FFF8F0] mb-2 tracking-wide">
          Basic Details
        </h1>
        <p className="text-[#FFF6F6] opacity-70 mb-10 text-base">
          Let's get to know you better.
        </p>

        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="relative">
            <User className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="text"
              placeholder="Full Name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="w-full bg-white/10 text-[#FFF8F0] h-14 rounded-xl pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#FF593C] placeholder:text-gray-400"
              required
            />
          </div>

          <div className="relative">
            <Calendar className="absolute left-4 top-1/2 transform -translate-y-1/2 text-gray-400" size={20} />
            <input
              type="number"
              placeholder="Age"
              value={age}
              onChange={(e) => setAge(e.target.value)}
              className="w-full bg-white/10 text-[#FFF8F0] h-14 rounded-xl pl-12 pr-4 outline-none focus:ring-2 focus:ring-[#FF593C] placeholder:text-gray-400"
              required
            />
          </div>

          <div className="space-y-3">
             <label className="text-sm font-bold text-gray-400 ml-1">Gender</label>
             <div className="flex justify-between space-x-3">
               {genders.map((g) => (
                 <button
                   key={g}
                   type="button"
                   onClick={() => setGender(g)}
                   className={`flex-1 h-12 rounded-xl font-semibold text-sm transition-colors duration-200 border ${
                     gender === g 
                      ? "bg-[#FF593C] text-white border-[#FF593C]" 
                      : "bg-transparent text-gray-400 border-gray-600"
                   }`}
                 >
                   {g}
                 </button>
               ))}
             </div>
          </div>

          <button
            type="submit"
            disabled={!name || !age || !gender}
            className="w-full bg-[#FF593C] text-black h-16 rounded-xl font-bold text-lg shadow-lg active:scale-95 transition-transform mt-10 disabled:opacity-50"
          >
            CONTINUE
          </button>
        </form>
      </div>
    </main>
  );
}
