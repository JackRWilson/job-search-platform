import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import type { ApplicationFilters } from "../filters";
import { formatDate, formatSalary } from "../format";
import type { ApplicationRow, StatusRow } from "../types";
import { DeleteApplicationButton } from "./delete-application-button";
import { EditApplicationDialog } from "./edit-application-dialog";
import { SortableHead } from "./sortable-head";
import { StatusSelect } from "./status-select";
import Link from "next/link";

export function ApplicationsTable({
    applications,
    statuses,
    filters,
}: {
    applications: ApplicationRow[];
    statuses: StatusRow[];
    filters: ApplicationFilters;
}) {
    return (
        <div className="rounded-lg border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Job title</TableHead>
                        <SortableHead field="company_name" label="Company" filters={filters} />
                        <TableHead>Location</TableHead>
                        <SortableHead field="application_date" label="Date applied" filters={filters} />
                        <SortableHead field="salary" label="Salary" filters={filters} />
                        <SortableHead field="status" label="Status" filters={filters} />
                        <TableHead className="w-24">
                            <span className="sr-only">Actions</span>
                        </TableHead>
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {applications.map((application) => {
                        const label = `${application.job_title} at ${application.company_name}`;
                        return (
                            <TableRow key={application.application_id}>
                                <TableCell className="font-medium">
                                    <Link
                                        href={`/applications/${application.application_id}`}
                                        className="underline-offset-4 hover:underline"
                                    >
                                        {application.job_title}
                                    </Link>
                                </TableCell>
                                <TableCell>{application.company_name}</TableCell>
                                <TableCell>{application.location ?? "—"}</TableCell>
                                <TableCell>{formatDate(application.application_date)}</TableCell>
                                <TableCell>
                                    {formatSalary(
                                        application.salary_min,
                                        application.salary_max,
                                        application.salary_frequency
                                    )}
                                </TableCell>
                                <TableCell>
                                    <StatusSelect
                                        applicationId={application.application_id}
                                        currentStatusKey={application.status_key}
                                        statuses={statuses}
                                        label={label}
                                    />
                                </TableCell>
                                <TableCell>
                                    <div className="flex justify-end gap-1">
                                        <EditApplicationDialog application={application} statuses={statuses} />
                                        <DeleteApplicationButton
                                            applicationId={application.application_id}
                                            jobTitle={application.job_title}
                                            companyName={application.company_name}
                                        />
                                    </div>
                                </TableCell>
                            </TableRow>
                        );
                    })}
                </TableBody>
            </Table>
        </div>
    );
}