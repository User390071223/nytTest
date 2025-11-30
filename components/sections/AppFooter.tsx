'use client';
import { usePathname } from "next/navigation";
export default function AppFooter() {
    const pathname = usePathname();
    if (pathname === "/games/wordle") {
        return null;
    }
    return (
        <footer className="mt-12 mb-8 border-t border-black pt-4 text-center text-xs text-neutral-600">
            © {new Date().getFullYear()}
        </footer>
    );
}