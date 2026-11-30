"use client";

import { useAppSelector } from "@/store/hooks";
import ProjectHeader from "./ProjectHeader";
import { Board, List, Timeline } from "@/features/tasks";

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

      {activeTab == "List" && <List />}

      {activeTab == "Timeline" && <Timeline />}
    </>
  );
};

export default ProjectDetailsPage;
