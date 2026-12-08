"use server";

import { revalidatePath } from "next/cache";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";
import { parseApplicationFormData } from "./schema";

export type ApplicationFormState = { error: string | null; success: boolean };

const UNIQUE_VIOLATION = "23505";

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
      return {
        error: "You've already saved an application with this job URL.",
        success: false,
      };
    }
    return { error: "Couldn't save the application. Please try again.", success: false };
  }

  revalidatePath("/applications");
  return { error: null, success: true };
}