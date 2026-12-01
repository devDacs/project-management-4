"use client";

import Header from "@/components/ui/Header";
import { useAppDispatch } from "@/store/hooks";
import {
  Clock,
  Filter,
  Grid3X3,
  List,
  PlusSquare,
  Share2,
  Table,
} from "lucide-react";
import TabButton from "@/components/ui/TabButton/TabButton";
import { setActiveProjectTab } from "@/store/slices/globalSlice";
import type { PartialTabButtonProps } from "@/components/ui/TabButton";
import NewProjectModal from "./NewProjectModal";
import { useState } from "react";
import Button from "@/components/ui/Button";

type Props = {
  activeTab: string;
};

const tabs: PartialTabButtonProps[] = [
  { label: "Board", icon: Grid3X3 },
  { label: "List", icon: List },
  { label: "Timeline", icon: Clock },
  { label: "Table", icon: Table },
];

const ProjectHeader = ({ activeTab }: Props) => {
  const [isModalNewProjectOpen, setIsModalNewProjectOpen] = useState(false);

  const dispatch = useAppDispatch();

  return (
    <div className="px-4 xl:px-6">
      {/* MODAL NEW PROJECT */}
      <NewProjectModal
        isOpen={isModalNewProjectOpen}
        onClose={() => setIsModalNewProjectOpen(false)}
      />

      <div className="py-6 lg:pb-4 lg:pt-8">
        <Header
          name="Product Design Development"
          buttonComponent={
            <Button
              label="New Boards"
              icon={PlusSquare}
              iconStyles="mr-2 h-5 w-5"
              withLabel
              onClick={() => setIsModalNewProjectOpen(true)}
            />
          }
        />
      </div>

      {/* TABS */}
      <div className="flex flex-wrap-reverse gap-2 border-y border-gray-200 pb-[8px] pt-2 dark:border-stroke-dark md:items-center">
        <div className="flex flex-1 items-center gap-2 md:gap-4">
          {tabs.map(({ label, icon }) => (
            <TabButton
              key={label}
              label={label}
              icon={icon}
              setActiveTab={() => dispatch(setActiveProjectTab(label))}
              activeTab={activeTab}
            />
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button className="text-gray-500 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-gray-300">
            <Filter className="h-5 w-5" />
          </button>
          <button className="text-gray-500 hover:text-gray-600 dark:text-neutral-500 dark:hover:text-gray-300">
            <Share2 className="h-5 w-5" />
          </button>

          <div className="relative">
            <input
              type="text"
              placeholder="Search Task"
              className="rounded-md border py-1 pl-10 pr-4 focus:outline-none dark:border-dark-secondary dark:bg-dark-secondary dark:text-white"
            />
            <Grid3X3 className="absolute left-3 top-2 h-4 w-4 text-gray-400 dark:text-neutral-500" />
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProjectHeader;
