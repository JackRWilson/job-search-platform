import { z } from "zod";
import { EMPLOYMENT_TYPE_VALUES, WORK_ARRANGEMENT_VALUES } from "./constants";

export const SORT_FIELDS = [
    "created_at",
    "application_date",
    "company_name",
    "salary",
    "status",
] as const;
export type SortField = (typeof SORT_FIELDS)[number];

const DEFAULT_DIRECTION: Record<SortField, "asc" | "desc"> = {
    created_at: "desc",
    application_date: "desc",
    company_name: "asc",
    salary: "desc",
    status: "asc",
};

// Next.js gives repeated params as arrays (?q=a&q=b). Keep the first.
const firstValue = (value: unknown) => (Array.isArray(value) ? value[0] : value);

// .catch() makes bad input fall back to a default instead of raising, so a
// hand-edited URL never crashes the page.
const text = z.preprocess(firstValue, z.string().trim().max(100)).catch("");

const dateParam = z.preprocess(firstValue, z.string().regex(/^\d{4}-\d{2}-\d{2}$/)).catch("");

const choice = <T extends readonly [string, ...string[]]>(values: T) =>
    z.preprocess(firstValue, z.union([z.enum(values), z.literal("")])).catch("");

const salaryParam = z
    .preprocess(
        firstValue,
        z
            .string()
            .trim()
            .transform((value) => (value === "" ? null : Number(value)))
            .refine((value) => value === null || (Number.isFinite(value) && value >= 0))
    )
    .catch(null);

const filtersSchema = z.object({
    q: text,
    status: text,
    employment_type: choice(EMPLOYMENT_TYPE_VALUES),
    work_arrangement: choice(WORK_ARRANGEMENT_VALUES),
    location: text,
    min_salary: salaryParam,
    applied_from: dateParam,
    applied_to: dateParam,
    sort: z.preprocess(firstValue, z.enum(SORT_FIELDS)).catch("created_at"),
    dir: z.preprocess(firstValue, z.enum(["asc", "desc"])).catch("desc"),
    view: z.preprocess(firstValue, z.enum(["table", "board"])).catch("table"),
});

export type ApplicationFilters = z.infer<typeof filtersSchema>;

export function parseFilters(
    searchParams: Record<string, string | string[] | undefined>
): ApplicationFilters {
    return filtersSchema.parse(searchParams);
}

export function hasActiveFilters(filters: ApplicationFilters): boolean {
    return Boolean(
        filters.q ||
        filters.status ||
        filters.employment_type ||
        filters.work_arrangement ||
        filters.location ||
        filters.min_salary !== null ||
        filters.applied_from ||
        filters.applied_to
    );
}

export function toSearchParams(filters: ApplicationFilters): URLSearchParams {
    const params = new URLSearchParams();
    const setIfPresent = (key: string, value: string | number | null) => {
        if (value !== null && value !== "") params.set(key, String(value));
    };

    setIfPresent("q", filters.q);
    setIfPresent("status", filters.status);
    setIfPresent("employment_type", filters.employment_type);
    setIfPresent("work_arrangement", filters.work_arrangement);
    setIfPresent("location", filters.location);
    setIfPresent("min_salary", filters.min_salary);
    setIfPresent("applied_from", filters.applied_from);
    setIfPresent("applied_to", filters.applied_to);

    if (filters.sort !== "created_at" || filters.dir !== "desc") {
        params.set("sort", filters.sort);
        params.set("dir", filters.dir);
    }
    if (filters.view !== "table") params.set("view", filters.view);
    return params;
}

export function applicationsHref(filters: ApplicationFilters): string {
    const query = toSearchParams(filters).toString();
    return query ? `/applications?${query}` : "/applications";
}

// Clicking the active column flips direction; clicking another column starts
// with that column's natural direction.
export function sortHref(filters: ApplicationFilters, field: SortField): string {
    const dir =
        filters.sort === field
            ? filters.dir === "asc"
                ? "desc"
                : "asc"
            : DEFAULT_DIRECTION[field];
    return applicationsHref({ ...filters, sort: field, dir });
}

// "Clear filters" resets everything except which view you're on.
export function clearFiltersHref(filters: ApplicationFilters): string {
    return filters.view === "table" ? "/applications" : `/applications?view=${filters.view}`;
}