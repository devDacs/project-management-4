"use client";

import { useAppSelector } from "@/store/hooks";
import ProjectHeader from "./ProjectHeader";

type Props = {
  id: string;
};

const ProjectDetailsPage = ({ id }: Props) => {
  const { lastActiveProjectTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  return <ProjectHeader activeTab={activeTab} />;
};

export default ProjectDetailsPage;
