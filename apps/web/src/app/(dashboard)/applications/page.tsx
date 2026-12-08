import { Suspense } from "react";
import { connection } from "next/server";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { AddApplicationDialog } from "@/features/applications/components/add-application-dialog";
import { ApplicationsTable } from "@/features/applications/components/applications-table";
import { listApplications, listStatuses } from "@/features/applications/queries";

async function ApplicationsContent() {
  await connection();
  const [applications, statuses] = await Promise.all([listApplications(), listStatuses()]);

  return (
    <>
      <PageHeader
        title="Applications"
        description="Track every application from interested to offer."
        actions={<AddApplicationDialog statuses={statuses} />}
      />
      {applications.length === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Add your first application to start tracking your search."
        />
      ) : (
        <ApplicationsTable applications={applications} statuses={statuses} />
      )}
    </>
  );
}

export default function ApplicationsPage() {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading applications...</p>}>
      <ApplicationsContent />
    </Suspense>
  );
}