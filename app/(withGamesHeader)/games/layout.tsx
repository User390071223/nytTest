import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "@/app/globals.css";
import { Button } from "@/components/ui/button";
import Link from "next/link";
import { getSessionId, getTokenSet } from "@/app/lib/session";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Games",
  description: "Games",
};

export default async function GamesLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
const sessionId = await getSessionId();
  const tokens = getTokenSet(sessionId);
  const isLoggedIn = !!(tokens?.access_token || tokens?.id_token);

  return (
    <div>
        <header className="z-50 flex justify-between items-center h-12 sticky top-0 bg-white border-b border-gray-200">
            <div className="flex flex-row h-full items-center">
                <Button variant="ghost" className="h-full">
                    <img src ="/Images/nytLogo.png" className="h-full"></img>
                </Button>
            <div className ="border-l border-black max-h-[50%] my-auto h-full"></div>
                <p className="ml-4 my-auto text-3xl font-bold">Games</p>
            </div>  
            <div className="flex flex-row gap-4">
                <Button variant="default" size="xsm" className="!rounded-sm px-8 !font-bold bg-black text-white">SUBSCRIBE</Button>
                <Button variant="outline" size="xsm" className="!rounded-sm px-8 !font-bold bg-white border border-black text-black">
                    <Link href={isLoggedIn ? "/auth/logout" : "/auth/login"}>LOG {isLoggedIn ? "OUT" : "IN"}</Link>
                </Button>
            </div>
        </header>
        <div
            className={`${geistSans.variable} ${geistMono.variable} antialiased`}
        >
            {children}
        </div>
        <footer className="mt-12 border-t border-black">
            <div className="mx-auto max-w-[1100px] px-4 py-8 grid grid-cols-1 md:grid-cols-2 md:divide-x md:divide-black gap-6">
            <div>
                <p className="font-bold">About</p>
                <p className="text-sm text-neutral-700">
                Daily brain teasers and classic puzzles to challenge and entertain. Explore crosswords, logic games,
                    and more—all in one place.
                </p>  
            </div>
            <div className="md:pl-8">
                <nav className="grid grid-cols-2 gap-2 text-sm">
                <div className="flex flex-col gap-2">
                    <p className="font-bold">Support</p>
                    <a href="#" className="hover:underline">Help</a>
                    <a href="#" className="hover:underline">Contact</a>
                    <a href="#" className="hover:underline">Privacy Policy</a>
                    <a href="#" className="hover:underline">Terms of Service</a>
                </div>
                <div className="flex flex-col gap-2">
                    <p className="font-bold">Valorant</p>
                    <a href="#" className="hover:underline">joseph</a>
                    <a href="#" className="hover:underline">moseph</a>
                    <a href="#" className="hover:underline">boseph</a>
                    <a href="#" className="hover:underline">loseph</a>
                </div>
                </nav>
            </div>
            </div>
        </footer>
    </div>
  );
}
