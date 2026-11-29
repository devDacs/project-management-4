import { ProjectDetailsPage } from "@/features/projects";

type Props = {
  params: Promise<{
    id: string;
  }>;
};

export default async function Page({ params }: Props) {
  const { id } = await params;

  return <ProjectDetailsPage id={id} />;
}
