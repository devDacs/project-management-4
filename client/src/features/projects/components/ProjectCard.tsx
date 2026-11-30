import { format } from "date-fns";
import type { Project } from "../types/project.types";

type Props = {
  project: Project;
};

const ProjectCard = ({ project }: Props) => {
  const { name, description, startDate, endDate } = project;

  const formattedStartDate = startDate
    ? format(new Date(startDate), "P")
    : "Not set";

  const formattedEndDate = endDate ? format(new Date(endDate), "P") : "Not set";

  return (
    <div className="mb-3 rounded bg-white p-4 shadow dark:bg-dark-secondary dark:text-white">
      <h3>{name}</h3>
      <p>{description}</p>
      <p>Start Date: {formattedStartDate}</p>
      <p>End Date: {formattedEndDate}</p>
    </div>
  );
};

export default ProjectCard;
