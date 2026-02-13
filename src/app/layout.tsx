import HeartCursor from "@/components/HeartCursor";
import HeartBurst from "@/components/HeartBurst"; // Add this
import "./globals.css";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="antialiased cursor-none"> {/* Hide system cursor for the heart cursor */}
        <HeartCursor />
        <HeartBurst />  {/* Burst effect layer */}
        {children}
      </body>
    </html>
  );
}