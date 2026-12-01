"use client";

import { useAppSelector } from "@/store/hooks";
import PriorityHeader from "./PriorityHeader";
import Table from "./PriorityTableView";
import List from "./PriorityListView";
import CreateTaskModal from "./CreateTaskModal";
import { useState } from "react";

type Props = {
  priority: string;
};

const PriorityDetailsPage = ({ priority }: Props) => {
  const [isModalNewTaskOpen, setIsModalNewTaskOpen] = useState(false);

  const { lastActivePriorityTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  const userId = "1";

  return (
    <>
      {/* MODAL NEW TASK */}
      <CreateTaskModal
        isOpen={isModalNewTaskOpen}
        onClose={() => setIsModalNewTaskOpen(false)}
      />

      <PriorityHeader activeTab={activeTab} />

      {activeTab === "List" && (
        <List
          userId={userId}
          priority={priority}
          onAddNewTask={() => setIsModalNewTaskOpen(true)}
        />
      )}

      {activeTab === "Table" && (
        <Table
          userId={userId}
          priority={priority}
          onAddNewTask={() => setIsModalNewTaskOpen(true)}
        />
      )}
    </>
  );
};

export default PriorityDetailsPage;
