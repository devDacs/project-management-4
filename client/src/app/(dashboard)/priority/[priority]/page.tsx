import { PriorityDetailsPage } from "@/features/tasks";

type Props = {
  params: Promise<{
    priority: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { priority } = await params;

  return <PriorityDetailsPage priority={priority} />;
}
