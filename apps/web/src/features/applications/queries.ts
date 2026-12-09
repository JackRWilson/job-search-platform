import { createServerSupabaseClient } from "@/lib/supabase/server-client";
import type { ApplicationFilters } from "./filters";
import type { ApplicationRow, StatusHistoryRow, StatusRow } from "./types";

// Escape LIKE wildcards so a search for "100%" matches a literal percent sign.
function likePattern(value: string): string {
    return `%${value.replace(/[\\%_]/g, "\\$&")}%`;
}

// Inside .or("...") the filter is one string, so commas and parentheses in user
// text would be parsed as syntax. Double-quoting makes PostgREST treat it as a value.
function quoteForOrFilter(value: string): string {
    return `"${value.replace(/\\/g, "\\\\").replace(/"/g, '\\"')}"`;
}

type SortSpec = { column: string; ascending: boolean; nullsFirst?: boolean };

function getSortSpecs(filters: ApplicationFilters): SortSpec[] {
    const ascending = filters.dir === "asc";
    const newestFirst: SortSpec = { column: "created_at", ascending: false };

    switch (filters.sort) {
        case "application_date":
            return [{ column: "application_date", ascending, nullsFirst: false }, newestFirst];
        case "company_name":
            return [{ column: "company_name", ascending }, newestFirst];
        case "salary":
            return [{ column: "salary_max", ascending, nullsFirst: false }, newestFirst];
        case "created_at":
            return [{ column: "created_at", ascending }];
        default:
            // "status" is sorted in code below, because its order lives in another table.
            return [newestFirst];
    }
}

export async function listApplications(
    filters: ApplicationFilters,
    statuses: StatusRow[]
): Promise<ApplicationRow[]> {
    const supabase = await createServerSupabaseClient();
    let query = supabase.from("applications").select("*");

    if (filters.q) {
        const pattern = quoteForOrFilter(likePattern(filters.q));
        query = query.or(`job_title.ilike.${pattern},company_name.ilike.${pattern}`);
    }
    if (filters.status) query = query.eq("status_key", filters.status);
    if (filters.employment_type) query = query.eq("employment_type", filters.employment_type);
    if (filters.work_arrangement) query = query.eq("work_arrangement", filters.work_arrangement);
    if (filters.location) query = query.ilike("location", likePattern(filters.location));
    if (filters.applied_from) query = query.gte("application_date", filters.applied_from);
    if (filters.applied_to) query = query.lte("application_date", filters.applied_to);
    if (filters.min_salary !== null) {
        // Keep a posting if the top of its range meets the minimum (or its only number does).
        // min_salary is a validated number, so interpolating it is safe.
        const floor = filters.min_salary;
        query = query.or(`salary_max.gte.${floor},and(salary_max.is.null,salary_min.gte.${floor})`);
    }

    const [firstSort, ...restSorts] = getSortSpecs(filters);
    let ordered = query.order(firstSort.column, {
        ascending: firstSort.ascending,
        nullsFirst: firstSort.nullsFirst,
    });
    for (const spec of restSorts) {
        ordered = ordered.order(spec.column, {
            ascending: spec.ascending,
            nullsFirst: spec.nullsFirst,
        });
    }

    const { data, error } = await ordered;
    if (error) throw new Error(`Failed to load applications: ${error.message}`);

    if (filters.sort === "status") {
        const statusOrder = new Map(statuses.map((status) => [status.status_key, status.sort_order]));
        const direction = filters.dir === "asc" ? 1 : -1;
        return [...data].sort(
            (a, b) =>
                ((statusOrder.get(a.status_key) ?? 999) - (statusOrder.get(b.status_key) ?? 999)) *
                direction
        );
    }
    return data;
}

// Unfiltered total, so the page can tell "no applications yet" from "no matches".
export async function countApplications(): Promise<number> {
    const supabase = await createServerSupabaseClient();
    const { count, error } = await supabase
        .from("applications")
        .select("application_id", { count: "exact", head: true });

    if (error) throw new Error(`Failed to count applications: ${error.message}`);
    return count ?? 0;
}

export async function listStatuses(): Promise<StatusRow[]> {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("application_statuses")
        .select("*")
        .eq("is_active", true)
        .order("sort_order");

    if (error) throw new Error(`Failed to load statuses: ${error.message}`);
    return data;
}

export async function getApplication(applicationId: string): Promise<ApplicationRow | null> {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("applications")
        .select("*")
        .eq("application_id", applicationId)
        .maybeSingle();

    if (error) throw new Error(`Failed to load application: ${error.message}`);
    return data;
}

export async function listStatusHistory(applicationId: string): Promise<StatusHistoryRow[]> {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("application_status_history")
        .select("*")
        .eq("application_id", applicationId)
        .order("changed_at", { ascending: false });

    if (error) throw new Error(`Failed to load status history: ${error.message}`);
    return data;
}