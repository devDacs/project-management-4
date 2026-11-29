import { LucideIcon } from "lucide-react";

type Props = {
  label?: string | null;
  icon?: LucideIcon | null;
  iconStyles?: string | null;
  withLabel?: boolean;
  onClick: () => void;
};

const Button = ({
  label,
  icon: Icon,
  iconStyles,
  withLabel = false,
  onClick,
}: Props) => {
  return (
    <button
      className="flex items-center rounded bg-blue-primary px-3 py-2 text-white hover:bg-blue-600"
      onClick={onClick}
    >
      {!withLabel
        ? label
        : label &&
          Icon && (
            <>
              <Icon className={iconStyles ?? ""} /> {label}
            </>
          )}
    </button>
  );
};

export default Button;
