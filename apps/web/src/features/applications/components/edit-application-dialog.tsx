"use client";

import { Pencil } from "lucide-react";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog";
import type { ApplicationRow, StatusRow } from "../types";
import { ApplicationForm } from "./application-form";

export function EditApplicationDialog({
    application,
    statuses,
}: {
    application: ApplicationRow;
    statuses: StatusRow[];
}) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button
                    variant="ghost"
                    size="icon"
                    aria-label={`Edit ${application.job_title} at ${application.company_name}`}
                >
                    <Pencil className="size-4" />
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Edit application</DialogTitle>
                    <DialogDescription>
                        {application.job_title} at {application.company_name}
                    </DialogDescription>
                </DialogHeader>
                <ApplicationForm
                    statuses={statuses}
                    application={application}
                    onSuccess={() => setOpen(false)}
                />
            </DialogContent>
        </Dialog>
    );
}