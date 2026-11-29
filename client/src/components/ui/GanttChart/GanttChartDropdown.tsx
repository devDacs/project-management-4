import { ViewMode } from "gantt-task-react";

type Props = {
  viewMode?: ViewMode;
  setDisplayOptions: (event: React.ChangeEvent<HTMLSelectElement>) => void;
};

const GanttChartDropdown = ({
  viewMode = ViewMode.Month,
  setDisplayOptions,
}: Props) => {
  return (
    <select
      className="focus:shadow-outline block w-full appearance-none rounded border border-gray-400 bg-white px-4 py-2 pr-8 leading-tight shadow hover:border-gray-500 focus:outline-none dark:border-dark-secondary dark:bg-dark-secondary dark:text-white"
      value={viewMode}
      onChange={setDisplayOptions}
    >
      <option value={ViewMode.Day}>Day</option>
      <option value={ViewMode.Week}>Week</option>
      <option value={ViewMode.Month}>Month</option>
    </select>
  );
};

export default GanttChartDropdown;
