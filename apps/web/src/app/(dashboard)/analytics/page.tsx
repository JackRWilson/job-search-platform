import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="Analytics" description="Measure how your search is performing." />
      <EmptyState title="Not built yet" description="Analytics arrive in Milestone 8." />
    </>
  );
}
