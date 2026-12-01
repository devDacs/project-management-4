"use client";

import { useAppSelector } from "@/store/hooks";
import ProjectHeader from "./ProjectHeader";
import {
  Board,
  ProjectList as List,
  ProjectTable as Table,
  Timeline,
} from "@/features/tasks";
import CreateTaskModal from "@/features/tasks/components/CreateTaskModal";
import { useState } from "react";

type Props = {
  id: string;
};

const ProjectDetailsPage = ({ id }: Props) => {
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);

  const { lastActiveProjectTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  return (
    <>
      {/* CREATE TASK MODAL */}
      <CreateTaskModal
        projectId={id}
        isOpen={isModalNewTaskOpen}
        onClose={() => {
          setIsModalNewTaskOpen(false);
        }}
      />

      <ProjectHeader activeTab={activeTab} />

      {activeTab == "Board" && <Board />}

      {activeTab == "List" && (
        <List projectId={id} onAddNewTask={() => setIsModalNewTaskOpen(true)} />
      )}

      {activeTab == "Timeline" && (
        <Timeline
          projectId={id}
          onAddNewTask={() => setIsModalNewTaskOpen(true)}
        />
      )}

      {activeTab == "Table" && (
        <Table
          projectId={id}
          onAddNewTask={() => setIsModalNewTaskOpen(true)}
        />
      )}
    </>
  );
};

export default ProjectDetailsPage;
