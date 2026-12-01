"use client";

import Header from "@/components/ui/Header";
import { useGetTasksByProjectIdQuery } from "../services/taskApi";
import type { ProjectTask } from "../types/task.types";
import TaskCard from "./TaskCard";

type Props = {
  projectId: string;
};

const ListView = ({ projectId }: Props) => {
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByProjectIdQuery({ projectId: Number(projectId) });

  if (isLoading) return <div>Loading tasks...</div>;

  if (isError) return <div>Failed to load tasks</div>;

  return (
    <div className="px-4 pb-8 xl:px-6">
      <div className="pt-5">
        <Header name="Project Tasks List" />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {tasks.map((task: ProjectTask) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default ListView;
