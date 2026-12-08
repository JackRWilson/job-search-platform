"use client";

import { Plus } from "lucide-react";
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
import type { StatusRow } from "../types";
import { ApplicationForm } from "./application-form";

export function AddApplicationDialog({ statuses }: { statuses: StatusRow[] }) {
    const [open, setOpen] = useState(false);

    return (
        <Dialog open={open} onOpenChange={setOpen}>
            <DialogTrigger asChild>
                <Button>
                    <Plus className="size-4" />
                    Add application
                </Button>
            </DialogTrigger>
            <DialogContent className="max-h-[90vh] overflow-y-auto sm:max-w-2xl">
                <DialogHeader>
                    <DialogTitle>Add application</DialogTitle>
                    <DialogDescription>Only job title and company are required.</DialogDescription>
                </DialogHeader>
                <ApplicationForm statuses={statuses} onSuccess={() => setOpen(false)} />
            </DialogContent>
        </Dialog>
    );
}