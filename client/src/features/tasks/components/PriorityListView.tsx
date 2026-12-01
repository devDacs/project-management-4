"use client";

import Header from "@/components/ui/Header";
import { useGetTasksByUserIdQuery } from "../services/taskApi";
import type { UserTask } from "../types/task.types";
import { TaskPriority } from "../types/task.types";
import TaskCard from "./TaskCard";
import Button from "@/components/ui/Button";

type Props = {
  userId: string;
  priority: string;
  onAddNewTask: () => void;
};

const getPriority = (priority: TaskPriority) => {
  if (priority === TaskPriority.High) {
    return "High-priority";
  }
  if (priority === TaskPriority.Low) {
    return "Low-priority";
  }
  return priority;
};

const PriorityListView = ({ userId, priority, onAddNewTask }: Props) => {
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByUserIdQuery({ userId: Number(userId) }, { skip: !userId });

  if (isLoading) return <div>Loading tasks...</div>;

  if (isError) return <div>Failed to load tasks</div>;

  const filteredTasks = tasks?.filter(
    ({ priority: taskPriority }: UserTask) => taskPriority === priority,
  );

  return (
    <div className="px-4 pb-8 xl:px-6">
      <div className="pt-5">
        <Header
          name={`Project Tasks List (${getPriority(priority as TaskPriority)})`}
          buttonComponent={
            <Button
              label={`Add New ${getPriority(priority as TaskPriority)} Task`}
              onClick={onAddNewTask}
            />
          }
        />
      </div>

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3 lg:gap-6">
        {filteredTasks.map((task: UserTask) => (
          <TaskCard key={task.id} task={task} />
        ))}
      </div>
    </div>
  );
};

export default PriorityListView;
