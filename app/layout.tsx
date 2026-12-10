import type { Metadata } from "next";
import "./globals.css";
<<<<<<< Updated upstream
=======
import Navbar from "@/components/Navbar";
import Header from "@/components/Header";
>>>>>>> Stashed changes

export const metadata: Metadata = {
  title: "GymTracker",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html lang="de">
      <body className="flex min-h-dvh flex-col">
        <Header date={new Date()} text="Willkommen" />
        <main className="mx-auto w-full max-w-md flex-1 px-6">{children}</main>
      </body>
    </html>
  );
}
