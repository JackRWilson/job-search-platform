import { NextResponse } from "next/server";
import { supabaseAnonKey, supabaseUrl } from "@/lib/env";

export async function GET() {
    try {
        const response = await fetch(`${supabaseUrl}/auth/v1/health`, {
            headers: { apikey: supabaseAnonKey },
            cache: "no-store",
        });
        return NextResponse.json({
            supabase_reachable: response.ok,
            status: response.status,
        });
    } catch (error) {
        return NextResponse.json(
            { supabase_reachable: false, error: String(error) },
            { status: 503 }
        );
    }
}