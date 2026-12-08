"use client";

import { Menu } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Sheet,
    SheetContent,
    SheetTitle,
    SheetTrigger,
} from "@/components/ui/sheet";
import { NavLinks } from "@/components/layout/nav-links";

export function MobileNav() {
    const [open, setOpen] = useState(false);

    return (
        <Sheet open={open} onOpenChange={setOpen}>
            <SheetTrigger asChild>
                <Button variant="ghost" size="icon" className="md:hidden" aria-label="Open menu">
                    <Menu className="size-5" />
                </Button>
            </SheetTrigger>
            <SheetContent side="left" className="w-64 p-4">
                <SheetTitle className="px-3 pt-2 text-lg font-semibold tracking-tight">
                    Job Search HQ
                </SheetTitle>
                <div className="mt-6">
                    <NavLinks onNavigate={() => setOpen(false)} />
                </div>
            </SheetContent>
        </Sheet>
    );
}