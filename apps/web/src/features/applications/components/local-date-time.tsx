"use client";

// Timestamps are stored in UTC. Formatting in the browser shows them in the
// viewer's own time zone; the server doesn't know what that is.
export function LocalDateTime({ value }: { value: string }) {
    return (
        <time dateTime={value} suppressHydrationWarning>
            {new Date(value).toLocaleString("en-US", {
                month: "short",
                day: "numeric",
                year: "numeric",
                hour: "numeric",
                minute: "2-digit",
            })}
        </time>
    );
}