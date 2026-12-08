import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="Overview" description="Your job search at a glance." />
      <EmptyState title="Not built yet" description="Summary cards and recent activity will appear here." />
    </>
  );
}
