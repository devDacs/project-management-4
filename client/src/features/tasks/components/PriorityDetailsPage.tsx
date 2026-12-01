"use client";

import { useAppSelector } from "@/store/hooks";
import PriorityHeader from "./PriorityHeader";
import Table from "./PriorityTableView";
import List from "./PriorityListView";

type Props = {
  priority: string;
};

const PriorityDetailsPage = ({ priority }: Props) => {
  const { lastActivePriorityTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  const userId = "1";

  return (
    <>
      <PriorityHeader activeTab={activeTab} />

      {activeTab === "List" && (
        <List userId={userId} priority={priority} onAddNewTask={() => {}} />
      )}

      {activeTab === "Table" && (
        <Table userId={userId} priority={priority} onAddNewTask={() => {}} />
      )}
    </>
  );
};

export default PriorityDetailsPage;
