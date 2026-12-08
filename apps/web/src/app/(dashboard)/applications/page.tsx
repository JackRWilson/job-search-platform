import { EmptyState } from "@/components/layout/empty-state";
import { PageHeader } from "@/components/layout/page-header";

export default function Page() {
  return (
    <>
      <PageHeader title="Applications" description="Track every application from interested to offer." />
      <EmptyState title="Not built yet" description="The tracker arrives in Milestone 2." />
    </>
  );
}
