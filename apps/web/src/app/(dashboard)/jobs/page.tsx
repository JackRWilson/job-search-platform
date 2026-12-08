import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="Job Search" description="Discover and filter job postings from multiple sources." />
      <EmptyState title="Not built yet" description="Job discovery arrives in Milestone 4." />
    </>
  );
}
