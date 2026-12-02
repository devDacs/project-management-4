"use client";

import { DndProvider } from "react-dnd";
import {
  useGetTasksByProjectIdQuery,
  useUpdateTaskStatusByIdMutation,
} from "../services/taskApi";
import { TaskStatus } from "../types/task.types";
import { HTML5Backend } from "react-dnd-html5-backend";
import TaskColumn from "./TaskColumn";

type Props = {
  projectId: string;
  onAddNewTaskByStatus: (status: TaskStatus) => void;
};

const BoardView = ({ projectId, onAddNewTaskByStatus }: Props) => {
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByProjectIdQuery({ projectId: Number(projectId) });
  const [updateTaskStatus] = useUpdateTaskStatusByIdMutation();

  const moveTask = (id: number, toStatus: string) => {
    updateTaskStatus({ id, status: toStatus });
  };

  if (isLoading) return <div>Loading tasks...</div>;

  if (isError) return <div>Failed to load tasks</div>;

  return (
    <DndProvider backend={HTML5Backend}>
      <div className="grid grid-cols-1 gap-4 p-4 md:grid-cols-2 xl:grid-cols-4">
        {Object.values(TaskStatus).map((status) => (
          <TaskColumn
            key={status}
            status={status}
            tasks={tasks}
            moveTask={moveTask}
            onAddNewTask={() => onAddNewTaskByStatus(status)}
          />
        ))}
      </div>
    </DndProvider>
  );
};

export default BoardView;
