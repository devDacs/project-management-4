"use client";

import DataTable from "@/components/ui/DataTable";
import Header from "@/components/ui/Header";
import { useGetTeamsQuery } from "..";
import type { GridColDef } from "@mui/x-data-grid";
import Image from "next/image";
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
          <div className="h-9 w-9">
            <Image
              src={`/${teamProductOwner.profilePictureUrl}`}
              alt={teamProductOwner.username}
              width={100}
              height={50}
              className="h-full rounded-full object-cover"
            />
          </div>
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
          <div className="h-9 w-9">
            <Image
              src={`/${teamProjectManager.profilePictureUrl}`}
              alt={teamProjectManager.username}
              width={100}
              height={50}
              className="h-full rounded-full object-cover"
            />
          </div>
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
