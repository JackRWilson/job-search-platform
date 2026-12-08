import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="AI Job Matching" description="See how well each job fits your profile." />
      <EmptyState title="Not built yet" description="Matching arrives in Milestone 6." />
    </>
  );
}
