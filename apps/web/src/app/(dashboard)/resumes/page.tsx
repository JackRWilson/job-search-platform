import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="Resume Manager" description="Upload and manage your resume versions." />
      <EmptyState title="Not built yet" description="Resume uploads arrive in Milestone 5." />
    </>
  );
}
