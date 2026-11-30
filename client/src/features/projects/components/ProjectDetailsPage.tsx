"use client";

import { useAppSelector } from "@/store/hooks";
import ProjectHeader from "./ProjectHeader";
import { Board } from "@/features/tasks";

type Props = {
  id: string;
};

const ProjectDetailsPage = ({ id }: Props) => {
  const { lastActiveProjectTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  return (
    <>
      <ProjectHeader activeTab={activeTab} />

      {activeTab == "Board" && <Board />}
    </>
  );
};

export default ProjectDetailsPage;
