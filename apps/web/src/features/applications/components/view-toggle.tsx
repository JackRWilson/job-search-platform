import { Columns3, List } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { applicationsHref, type ApplicationFilters } from "../filters";

const VIEWS = [
    { value: "table", label: "Table", icon: List },
    { value: "board", label: "Board", icon: Columns3 },
] as const;

export function ViewToggle({ filters }: { filters: ApplicationFilters }) {
    return (
        <div className="inline-flex rounded-md border p-0.5" role="group" aria-label="Choose view">
            {VIEWS.map(({ value, label, icon: Icon }) => {
                const active = filters.view === value;
                return (
                    <Button key={value} asChild size="sm" variant={active ? "secondary" : "ghost"}>
                        <Link
                            href={applicationsHref({ ...filters, view: value })}
                            aria-current={active ? "page" : undefined}
                        >
                            <Icon className="size-4" />
                            {label}
                        </Link>
                    </Button>
                );
            })}
        </div>
    );
}