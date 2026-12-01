"use client";

import { useAppSelector } from "@/store/hooks";
import ProjectHeader from "./ProjectHeader";
import { Board, List, Table, Timeline } from "@/features/tasks";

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

      {activeTab == "List" && <List projectId={id} />}

      {activeTab == "Timeline" && <Timeline projectId={id} />}

      {activeTab == "Table" && <Table projectId={id} />}
    </>
  );
};

export default ProjectDetailsPage;
