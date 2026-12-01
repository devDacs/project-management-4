import type { Project } from "@/features/projects";
import { useGetProjectsQuery } from "@/features/projects";
import {
  Cell,
  Legend,
  Pie,
  PieChart,
  ResponsiveContainer,
  Tooltip,
} from "recharts";

const COLORS = ["#0088FE", "#00C49F", "#FFBB28", "#FF8042"];

const ProjectStatusChart = () => {
  const { data: projects = [], isLoading, isError } = useGetProjectsQuery();

  if (isLoading) return <div>Loading...</div>;

  if (isError) return <div>Failed to load project status chart</div>;

  const statusCount = projects.reduce(
    (acc: Record<string, number>, { endDate }: Project) => {
      const status = endDate ? "Completed" : "Active";
      acc[status] = (acc[status] || 0) + 1;
      return acc;
    },
    {},
  );

  const projectStatus = Object.keys(statusCount).map((key) => ({
    name: key,
    count: statusCount[key],
  }));

  return (
    <ResponsiveContainer width="100%" height={300}>
      <PieChart>
        <Pie dataKey="count" data={projectStatus} fill="#82CA9D" label>
          {projectStatus.map((_, index) => (
            <Cell key={`cell-${index}`} fill={COLORS[index & COLORS.length]} />
          ))}
        </Pie>
        <Tooltip />
        <Legend />
      </PieChart>
    </ResponsiveContainer>
  );
};

export default ProjectStatusChart;
