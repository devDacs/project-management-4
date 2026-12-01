import DataTable from "@/components/ui/DataTable";
import { TaskStatus, TaskPriority } from "@/features/tasks";
import { TASK_PRIORITY_COLORS, TASK_STATUS_COLORS } from "@/features/tasks";
import { useGetTasksByUserIdQuery } from "@/features/tasks/services/taskApi";
import { cn } from "@/lib/utils";
import type { GridColDef } from "@mui/x-data-grid";
import { format } from "date-fns";

type Props = { isDarkMode?: boolean };

const taskColumns: GridColDef[] = [
  {
    field: "title",
    headerName: "Title",
    width: 100,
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

const UserTasksTable = ({ isDarkMode = false }: Props) => {
  const userId = parseInt("1");

  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByUserIdQuery({ userId: userId! }, { skip: !userId });

  if (isError) return <div>Failed to load user task table</div>;

  return (
    <DataTable
      rows={tasks}
      columns={taskColumns}
      checkboxSelection
      loading={isLoading}
      getRowClassName={() => "data-grid-row"}
      getCellClassName={() => "data-grid-cell"}
      isDarkMode={isDarkMode}
      withToolbar
    />
  );
};

export default UserTasksTable;
