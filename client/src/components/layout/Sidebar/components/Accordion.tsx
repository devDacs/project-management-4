import { ChevronDown, ChevronRight } from "lucide-react";
import React from "react";

type Props = {
  children?: React.ReactNode;
  label: string;
  show: boolean;
  onToggle: () => void;
};

const Accordion = ({ children, label, show, onToggle }: Props) => {
  return (
    <>
      <button
        onClick={onToggle}
        className="flex w-full items-center justify-between px-8 py-3 text-gray-500"
      >
        <span>{label}</span>
        {show ? (
          <ChevronDown className="h-5 w-5" />
        ) : (
          <ChevronRight className="h-5 w-5" />
        )}
      </button>
      {show && children}
    </>
  );
};

export default Accordion;
