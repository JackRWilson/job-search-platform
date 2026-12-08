import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";

export function Topbar() {
    return (
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur">
            <MobileNav />
            <div className="ml-auto">
                <ThemeToggle />
            </div>
        </header>
    );
}