"use client";

import { useAppSelector } from "@/store/hooks";
import PriorityHeader from "./PriorityHeader";

type Props = {
  priority: string;
};

const PriorityDetailsPage = ({ priority }: Props) => {
  const { lastActivePriorityTab: activeTab } = useAppSelector(
    ({ global }) => global,
  );

  return <PriorityHeader activeTab={activeTab} />;
};

export default PriorityDetailsPage;
