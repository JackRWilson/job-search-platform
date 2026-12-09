"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Suspense } from "react";
import { cn } from "@/lib/utils";
import { navigation } from "@/config/navigation";

type NavListProps = {
    pathname: string | null;
    onNavigate?: () => void;
};

// Pure rendering: given a pathname (or null while it's unknown), draw the links.
function NavList({ pathname, onNavigate }: NavListProps) {
    return (
        <nav className="flex flex-col gap-1">
            {navigation.map(({ href, label, icon: Icon }) => {
                const active =
                    pathname !== null && (pathname === href || pathname.startsWith(`${href}/`));
                return (
                    <Link
                        key={href}
                        href={href}
                        onClick={onNavigate}
                        className={cn(
                            "flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium transition-colors",
                            active
                                ? "bg-primary text-primary-foreground"
                                : "text-muted-foreground hover:bg-accent hover:text-accent-foreground"
                        )}
                    >
                        <Icon className="size-4" />
                        {label}
                    </Link>
                );
            })}
        </nav>
    );
}

// The only component that reads the URL, so it's the only one that has to wait for it.
function ActiveNavList({ onNavigate }: { onNavigate?: () => void }) {
    const pathname = usePathname();
    return <NavList pathname={pathname} onNavigate={onNavigate} />;
}

export function NavLinks({ onNavigate }: { onNavigate?: () => void }) {
    return (
        <Suspense fallback={<NavList pathname={null} onNavigate={onNavigate} />}>
            <ActiveNavList onNavigate={onNavigate} />
        </Suspense>
    );
}