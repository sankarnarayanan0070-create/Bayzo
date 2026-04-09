"use client";

import { useState } from "react";
import { useRouter, useParams } from "next/navigation";
import { Star } from "lucide-react";

export default function RatingScreen() {
  const router = useRouter();
  const params = useParams();
  const orderId = params.id as string;

  const [foodRating, setFoodRating] = useState(0);
  const [deliveryRating, setDeliveryRating] = useState(0);
  const [review, setReview] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    router.push("/home");
  };

  const StarRating = ({ rating, setRating }: { rating: number, setRating: (r: number) => void }) => {
    return (
      <div className="flex space-x-2">
        {[1, 2, 3, 4, 5].map((star) => (
          <button
            key={star}
            type="button"
            onClick={() => setRating(star)}
            className="focus:outline-none transition-transform active:scale-95"
          >
            <Star 
              size={36} 
              className={star <= rating ? "fill-[#F8DE22] text-[#F8DE22]" : "text-gray-300"} 
            />
          </button>
        ))}
      </div>
    );
  };

  return (
    <main className="flex min-h-screen w-full flex-col bg-white px-6 py-10">
      <div className="flex-1 overflow-y-auto">
        <h1 className="text-3xl font-black text-black mb-2 leading-tight">Delivered<br/>Successfully!</h1>
        <p className="text-gray-500 font-medium mb-8">Order #{orderId} • Enjoy your Beach Bites</p>

        <form id="rating-form" onSubmit={handleSubmit} className="space-y-8">
          <div className="bg-orange-50/50 p-6 rounded-2xl border border-orange-100">
            <h3 className="font-bold text-black mb-4">Rate the Food</h3>
            <StarRating rating={foodRating} setRating={setFoodRating} />
          </div>

          <div className="bg-blue-50/50 p-6 rounded-2xl border border-blue-100">
            <h3 className="font-bold text-black mb-4">Rate Delivery Boy</h3>
            <StarRating rating={deliveryRating} setRating={setDeliveryRating} />
          </div>

          <div>
            <h3 className="font-bold text-black mb-3">Any specific feedback?</h3>
            <textarea
              value={review}
              onChange={(e) => setReview(e.target.value)}
              placeholder="Tell us what you liked..."
              className="w-full bg-gray-50 border border-gray-200 rounded-xl p-4 text-black outline-none focus:ring-2 focus:ring-[#FF593C] h-32 resize-none"
            />
          </div>
        </form>
      </div>

      <div className="pt-4">
        <button 
          form="rating-form"
          type="submit"
          className="w-full bg-[#FF593C] text-black h-16 rounded-xl font-bold text-lg shadow-sm active:scale-95 transition-transform"
        >
          SUBMIT REVIEW
        </button>
        <button 
          onClick={() => router.push("/home")}
          className="w-full mt-4 text-gray-500 font-semibold h-12 flex items-center justify-center active:scale-95 transition-transform"
        >
          Skip
        </button>
      </div>
    </main>
  );
}
