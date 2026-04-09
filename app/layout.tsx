import BottomNav from "@/components/layout/BottomNav";
import { AppProvider } from "@/context/AppContext";
import "./globals.css";

export const metadata = {
  title: "Bayzo | Beach Bites",
  description: "Beach-Focused Food Delivery",
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        <AppProvider>
          <div id="root-container">
            {children}
            <BottomNav />
          </div>
        </AppProvider>
      </body>
    </html>
  );
}
