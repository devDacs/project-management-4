"use client";

import { useGetProjectsQuery } from "../services/projectApi";
import { SidebarItem } from "@/components/layout/Sidebar";
import { Briefcase } from "lucide-react";
import { ROUTES } from "@/constants/routes";

const ProjectSidebarList = () => {
  const { data = [], isLoading, isError } = useGetProjectsQuery();

  if (isLoading) return <p>Loading projects...</p>;

  if (isError) return <p>Failed to load projects</p>;

  return (
    <nav className="z-10 w-full">
      {data.map(({ id, name }) => (
        <SidebarItem
          key={id}
          label={name}
          href={ROUTES.projectDetails(id)}
          icon={Briefcase}
        />
      ))}
    </nav>
  );
};

export default ProjectSidebarList;
