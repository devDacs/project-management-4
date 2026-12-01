"use client";

import type { Task, TaskPriority } from "@/features/tasks";
import { useGetTasksByProjectIdQuery } from "@/features/tasks";
import {
  Bar,
  BarChart,
  CartesianGrid,
  Legend,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";

type Props = {
  projectId?: string;
  isDarkMode?: boolean;
};

const TaskPriorityChart = ({ projectId = "1", isDarkMode = false }: Props) => {
  const {
    data: tasks = [],
    isLoading,
    isError,
  } = useGetTasksByProjectIdQuery({ projectId: Number(projectId) });

  const chartColors = isDarkMode
    ? {
        bar: "#8884D8",
        barGrid: "#303030",
        pieFill: "#4A90E2",
        text: "#FFFFFF",
      }
    : {
        bar: "#8884D8",
        barGrid: "#E0E0E0",
        pieFill: "#82CA9D",
        text: "#000000",
      };

  if (isLoading) return <div>Loading...</div>;

  if (isError) return <div>Failed to load task priority chart</div>;

  const priorityCount = tasks.reduce(
    (acc: Record<string, number>, { priority }: Task) => {
      acc[priority as TaskPriority] = (acc[priority as TaskPriority] || 0) + 1;
      return acc;
    },
    {},
  );

  const taskDistribution = Object.keys(priorityCount).map((key) => ({
    name: key,
    count: priorityCount[key],
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <BarChart data={taskDistribution}>
        <CartesianGrid strokeDasharray="3 3" stroke={chartColors.barGrid} />
        <XAxis dataKey="name" stroke={chartColors.text} />
        <YAxis stroke={chartColors.text} />
        <Tooltip
          contentStyle={{
            width: "min-content",
            height: "min-content",
          }}
        />
        <Legend />
        <Bar dataKey="count" fill={chartColors.bar} />
      </BarChart>
    </ResponsiveContainer>
  );
};

export default TaskPriorityChart;
