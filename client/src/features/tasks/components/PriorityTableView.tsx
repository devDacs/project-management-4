"use client";

import { useAppSelector } from "@/store/hooks";
import { useGetTasksByUserIdQuery } from "../services/taskApi";
import Header from "@/components/ui/Header";
import DataTable from "@/components/ui/DataTable";
import type { GridColDef } from "@mui/x-data-grid";
import { format } from "date-fns";
import type { UserTask } from "../types/task.types";
import { TaskPriority, TaskStatus } from "../types/task.types";
import { TASK_STATUS_COLORS } from "../constants/task.constants";
import Button from "@/components/ui/Button";

type Props = {
  userId: string;
  priority: string;
  onAddNewTask: () => void;
};

const columns: GridColDef[] = [
  {
    field: "title",
    headerName: "Title",
    width: 100,
  },
  {
    field: "description",
    headerName: "Description",
    width: 200,
  },
  {
    field: "status",
    headerName: "Status",
    width: 130,
    renderCell: ({ value }) => (
      <span
        className={`inline-flex rounded-full px-2 text-xs font-semibold leading-5 ${TASK_STATUS_COLORS[value as TaskStatus]}`}
      >
        {value}
      </span>
    ),
  },
  {
    field: "tags",
    headerName: "Tags",
    width: 130,
  },
  {
    field: "startDate",
    headerName: "Start Date",
    width: 130,
    renderCell: ({ value }) =>
      value ? format(new Date(value), "P") : "Not Set",
  },
  {
    field: "dueDate",
    headerName: "Due Date",
    width: 130,
    renderCell: ({ value }) =>
      value ? format(new Date(value), "P") : "Not Set",
  },
];

const getPriority = (priority: TaskPriority) => {
  if (priority === TaskPriority.High) {
    return "High-priority";
  }
  if (priority === TaskPriority.Low) {
    return "Low-priority";
  }
  return priority;
};

const PriorityTableView = ({ userId, priority, onAddNewTask }: Props) => {
  const { isDarkMode } = useAppSelector(({ global }) => global);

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
    <div className="h-[540px] w-full px-4 pb-8 xl:px-6">
      <div className="pt-5">
        <Header
          name={`Project Tasks Table (${getPriority(priority as TaskPriority)})`}
          buttonComponent={
            <Button
              label={`Add New ${getPriority(priority as TaskPriority)} Task`}
              onClick={onAddNewTask}
            />
          }
        />
      </div>
      <DataTable
        rows={filteredTasks}
        columns={columns}
        isDarkMode={isDarkMode}
        withToolbar
      />
    </div>
  );
};

export default PriorityTableView;
