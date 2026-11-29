"use client";

import { useAppSelector } from "@/store/hooks";
import type { DisplayOption } from "gantt-task-react";
import { ViewMode } from "gantt-task-react";
import { useMemo, useState } from "react";
import { useGetProjectsQuery } from "../services/projectApi";
import Header from "@/components/ui/Header";
import GanttChart, { GanttChartDropdown } from "@/components/ui/GanttChart";
import type { TaskType } from "gantt-task-react/dist/types/public-types";
import "gantt-task-react/dist/index.css";

const ProjectTimelinePage = () => {
  const [displayOptions, setDisplayOptions] = useState<DisplayOption>({
    viewMode: ViewMode.Month,
    locale: "en-US",
  });

  const { isDarkMode } = useAppSelector(({ global }) => global);

  const { data: projects = [], isLoading, isError } = useGetProjectsQuery();

  const ganttTasks = useMemo(() => {
    return projects.map(({ startDate, endDate, name, id }) => ({
      start: new Date(startDate as string),
      end: new Date(endDate as string),
      name,
      id: `Project-${id}`,
      type: "project" as TaskType,
      progress: 50,
      isDisabled: false,
    }));
  }, [projects]);

  if (isLoading) return <div>Loading projects...</div>;

  if (isError) return <div>Failed to load projects</div>;

  const handleViewModeChange = (
    event: React.ChangeEvent<HTMLSelectElement>,
  ) => {
    setDisplayOptions((prev) => ({
      ...prev,
      viewMode: event.target.value as ViewMode,
    }));
  };

  return (
    <div className="max-w-full p-8">
      {/* HEADER */}
      <header className="mb-4 flex items-center justify-between">
        <Header
          name="Project Timeline"
          buttonComponent={
            <div className="relative inline-block w-64">
              <GanttChartDropdown
                viewMode={displayOptions.viewMode}
                setDisplayOptions={handleViewModeChange}
              />
            </div>
          }
        />
      </header>

      {/* GANTTCHART */}
      <div className="overflow-hidden rounded-md bg-white shadow dark:bg-dark-secondary dark:text-white">
        <GanttChart
          tasks={ganttTasks}
          displayOptions={displayOptions}
          projectBackgroundColor={isDarkMode ? "#101214" : "#1F2937"}
          projectProgressColor={isDarkMode ? "#1F2937" : "#AEB8C2"}
          projectProgressSelectedColor={isDarkMode ? "#000" : "#9BA1A6"}
        />
      </div>
    </div>
  );
};

export default ProjectTimelinePage;
