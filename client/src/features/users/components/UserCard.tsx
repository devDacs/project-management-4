import type { User } from "../types/user.types";
import Avatar from "@/components/ui/Avatar";

type Props = {
  user: User;
};

const UserCard = ({ user }: Props) => {
  const { username, profilePictureUrl } = user;

  return (
    <div className="mb-3 flex items-center gap-4 rounded bg-white p-4 shadow dark:bg-dark-secondary dark:text-white">
      {profilePictureUrl && <Avatar src={profilePictureUrl} alt={username} />}
      <div>
        <h3>{username}</h3>
      </div>
    </div>
  );
};

export default UserCard;
