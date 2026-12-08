"use client";

import { useOptimistic, useState, useTransition } from "react";
import { NativeSelect } from "@/components/ui/native-select";
import { updateApplicationStatus } from "../actions";
import type { StatusRow } from "../types";

export function StatusSelect({
    applicationId,
    currentStatusKey,
    statuses,
    label,
}: {
    applicationId: string;
    currentStatusKey: string;
    statuses: StatusRow[];
    label: string;
}) {
    const [optimisticStatus, setOptimisticStatus] = useOptimistic(currentStatusKey);
    const [error, setError] = useState<string | null>(null);
    const [pending, startTransition] = useTransition();

    function handleChange(event: React.ChangeEvent<HTMLSelectElement>) {
        const nextStatus = event.target.value;
        setError(null);
        startTransition(async () => {
            setOptimisticStatus(nextStatus);
            const result = await updateApplicationStatus(applicationId, nextStatus);
            if (result.error) setError(result.error);
        });
    }

    return (
        <div className="space-y-1">
            <NativeSelect
                aria-label={`Status for ${label}`}
                className="w-44"
                value={optimisticStatus}
                onChange={handleChange}
                disabled={pending}
            >
                {statuses.map((status) => (
                    <option key={status.status_key} value={status.status_key}>
                        {status.label}
                    </option>
                ))}
            </NativeSelect>
            {error && (
                <p role="alert" className="text-xs text-destructive">
                    {error}
                </p>
            )}
        </div>
    );
}