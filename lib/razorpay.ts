export const NEXT_PUBLIC_RAZORPAY_KEY_ID = process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID;

if (typeof window !== "undefined" && !NEXT_PUBLIC_RAZORPAY_KEY_ID) {
  console.warn("Warning: NEXT_PUBLIC_RAZORPAY_KEY_ID is not defined in .env.local");
}

export const initializeRazorpay = (): Promise<boolean> => {
  return new Promise((resolve) => {
    if (typeof window === "undefined") {
      resolve(false);
      return;
    }
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.onload = () => resolve(true);
    script.onerror = () => resolve(false);
    document.body.appendChild(script);
  });
};
