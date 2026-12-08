function requireEnvironmentVariable(name: string, value: string | undefined): string {
    if (!value) {
        throw new Error(
            `Missing environment variable: ${name}. Copy .env.example to .env.local and fill it in.`
        );
    }
    return value;
}

// NEXT_PUBLIC_ variables must be referenced literally (not via process.env[name])
// so Next.js can inline them into browser code at build time.
export const supabaseUrl = requireEnvironmentVariable(
    "NEXT_PUBLIC_SUPABASE_URL",
    process.env.NEXT_PUBLIC_SUPABASE_URL
);

export const supabaseAnonKey = requireEnvironmentVariable(
    "NEXT_PUBLIC_SUPABASE_ANON_KEY",
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY
);