import Form from "next/form";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import {
    EMPLOYMENT_TYPE_LABELS,
    EMPLOYMENT_TYPE_VALUES,
    WORK_ARRANGEMENT_LABELS,
    WORK_ARRANGEMENT_VALUES,
} from "../constants";
import {
    clearFiltersHref,
    hasActiveFilters,
    toSearchParams,
    type ApplicationFilters
} from "../filters";
import type { StatusRow } from "../types";

function FilterField({
    label,
    htmlFor,
    children,
}: {
    label: string;
    htmlFor: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-1.5">
            <Label htmlFor={htmlFor} className="text-xs text-muted-foreground">
                {label}
            </Label>
            {children}
        </div>
    );
}

export function FilterBar({
    filters,
    statuses,
}: {
    filters: ApplicationFilters;
    statuses: StatusRow[];
}) {
    return (
        // The key changes whenever the URL filters change, which remounts the form so its
        // inputs reset to the new values (e.g. after "Clear filters").
        <Form
            action="/applications"
            key={toSearchParams(filters).toString()}
            className="mb-4 space-y-3 rounded-lg border p-4"
        >
            <input type="hidden" name="sort" value={filters.sort} />
            <input type="hidden" name="dir" value={filters.dir} />
            <input type="hidden" name="view" value={filters.view} />

            <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <FilterField label="Search" htmlFor="q">
                    <Input
                        id="q"
                        name="q"
                        type="search"
                        placeholder="Job title or company"
                        defaultValue={filters.q}
                    />
                </FilterField>
                <FilterField label="Status" htmlFor="status">
                    <NativeSelect id="status" name="status" defaultValue={filters.status}>
                        <option value="">All statuses</option>
                        {statuses.map((status) => (
                            <option key={status.status_key} value={status.status_key}>
                                {status.label}
                            </option>
                        ))}
                    </NativeSelect>
                </FilterField>
                <FilterField label="Employment type" htmlFor="employment_type">
                    <NativeSelect
                        id="employment_type"
                        name="employment_type"
                        defaultValue={filters.employment_type}
                    >
                        <option value="">All types</option>
                        {EMPLOYMENT_TYPE_VALUES.map((value) => (
                            <option key={value} value={value}>
                                {EMPLOYMENT_TYPE_LABELS[value]}
                            </option>
                        ))}
                    </NativeSelect>
                </FilterField>
                <FilterField label="Work arrangement" htmlFor="work_arrangement">
                    <NativeSelect
                        id="work_arrangement"
                        name="work_arrangement"
                        defaultValue={filters.work_arrangement}
                    >
                        <option value="">All arrangements</option>
                        {WORK_ARRANGEMENT_VALUES.map((value) => (
                            <option key={value} value={value}>
                                {WORK_ARRANGEMENT_LABELS[value]}
                            </option>
                        ))}
                    </NativeSelect>
                </FilterField>
                <FilterField label="Location contains" htmlFor="location">
                    <Input
                        id="location"
                        name="location"
                        placeholder="Minnesota"
                        defaultValue={filters.location}
                    />
                </FilterField>
                <FilterField label="Minimum salary" htmlFor="min_salary">
                    <Input
                        id="min_salary"
                        name="min_salary"
                        type="number"
                        min="0"
                        step="any"
                        defaultValue={filters.min_salary ?? ""}
                    />
                </FilterField>
                <FilterField label="Applied from" htmlFor="applied_from">
                    <Input id="applied_from" name="applied_from" type="date" defaultValue={filters.applied_from} />
                </FilterField>
                <FilterField label="Applied to" htmlFor="applied_to">
                    <Input id="applied_to" name="applied_to" type="date" defaultValue={filters.applied_to} />
                </FilterField>
            </div>

            <div className="flex gap-2">
                <Button type="submit">Apply filters</Button>
                {hasActiveFilters(filters) && (
                    <Button variant="ghost" asChild>
                        <Link href={clearFiltersHref(filters)}>Clear filters</Link>
                    </Button>
                )}
            </div>
        </Form>
    );
}