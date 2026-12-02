"use client";

import { useAppSelector } from "@/store/hooks";
import ProjectHeader from "./ProjectHeader";
import {
  Board,
  ProjectList as List,
  ProjectTable as Table,
  TaskStatus,
  Timeline,
} from "@/features/tasks";
import CreateTaskModal from "@/features/tasks/components/CreateTaskModal";
import { useState } from "react";

type Props = {
  id: string;
};

const ProjectDetailsPage = ({ id }: Props) => {
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);
  const [toStatus, setToStatus] = useState<TaskStatus | null>(null);

  const { lastActiveProjectTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  return (
    <>
      {/* CREATE TASK MODAL */}
      <CreateTaskModal
        projectId={id}
        isOpen={isModalNewTaskOpen}
        toStatus={toStatus}
        onClose={() => {
          setIsModalNewTaskOpen(false);
          setToStatus(null);
        }}
      />

      <ProjectHeader activeTab={activeTab} />

      {activeTab == "Board" && (
        <Board
          projectId={id}
          onAddNewTaskByStatus={(status) => {
            setToStatus(status);
            setIsModalNewTaskOpen(true);
          }}
        />
      )}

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
