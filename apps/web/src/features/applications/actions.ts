"use server";

import { revalidatePath } from "next/cache";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";
import { parseApplicationFormData } from "./schema";

export type ApplicationFormState = { error: string | null; success: boolean };
export type ActionResult = { error: string | null };

const UNIQUE_VIOLATION = "23505";
const DUPLICATE_URL_MESSAGE = "You've already saved an application with this job URL.";
const applicationIdSchema = z.string().uuid();

export async function createApplication(
    _previousState: ApplicationFormState,
    formData: FormData
): Promise<ApplicationFormState> {
    const parsed = parseApplicationFormData(formData);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message, success: false };
    }

    const supabase = await createServerSupabaseClient();
    const { error } = await supabase.from("applications").insert(parsed.data);

    if (error) {
        if (error.code === UNIQUE_VIOLATION) {
            return { error: DUPLICATE_URL_MESSAGE, success: false };
        }
        return { error: "Couldn't save the application. Please try again.", success: false };
    }

    revalidatePath("/applications", "layout");
    return { error: null, success: true };
}

export async function updateApplication(
    _previousState: ApplicationFormState,
    formData: FormData
): Promise<ApplicationFormState> {
    const applicationId = applicationIdSchema.safeParse(formData.get("application_id"));
    if (!applicationId.success) {
        return { error: "Invalid application.", success: false };
    }

    const parsed = parseApplicationFormData(formData);
    if (!parsed.success) {
        return { error: parsed.error.issues[0].message, success: false };
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("applications")
        .update(parsed.data)
        .eq("application_id", applicationId.data)
        .select("application_id");

    if (error) {
        if (error.code === UNIQUE_VIOLATION) {
            return { error: DUPLICATE_URL_MESSAGE, success: false };
        }
        return { error: "Couldn't save changes. Please try again.", success: false };
    }
    if (!data || data.length === 0) {
        return { error: "Application not found. It may have been deleted.", success: false };
    }

    revalidatePath("/applications", "layout");
    return { error: null, success: true };
}

export async function updateApplicationStatus(
    applicationId: string,
    statusKey: string
): Promise<ActionResult> {
    if (!applicationIdSchema.safeParse(applicationId).success) {
        return { error: "Invalid application." };
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("applications")
        .update({ status_key: statusKey })
        .eq("application_id", applicationId)
        .select("application_id");

    if (error) return { error: "Couldn't update the status. Please try again." };
    if (!data || data.length === 0) return { error: "Application not found." };

    revalidatePath("/applications", "layout");
    return { error: null };
}

export async function deleteApplication(applicationId: string): Promise<ActionResult> {
    if (!applicationIdSchema.safeParse(applicationId).success) {
        return { error: "Invalid application." };
    }

    const supabase = await createServerSupabaseClient();
    const { data, error } = await supabase
        .from("applications")
        .delete()
        .eq("application_id", applicationId)
        .select("application_id");

    if (error) return { error: "Couldn't delete the application. Please try again." };
    if (!data || data.length === 0) return { error: "Application not found." };

    revalidatePath("/applications", "layout");
    return { error: null };
}