import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="Settings" description="Profile, preferences, and notifications." />
      <EmptyState title="Not built yet" description="Settings will grow as features land." />
    </>
  );
}
