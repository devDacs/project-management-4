import { PriorityDetailsPage, TaskPriority } from "@/features/tasks";
import { notFound } from "next/navigation";

type Props = {
  params: Promise<{
    priority: string;
  }>;
};

const priorities = {
  urgent: TaskPriority.Urgent,
  high: TaskPriority.High,
  medium: TaskPriority.Medium,
  low: TaskPriority.Low,
  backlog: TaskPriority.Backlog,
};

type PrioritySlug = keyof typeof priorities;

const isPrioritySlug = (slug: string): slug is PrioritySlug => {
  return Object.prototype.hasOwnProperty.call(priorities, slug);
};

export default async function Page({ params }: Props) {
  const { priority } = await params;

  if (!isPrioritySlug(priority)) {
    notFound();
  }

  return <PriorityDetailsPage priority={priorities[priority]} />;
}
