import { cn } from "@/lib/utils";
import ReactDOM from "react-dom";
import Header from "./Header";
import { X } from "lucide-react";

type Props = {
  name: string;
  isOpen: boolean;
  isSidebarCollapsed?: boolean;
  onClose: () => void;
  children: React.ReactNode;
};

const Modal = ({
  name,
  isOpen,
  isSidebarCollapsed = false,
  onClose,
  children,
}: Props) => {
  if (!isOpen) return null;

  return ReactDOM.createPortal(
    <div
      className={cn(
        "fixed inset-0 flex h-full w-full items-center justify-center overflow-y-auto bg-gray-600/50 p-4",
        !isSidebarCollapsed && "md:pl-64",
      )}
    >
      <div className="w-full max-w-2xl rounded-lg bg-white p-4 shadow-lg dark:bg-dark-secondary">
        <Header
          name={name}
          isSmallText
          buttonComponent={
            <button
              className="flex h-7 w-7 items-center justify-center rounded-full bg-blue-primary text-white hover:bg-blue-600"
              onClick={onClose}
            >
              <X size={18} />
            </button>
          }
        />
        {children}
      </div>
    </div>,
    document.body,
  );
};

export default Modal;
