import { LogOut } from "lucide-react";
import { signOut } from "@/app/(dashboard)/actions";
import { MobileNav } from "@/components/layout/mobile-nav";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { Button } from "@/components/ui/button";

export function Topbar() {
    return (
        <header className="sticky top-0 z-10 flex h-14 items-center justify-between border-b bg-background/80 px-4 backdrop-blur">
            <MobileNav />
            <div className="ml-auto flex items-center gap-1">
                <ThemeToggle />
                <form action={signOut}>
                    <Button variant="ghost" size="icon" type="submit" aria-label="Log out">
                        <LogOut className="size-4" />
                    </Button>
                </form>
            </div>
        </header>
    );
}