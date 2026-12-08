"use client";

import { useActionState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { NativeSelect } from "@/components/ui/native-select";
import { Textarea } from "@/components/ui/textarea";
import { createApplication, updateApplication, type ApplicationFormState } from "../actions";
import {
    EMPLOYMENT_TYPE_LABELS,
    EMPLOYMENT_TYPE_VALUES,
    SALARY_FREQUENCY_LABELS,
    SALARY_FREQUENCY_VALUES,
    WORK_ARRANGEMENT_LABELS,
    WORK_ARRANGEMENT_VALUES,
} from "../constants";
import type { ApplicationRow, StatusRow } from "../types";

const initialState: ApplicationFormState = { error: null, success: false };

function Field({
    label,
    htmlFor,
    children,
}: {
    label: string;
    htmlFor: string;
    children: React.ReactNode;
}) {
    return (
        <div className="space-y-2">
            <Label htmlFor={htmlFor}>{label}</Label>
            {children}
        </div>
    );
}

// Form inputs always want strings; database columns may be null or numbers.
function text(value: string | number | null | undefined): string {
    return value === null || value === undefined ? "" : String(value);
}

export function ApplicationForm({
    statuses,
    application,
    onSuccess,
}: {
    statuses: StatusRow[];
    application?: ApplicationRow;
    onSuccess: () => void;
}) {
    const isEditing = application !== undefined;
    const [state, formAction, pending] = useActionState(
        isEditing ? updateApplication : createApplication,
        initialState
    );

    useEffect(() => {
        if (state.success) onSuccess();
    }, [state, onSuccess]);

    return (
        <form action={formAction} className="space-y-4">
            {application && (
                <input type="hidden" name="application_id" value={application.application_id} />
            )}

            <div className="grid gap-4 sm:grid-cols-2">
                <Field label="Job title *" htmlFor="job_title">
                    <Input id="job_title" name="job_title" required defaultValue={text(application?.job_title)} />
                </Field>
                <Field label="Company *" htmlFor="company_name">
                    <Input
                        id="company_name"
                        name="company_name"
                        required
                        defaultValue={text(application?.company_name)}
                    />
                </Field>
                <Field label="Location" htmlFor="location">
                    <Input
                        id="location"
                        name="location"
                        placeholder="Minneapolis, MN"
                        defaultValue={text(application?.location)}
                    />
                </Field>
                <Field label="Status" htmlFor="status_key">
                    <NativeSelect
                        id="status_key"
                        name="status_key"
                        defaultValue={application?.status_key ?? "interested"}
                    >
                        {statuses.map((status) => (
                            <option key={status.status_key} value={status.status_key}>
                                {status.label}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>
                <Field label="Employment type" htmlFor="employment_type">
                    <NativeSelect
                        id="employment_type"
                        name="employment_type"
                        defaultValue={text(application?.employment_type)}
                    >
                        <option value="">Not specified</option>
                        {EMPLOYMENT_TYPE_VALUES.map((value) => (
                            <option key={value} value={value}>
                                {EMPLOYMENT_TYPE_LABELS[value]}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>
                <Field label="Work arrangement" htmlFor="work_arrangement">
                    <NativeSelect
                        id="work_arrangement"
                        name="work_arrangement"
                        defaultValue={text(application?.work_arrangement)}
                    >
                        <option value="">Not specified</option>
                        {WORK_ARRANGEMENT_VALUES.map((value) => (
                            <option key={value} value={value}>
                                {WORK_ARRANGEMENT_LABELS[value]}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>
                <Field label="Salary min" htmlFor="salary_min">
                    <Input
                        id="salary_min"
                        name="salary_min"
                        type="number"
                        min="0"
                        step="any"
                        defaultValue={text(application?.salary_min)}
                    />
                </Field>
                <Field label="Salary max" htmlFor="salary_max">
                    <Input
                        id="salary_max"
                        name="salary_max"
                        type="number"
                        min="0"
                        step="any"
                        defaultValue={text(application?.salary_max)}
                    />
                </Field>
                <Field label="Salary frequency" htmlFor="salary_frequency">
                    <NativeSelect
                        id="salary_frequency"
                        name="salary_frequency"
                        defaultValue={text(application?.salary_frequency)}
                    >
                        <option value="">Not specified</option>
                        {SALARY_FREQUENCY_VALUES.map((value) => (
                            <option key={value} value={value}>
                                {SALARY_FREQUENCY_LABELS[value]}
                            </option>
                        ))}
                    </NativeSelect>
                </Field>
                <Field label="Application date" htmlFor="application_date">
                    <Input
                        id="application_date"
                        name="application_date"
                        type="date"
                        defaultValue={text(application?.application_date)}
                    />
                </Field>
                <Field label="Job posting URL" htmlFor="job_url">
                    <Input
                        id="job_url"
                        name="job_url"
                        type="url"
                        placeholder="https://..."
                        defaultValue={text(application?.job_url)}
                    />
                </Field>
                <Field label="Job source" htmlFor="job_source">
                    <Input
                        id="job_source"
                        name="job_source"
                        placeholder="LinkedIn, referral, ..."
                        defaultValue={text(application?.job_source)}
                    />
                </Field>
                <Field label="Recruiter / contact name" htmlFor="contact_name">
                    <Input id="contact_name" name="contact_name" defaultValue={text(application?.contact_name)} />
                </Field>
                <Field label="Contact email" htmlFor="contact_email">
                    <Input
                        id="contact_email"
                        name="contact_email"
                        type="email"
                        defaultValue={text(application?.contact_email)}
                    />
                </Field>
                <Field label="Last contact date" htmlFor="last_contact_date">
                    <Input
                        id="last_contact_date"
                        name="last_contact_date"
                        type="date"
                        defaultValue={text(application?.last_contact_date)}
                    />
                </Field>
                <Field label="Next follow-up date" htmlFor="next_follow_up_date">
                    <Input
                        id="next_follow_up_date"
                        name="next_follow_up_date"
                        type="date"
                        defaultValue={text(application?.next_follow_up_date)}
                    />
                </Field>
            </div>

            <Field label="Job description" htmlFor="job_description">
                <Textarea
                    id="job_description"
                    name="job_description"
                    rows={5}
                    defaultValue={text(application?.job_description)}
                />
            </Field>
            <Field label="Notes" htmlFor="notes">
                <Textarea id="notes" name="notes" rows={3} defaultValue={text(application?.notes)} />
            </Field>

            {state.error && (
                <p role="alert" className="text-sm text-destructive">
                    {state.error}
                </p>
            )}

            <Button type="submit" disabled={pending} className="w-full sm:w-auto">
                {pending ? "Saving..." : isEditing ? "Save changes" : "Save application"}
            </Button>
        </form>
    );
}