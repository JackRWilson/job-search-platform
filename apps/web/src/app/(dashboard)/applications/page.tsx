import Link from "next/link";
import { connection } from "next/server";
import { Suspense } from "react";
import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";
import { Button } from "@/components/ui/button";
import { AddApplicationDialog } from "@/features/applications/components/add-application-dialog";
import { ApplicationsTable } from "@/features/applications/components/applications-table";
import { FilterBar } from "@/features/applications/components/filter-bar";
import { KanbanBoard } from "@/features/applications/components/kanban-board";
import { ViewToggle } from "@/features/applications/components/view-toggle";
import { clearFiltersHref, parseFilters } from "@/features/applications/filters";
import {
  countApplications,
  listApplications,
  listStatuses,
} from "@/features/applications/queries";

type SearchParams = Promise<Record<string, string | string[] | undefined>>;

async function ApplicationsContent({ searchParams }: { searchParams: SearchParams }) {
  await connection();
  const filters = parseFilters(await searchParams);

  const [statuses, total] = await Promise.all([listStatuses(), countApplications()]);
  const applications = await listApplications(filters, statuses);

  return (
    <>
      <PageHeader
        title="Applications"
        description="Track every application from interested to offer."
        actions={
          <div className="flex items-center gap-2">
            <ViewToggle filters={filters} />
            <AddApplicationDialog statuses={statuses} />
          </div>
        }
      />

      {total === 0 ? (
        <EmptyState
          title="No applications yet"
          description="Add your first application to start tracking your search."
        />
      ) : (
        <>
          <FilterBar filters={filters} statuses={statuses} />
          <p className="mb-2 text-sm text-muted-foreground">
            Showing {applications.length} of {total}
          </p>
          {applications.length === 0 ? (
            <div className="flex min-h-[200px] flex-col items-center justify-center gap-3 rounded-lg border border-dashed p-8 text-center">
              <p className="text-sm text-muted-foreground">
                No applications match these filters.
              </p>
              <Button variant="outline" asChild>
                <Link href={clearFiltersHref(filters)}>Clear filters</Link>
              </Button>
            </div>
          ) : filters.view === "board" ? (
            <KanbanBoard applications={applications} statuses={statuses} />
          ) : (
            <ApplicationsTable
              applications={applications}
              statuses={statuses}
              filters={filters}
            />
          )}
        </>
      )}
    </>
  );
}

export default function ApplicationsPage({ searchParams }: { searchParams: SearchParams }) {
  return (
    <Suspense fallback={<p className="text-sm text-muted-foreground">Loading applications...</p>}>
      <ApplicationsContent searchParams={searchParams} />
    </Suspense>
  );
}