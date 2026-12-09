import type { StatusHistoryRow, StatusRow } from "../types";
import { LocalDateTime } from "./local-date-time";

export function StatusHistoryTimeline({
    history,
    statuses,
}: {
    history: StatusHistoryRow[];
    statuses: StatusRow[];
}) {
    const labels = new Map(statuses.map((status) => [status.status_key, status.label]));
    const labelFor = (key: string) => labels.get(key) ?? key;

    if (history.length === 0) {
        return <p className="text-sm text-muted-foreground">No status changes recorded.</p>;
    }

    return (
        <ol className="relative space-y-4 border-l pl-6">
            {history.map((entry) => (
                <li key={entry.history_id} className="relative">
                    <span className="absolute -left-[1.9rem] top-1.5 size-2.5 rounded-full bg-primary" />
                    <p className="text-sm font-medium">
                        {entry.previous_status_key
                            ? `${labelFor(entry.previous_status_key)} → ${labelFor(entry.new_status_key)}`
                            : `Created as ${labelFor(entry.new_status_key)}`}
                    </p>
                    <p className="text-xs text-muted-foreground">
                        <LocalDateTime value={entry.changed_at} />
                    </p>
                </li>
            ))}
        </ol>
    );
}