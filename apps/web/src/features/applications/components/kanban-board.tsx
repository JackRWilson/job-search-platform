"use client";

import {
    DndContext,
    DragOverlay,
    KeyboardSensor,
    PointerSensor,
    useDraggable,
    useDroppable,
    useSensor,
    useSensors,
    type DragEndEvent,
    type DragStartEvent,
} from "@dnd-kit/core";
import { GripVertical } from "lucide-react";
import Link from "next/link";
import { useOptimistic, useState, useTransition } from "react";
import { cn } from "@/lib/utils";
import { updateApplicationStatus } from "../actions";
import { formatDate, formatSalary } from "../format";
import type { ApplicationRow, StatusRow } from "../types";

type Move = { applicationId: string; statusKey: string };

function CardContent({
    application,
    handle,
}: {
    application: ApplicationRow;
    handle: React.ReactNode;
}) {
    const salary = formatSalary(
        application.salary_min,
        application.salary_max,
        application.salary_frequency
    );

    return (
        <div className="flex gap-1 rounded-md border bg-card p-2 shadow-xs">
            {handle}
            <div className="min-w-0 flex-1 space-y-0.5">
                <Link
                    href={`/applications/${application.application_id}`}
                    className="block truncate text-sm font-medium underline-offset-4 hover:underline"
                >
                    {application.job_title}
                </Link>
                <p className="truncate text-xs text-muted-foreground">{application.company_name}</p>
                {application.location && (
                    <p className="truncate text-xs text-muted-foreground">{application.location}</p>
                )}
                <p className="text-xs text-muted-foreground">
                    {[salary !== "—" ? salary : null, application.application_date ? formatDate(application.application_date) : null]
                        .filter(Boolean)
                        .join(" · ")}
                </p>
            </div>
        </div>
    );
}

function DraggableCard({ application }: { application: ApplicationRow }) {
    const { attributes, listeners, setNodeRef, isDragging } = useDraggable({
        id: application.application_id,
    });

    return (
        <div ref={setNodeRef} className={cn(isDragging && "opacity-40")}>
            <CardContent
                application={application}
                handle={
                    // Only the grip starts a drag, so the title link and page scrolling still
                    // work normally, including on touch screens.
                    <button
                        type="button"
                        className="-ml-0.5 h-fit cursor-grab touch-none rounded p-1 text-muted-foreground hover:bg-accent active:cursor-grabbing"
                        aria-label={`Drag ${application.job_title} at ${application.company_name}`}
                        {...listeners}
                        {...attributes}
                    >
                        <GripVertical className="size-4" />
                    </button>
                }
            />
        </div>
    );
}

function Column({
    status,
    applications,
}: {
    status: StatusRow;
    applications: ApplicationRow[];
}) {
    const { setNodeRef, isOver } = useDroppable({ id: status.status_key });

    return (
        <section
            ref={setNodeRef}
            aria-label={`${status.label} column`}
            className={cn(
                "flex w-72 shrink-0 flex-col rounded-lg border bg-muted/40 transition-shadow",
                isOver && "ring-2 ring-primary"
            )}
        >
            <header className="flex items-center justify-between px-3 py-2">
                <h2 className="text-sm font-medium">{status.label}</h2>
                <span className="text-xs text-muted-foreground">{applications.length}</span>
            </header>
            <div className="flex min-h-24 flex-col gap-2 p-2 pt-0">
                {applications.map((application) => (
                    <DraggableCard key={application.application_id} application={application} />
                ))}
            </div>
        </section>
    );
}

export function KanbanBoard({
    applications,
    statuses,
}: {
    applications: ApplicationRow[];
    statuses: StatusRow[];
}) {
    // Shows a card in its new column instantly; if the server call fails, React
    // snaps it back to where the real data says it belongs.
    const [items, applyMove] = useOptimistic(applications, (current, move: Move) =>
        current.map((application) =>
            application.application_id === move.applicationId
                ? { ...application, status_key: move.statusKey }
                : application
        )
    );
    const [activeId, setActiveId] = useState<string | null>(null);
    const [error, setError] = useState<string | null>(null);
    const [, startTransition] = useTransition();

    const sensors = useSensors(
        // A small distance threshold keeps a plain click from being treated as a drag.
        useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
        useSensor(KeyboardSensor)
    );

    const activeApplication = items.find((a) => a.application_id === activeId) ?? null;

    function handleDragStart(event: DragStartEvent) {
        setError(null);
        setActiveId(String(event.active.id));
    }

    function handleDragEnd(event: DragEndEvent) {
        setActiveId(null);
        if (!event.over) return;

        const applicationId = String(event.active.id);
        const statusKey = String(event.over.id);
        const current = items.find((a) => a.application_id === applicationId);
        if (!current || current.status_key === statusKey) return;

        startTransition(async () => {
            applyMove({ applicationId, statusKey });
            const result = await updateApplicationStatus(applicationId, statusKey);
            if (result.error) setError(result.error);
        });
    }

    return (
        <div>
            {error && (
                <p role="alert" className="mb-3 text-sm text-destructive">
                    {error}
                </p>
            )}
            {/* An explicit id keeps dnd-kit's generated aria ids identical on server and
          browser, which avoids a hydration mismatch warning. */}
            <DndContext
                id="applications-board"
                sensors={sensors}
                onDragStart={handleDragStart}
                onDragEnd={handleDragEnd}
                onDragCancel={() => setActiveId(null)}
            >
                <div className="flex items-start gap-3 overflow-x-auto pb-4">
                    {statuses.map((status) => (
                        <Column
                            key={status.status_key}
                            status={status}
                            applications={items.filter((a) => a.status_key === status.status_key)}
                        />
                    ))}
                </div>
                <DragOverlay>
                    {activeApplication ? (
                        <CardContent
                            application={activeApplication}
                            handle={<GripVertical className="m-1 size-4 text-muted-foreground" />}
                        />
                    ) : null}
                </DragOverlay>
            </DndContext>
        </div>
    );
}