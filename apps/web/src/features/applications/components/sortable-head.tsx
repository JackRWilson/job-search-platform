import { ArrowDown, ArrowUp, ArrowUpDown } from "lucide-react";
import Link from "next/link";
import { TableHead } from "@/components/ui/table";
import { sortHref, type ApplicationFilters, type SortField } from "../filters";

export function SortableHead({
    field,
    label,
    filters,
}: {
    field: SortField;
    label: string;
    filters: ApplicationFilters;
}) {
    const active = filters.sort === field;
    const Icon = !active ? ArrowUpDown : filters.dir === "asc" ? ArrowUp : ArrowDown;

    return (
        <TableHead
            aria-sort={active ? (filters.dir === "asc" ? "ascending" : "descending") : "none"}
        >
            <Link
                href={sortHref(filters, field)}
                className="inline-flex items-center gap-1 hover:text-foreground"
            >
                {label}
                <Icon className={active ? "size-3.5" : "size-3.5 opacity-40"} />
            </Link>
        </TableHead>
    );
}