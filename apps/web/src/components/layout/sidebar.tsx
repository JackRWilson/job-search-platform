import { NavLinks } from "@/components/layout/nav-links";

export function Sidebar() {
    return (
        <aside className="sticky top-0 hidden h-screen w-64 shrink-0 flex-col gap-6 border-r bg-card p-4 md:flex">
            <div className="px-3 pt-2 text-lg font-semibold tracking-tight">
                Job Search HQ
            </div>
            <NavLinks />
        </aside>
    );
}