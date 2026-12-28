import type { Metadata, Viewport } from "next";
import "./globals.css";
import Navbar from "@/components/Navbar";

export const metadata: Metadata = {
  title: "GymTracker",
  appleWebApp: {
    capable: true,
    title: "GymTracker",
    statusBarStyle: "black",
  },
};
export const viewport: Viewport = {
  themeColor: "#101115",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de">
      <body className="flex h-dvh flex-col text-foreground">
        <main className="flex flex-col flex-1 min-h-0 mx-auto w-full max-w-md px-6">
          {children}
        </main>
        <Navbar />
      </body>
    </html>
  );
}
