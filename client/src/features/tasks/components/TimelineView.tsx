"use client";

import { useAppSelector } from "@/store/hooks";
import type { DisplayOption } from "gantt-task-react";
import { ViewMode } from "gantt-task-react";
import { useMemo, useState } from "react";
import { useGetTasksByProjectIdQuery } from "../services/taskApi";
import type { TaskType } from "gantt-task-react/dist/types/public-types";
import Header from "@/components/ui/Header";
import GanttChart, { GanttChartDropdown } from "@/components/ui/GanttChart";
import Button from "@/components/ui/Button";

type Props = {
  projectId: string;
  onAddNewTask: () => void;
};

const TimelineView = ({ projectId, onAddNewTask }: Props) => {
  const [displayOptions, setDisplayOptions] = useState<DisplayOption>({
    viewMode: ViewMode.Month,
    locale: "en-US",
  });

  const { isDarkMode } = useAppSelector(({ global }) => global);

  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByProjectIdQuery({ projectId: Number(projectId) });

  const ganttTasks = useMemo(() => {
    return tasks.map(({ startDate, dueDate, title: name, id, points }) => ({
      start: new Date(startDate as string),
      end: new Date(dueDate as string),
      name,
      id: `Task-${id}`,
      type: "task" as TaskType,
      progress: points ? (points / 10) * 100 : 0,
      isDisabled: false,
    }));
  }, [tasks]);

  const handleViewModeChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setDisplayOptions((prev) => ({
      ...prev,
      viewMode: event.target.value as ViewMode,
    }));
  };

  if (isLoading) return <div>Loading tasks...</div>;

  if (isError) return <div>Failed to load tasks</div>;

  return (
    <div className="px-4 xl:px-6">
      {/* HEADER */}
      <div className="flex flex-wrap items-center justify-between gap-2 py-5">
        <Header
          name="Project Tasks Timeline"
          buttonComponent={
            <div className="relative inline-block w-64">
              <GanttChartDropdown
                viewMode={displayOptions.viewMode}
                setDisplayOptions={handleViewModeChange}
              />
            </div>
          }
        />
      </div>

      {/* GANTTCHART */}
      <div className="overflow-hidden rounded-md bg-white shadow dark:bg-dark-secondary dark:text-white">
        <GanttChart
          tasks={ganttTasks}
          displayOptions={displayOptions}
          barBackgroundColor={isDarkMode ? "#101214" : "#AEB8C2"}
          barBackgroundSelectedColor={isDarkMode ? "#000" : "#9BA1E6"}
        />

        <div className="px-4 pb-5 pt-1">
          <Button label="Add New Task" onClick={onAddNewTask} />
        </div>
      </div>
    </div>
  );
};

export default TimelineView;
