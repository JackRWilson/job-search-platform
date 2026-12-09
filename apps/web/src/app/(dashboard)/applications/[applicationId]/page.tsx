import { ArrowLeft, ExternalLink } from "lucide-react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { connection } from "next/server";
import { Suspense } from "react";
import { z } from "zod";
import { PageHeader } from "@/components/layout/page-header";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { EditApplicationDialog } from "@/features/applications/components/edit-application-dialog";
import { StatusHistoryTimeline } from "@/features/applications/components/status-history-timeline";
import {
    EMPLOYMENT_TYPE_LABELS,
    SALARY_FREQUENCY_LABELS,
    WORK_ARRANGEMENT_LABELS,
} from "@/features/applications/constants";
import { formatDate, formatSalary } from "@/features/applications/format";
import {
    getApplication,
    listStatuses,
    listStatusHistory,
} from "@/features/applications/queries";

type Params = Promise<{ applicationId: string }>;

// Only render a link if it is really http(s). Data may come from places other than
// our own form later (job APIs), and a "javascript:" URL must never become a link.
function safeExternalUrl(value: string | null): string | null {
    if (!value) return null;
    try {
        const url = new URL(value);
        return url.protocol === "http:" || url.protocol === "https:" ? url.toString() : null;
    } catch {
        return null;
    }
}

function Detail({ label, children }: { label: string; children: React.ReactNode }) {
    return (
        <div>
            <dt className="text-xs text-muted-foreground">{label}</dt>
            <dd className="mt-0.5 text-sm">{children ?? "—"}</dd>
        </div>
    );
}

function lookup<T extends string>(labels: Record<T, string>, key: string | null): string | null {
    return key ? (labels[key as T] ?? key) : null;
}

async function ApplicationDetailContent({ params }: { params: Params }) {
    await connection();
    const { applicationId } = await params;
    if (!z.string().uuid().safeParse(applicationId).success) notFound();

    const [application, statuses, history] = await Promise.all([
        getApplication(applicationId),
        listStatuses(),
        listStatusHistory(applicationId),
    ]);
    if (!application) notFound();

    const statusLabel =
        statuses.find((status) => status.status_key === application.status_key)?.label ??
        application.status_key;
    const postingUrl = safeExternalUrl(application.job_url);

    return (
        <>
            <Button variant="ghost" size="sm" asChild className="mb-4 -ml-2">
                <Link href="/applications">
                    <ArrowLeft className="size-4" />
                    All applications
                </Link>
            </Button>

            <PageHeader
                title={application.job_title}
                description={application.company_name}
                actions={
                    <div className="flex items-center gap-2">
                        <Badge variant="secondary">{statusLabel}</Badge>
                        <EditApplicationDialog application={application} statuses={statuses} />
                    </div>
                }
            />

            <div className="grid gap-6 lg:grid-cols-3">
                <div className="space-y-6 lg:col-span-2">
                    <section className="rounded-lg border p-4">
                        <h2 className="mb-3 font-medium">Details</h2>
                        <dl className="grid gap-4 sm:grid-cols-2">
                            <Detail label="Location">{application.location}</Detail>
                            <Detail label="Employment type">
                                {lookup(EMPLOYMENT_TYPE_LABELS, application.employment_type)}
                            </Detail>
                            <Detail label="Work arrangement">
                                {lookup(WORK_ARRANGEMENT_LABELS, application.work_arrangement)}
                            </Detail>
                            <Detail label="Salary">
                                {formatSalary(
                                    application.salary_min,
                                    application.salary_max,
                                    application.salary_frequency
                                )}
                            </Detail>
                            <Detail label="Salary frequency">
                                {lookup(SALARY_FREQUENCY_LABELS, application.salary_frequency)}
                            </Detail>
                            <Detail label="Application date">{formatDate(application.application_date)}</Detail>
                            <Detail label="Job source">{application.job_source}</Detail>
                            <Detail label="Job posting">
                                {postingUrl ? (
                                    <a
                                        href={postingUrl}
                                        target="_blank"
                                        rel="noopener noreferrer"
                                        className="inline-flex items-center gap-1 text-primary underline-offset-4 hover:underline"
                                    >
                                        Open original posting
                                        <ExternalLink className="size-3.5" />
                                    </a>
                                ) : null}
                            </Detail>
                        </dl>
                    </section>

                    <section className="rounded-lg border p-4">
                        <h2 className="mb-3 font-medium">Contact and follow-up</h2>
                        <dl className="grid gap-4 sm:grid-cols-2">
                            <Detail label="Recruiter / contact">{application.contact_name}</Detail>
                            <Detail label="Contact email">
                                {application.contact_email ? (
                                    <a
                                        href={`mailto:${encodeURIComponent(application.contact_email)}`}
                                        className="text-primary underline-offset-4 hover:underline"
                                    >
                                        {application.contact_email}
                                    </a>
                                ) : null}
                            </Detail>
                            <Detail label="Last contact">{formatDate(application.last_contact_date)}</Detail>
                            <Detail label="Next follow-up">{formatDate(application.next_follow_up_date)}</Detail>
                        </dl>
                    </section>

                    <section className="rounded-lg border p-4">
                        <h2 className="mb-3 font-medium">Notes</h2>
                        {application.notes ? (
                            <p className="whitespace-pre-wrap text-sm">{application.notes}</p>
                        ) : (
                            <p className="text-sm text-muted-foreground">No notes yet.</p>
                        )}
                    </section>

                    <section className="rounded-lg border p-4">
                        <h2 className="mb-3 font-medium">Job description</h2>
                        {application.job_description ? (
                            <p className="whitespace-pre-wrap text-sm">{application.job_description}</p>
                        ) : (
                            <p className="text-sm text-muted-foreground">No job description saved.</p>
                        )}
                    </section>
                </div>

                <aside>
                    <section className="rounded-lg border p-4">
                        <h2 className="mb-4 font-medium">Status history</h2>
                        <StatusHistoryTimeline history={history} statuses={statuses} />
                    </section>
                </aside>
            </div>
        </>
    );
}

export default function ApplicationDetailPage({ params }: { params: Params }) {
    return (
        <Suspense fallback={<p className="text-sm text-muted-foreground">Loading application...</p>}>
            <ApplicationDetailContent params={params} />
        </Suspense>
    );
}