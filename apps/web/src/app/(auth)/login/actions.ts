"use server";

import { redirect } from "next/navigation";
import { z } from "zod";
import { createServerSupabaseClient } from "@/lib/supabase/server-client";

const credentialsSchema = z.object({
    email: z.string().email("Enter a valid email address."),
    password: z.string().min(8, "Password must be at least 8 characters."),
});

export type AuthFormState = { error: string | null };

export async function authenticate(
    _previousState: AuthFormState,
    formData: FormData
): Promise<AuthFormState> {
    const parsed = credentialsSchema.safeParse({
        email: formData.get("email"),
        password: formData.get("password"),
    });

    if (!parsed.success) {
        return { error: parsed.error.issues[0].message };
    }

    const supabase = await createServerSupabaseClient();
    const intent = formData.get("intent");

    if (intent === "signup") {
        const { data, error } = await supabase.auth.signUp(parsed.data);
        if (error) return { error: error.message };
        if (!data.session) {
            return { error: "Check your email to confirm your account, then log in." };
        }
    } else {
        const { error } = await supabase.auth.signInWithPassword(parsed.data);
        if (error) return { error: error.message };
    }

    redirect("/overview");
}