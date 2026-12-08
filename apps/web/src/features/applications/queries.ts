import { createServerSupabaseClient } from "@/lib/supabase/server-client";
import type { ApplicationRow, StatusRow } from "./types";

export async function listApplications(): Promise<ApplicationRow[]> {
    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("applications")
        .select("*")
        .order("created_at", { ascending: false });

    if (error) throw new Error(`Failed to load applications: ${error.message}`);
    return data;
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