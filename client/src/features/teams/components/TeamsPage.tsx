"use client";

import DataTable from "@/components/ui/DataTable";
import Header from "@/components/ui/Header";
import { useGetTeamsQuery } from "../services/teamsApi";
import type { GridColDef } from "@mui/x-data-grid";
import Avatar from "@/components/ui/Avatar";
import { useAppSelector } from "@/store/hooks";

const columns: GridColDef[] = [
  { field: "id", headerName: "Team ID", width: 100 },
  { field: "teamName", headerName: "Team", width: 200 },
  {
    field: "teamProductOwner",
    headerName: "Product Owner",
    width: 150,
    renderCell: ({ row: { teamProductOwner } }) => (
      <div className="flex h-full w-full items-center justify-center">
        {!teamProductOwner ? (
          "Unassigned"
        ) : (
          <Avatar
            src={teamProductOwner.profilePictureUrl}
            alt={teamProductOwner.username}
          />
        )}
      </div>
    ),
  },
  {
    field: "teamProjectManager",
    headerName: "Project Manager",
    width: 150,
    renderCell: ({ row: { teamProjectManager } }) => (
      <div className="flex h-full w-full items-center justify-center">
        {!teamProjectManager ? (
          "Unassigned"
        ) : (
          <Avatar
            src={teamProjectManager.profilePictureUrl}
            alt={teamProjectManager.username}
          />
        )}
      </div>
    ),
  },
];

const TeamsPage = () => {
  const { isDarkMode } = useAppSelector(({ global }) => global);

  const { data: teams = [], isLoading, isError } = useGetTeamsQuery();

  if (isLoading) return <div>Loading teams...</div>;

  if (isError) return <div>Failed to load teams</div>;

  return (
    <div className="flex w-full flex-col p-8">
      <Header name="Teams" />
      <div className="h-[650px] w-full">
        <DataTable
          rows={teams}
          columns={columns}
          withToolbar
          isDarkMode={isDarkMode}
        />
      </div>
    </div>
  );
};

export default TeamsPage;
