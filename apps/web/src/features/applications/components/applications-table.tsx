import {
    Table,
    TableBody,
    TableCell,
    TableHead,
    TableHeader,
    TableRow,
} from "@/components/ui/table";
import { formatDate, formatSalary } from "../format";
import type { ApplicationRow, StatusRow } from "../types";
import { DeleteApplicationButton } from "./delete-application-button";
import { EditApplicationDialog } from "./edit-application-dialog";
import { StatusSelect } from "./status-select";

export function ApplicationsTable({
    applications,
    statuses,
}: {
    applications: ApplicationRow[];
    statuses: StatusRow[];
}) {
    return (
        <div className="rounded-lg border">
            <Table>
                <TableHeader>
                    <TableRow>
                        <TableHead>Job title</TableHead>
                        <TableHead>Company</TableHead>
                        <TableHead>Location</TableHead>
                        <TableHead>Date applied</TableHead>
                        <TableHead>Salary</TableHead>
                        <TableHead>Status</TableHead>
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
                                <TableCell className="font-medium">{application.job_title}</TableCell>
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