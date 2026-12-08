import { Badge } from "@/components/ui/badge";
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

export function ApplicationsTable({
    applications,
    statuses,
}: {
    applications: ApplicationRow[];
    statuses: StatusRow[];
}) {
    const statusLabels = new Map(statuses.map((status) => [status.status_key, status.label]));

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
                    </TableRow>
                </TableHeader>
                <TableBody>
                    {applications.map((application) => (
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
                                <Badge variant="secondary">
                                    {statusLabels.get(application.status_key) ?? application.status_key}
                                </Badge>
                            </TableCell>
                        </TableRow>
                    ))}
                </TableBody>
            </Table>
        </div>
    );
}