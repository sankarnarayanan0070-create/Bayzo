export const NEXT_PUBLIC_INSTANT_APP_ID = process.env.NEXT_PUBLIC_INSTANT_APP_ID;

if (typeof window !== "undefined" && !NEXT_PUBLIC_INSTANT_APP_ID) {
  console.warn("Warning: NEXT_PUBLIC_INSTANT_APP_ID is not defined in .env.local");
}

// Initialize InstantDB
import { init } from "@instantdb/react";
export const db = init({ appId: NEXT_PUBLIC_INSTANT_APP_ID || "" });
