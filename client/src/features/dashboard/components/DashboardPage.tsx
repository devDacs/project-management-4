"use client";

import Header from "@/components/ui/Header";
import TaskPriorityChart from "./TaskPriorityChart";
import { useAppSelector } from "@/store/hooks";
import ProjectStatusChart from "./ProjectStatusChart";
import UserTasksTable from "./UserTasksTable";

const DashboardPage = () => {
  const { isDarkMode } = useAppSelector(({ global }) => global);

  return (
    <div className="container h-full w-full bg-gray-100 bg-transparent p-8">
      <Header name="Project Management Dashboard" />

      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {/* TASK PRIORITY DISTRIBUTION */}
        <div className="rounded-lg bg-white p-4 shadow dark:bg-dark-secondary">
          <Header name="Task Priority Distribution" isSmallText />

          <TaskPriorityChart isDarkMode={isDarkMode} />
        </div>

        {/* PROJECT STATUS */}
        <div className="rounded-lg bg-white p-4 shadow dark:bg-dark-secondary">
          <Header name="Project Status" isSmallText />

          <ProjectStatusChart />
        </div>

        {/* USER TASKS TABLE */}
        <div className="rounded-lg bg-white p-4 shadow dark:bg-dark-secondary md:col-span-2">
          <Header name="Your Tasks" isSmallText />

          <div className="h-[300px] w-full">
            <UserTasksTable isDarkMode={isDarkMode} />
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;
