"use client";

import { useAppSelector } from "@/store/hooks";
import { useGetTasksByProjectIdQuery } from "../services/taskApi";
import Header from "@/components/ui/Header";
import DataTable from "@/components/ui/DataTable";
import type { GridColDef } from "@mui/x-data-grid";
import Avatar from "@/components/ui/Avatar";
import { format } from "date-fns";
import { TaskStatus, TaskPriority } from "../types/task.types";
import {
  TASK_PRIORITY_COLORS,
  TASK_STATUS_COLORS,
} from "../constants/task.constants";
import Button from "@/components/ui/Button";
import { cn } from "@/lib/utils";

type Props = {
  projectId: string;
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
        className={cn(
          "inline-flex rounded-full px-2 text-xs font-semibold leading-5",
          TASK_STATUS_COLORS[value as TaskStatus],
        )}
      >
        {value}
      </span>
    ),
  },
  {
    field: "priority",
    headerName: "Priority",
    width: 130,
    renderCell: ({ value }) => (
      <span
        className={cn(
          "inline-flex rounded-full px-2 text-xs font-semibold leading-5",
          TASK_PRIORITY_COLORS[value as TaskPriority],
        )}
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
  {
    field: "author",
    headerName: "Author",
    width: 100,
    renderCell: ({ value }) => (
      <div className="flex h-full w-full items-center justify-center">
        <Avatar src={value.profilePictureUrl} alt={value.username} />
      </div>
    ),
  },
  {
    field: "assignee",
    headerName: "Assignee",
    width: 100,
    renderCell: ({ value }) =>
      !value ? (
        "Unassigned"
      ) : (
        <div className="flex h-full w-full items-center justify-center">
          <Avatar src={value.profilePictureUrl} alt={value.username} />
        </div>
      ),
  },
];

const ProjectTableView = ({ projectId, onAddNewTask }: Props) => {
  const { isDarkMode } = useAppSelector(({ global }) => global);

  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByProjectIdQuery({ projectId: Number(projectId) });

  if (isLoading) return <div>Loading tasks...</div>;

  if (isError) return <div>Failed to load tasks</div>;

  return (
    <div className="h-[540px] w-full px-4 pb-8 xl:px-6">
      <div className="pt-5">
        <Header
          name="Project Tasks Table"
          buttonComponent={
            <Button label="Add New Task" onClick={onAddNewTask} />
          }
        />
      </div>
      <DataTable
        rows={tasks}
        columns={columns}
        isDarkMode={isDarkMode}
        withToolbar
      />
    </div>
  );
};

export default ProjectTableView;
