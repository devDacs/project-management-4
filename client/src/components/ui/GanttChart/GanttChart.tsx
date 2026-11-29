import type { DisplayOption, GanttProps } from "gantt-task-react";
import { Gantt, ViewMode } from "gantt-task-react";

interface Props extends GanttProps {
  displayOptions: DisplayOption;
}

const GanttChart = ({ displayOptions, ...additionalProps }: Props) => {
  return (
    <div className="timeline">
      <Gantt
        {...displayOptions}
        columnWidth={displayOptions.viewMode === ViewMode.Month ? 150 : 100}
        listCellWidth="100px"
        {...additionalProps}
      />
    </div>
  );
};

export default GanttChart;
