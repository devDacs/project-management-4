"use client";

import React from "react";
import { useGetUsersQuery } from "..";
import Header from "@/components/ui/Header";
import DataTable from "@/components/ui/DataTable";
import type { GridColDef } from "@mui/x-data-grid";
import Image from "next/image";
import { useAppSelector } from "@/store/hooks";

const columns: GridColDef[] = [
  { field: "id", headerName: "ID", width: 100 },
  { field: "username", headerName: "Username", width: 150 },
  {
    field: "profilePictureUrl",
    headerName: "Profile Picture",
    width: 100,
    renderCell: ({ value, row: { username } }) => (
      <div className="flex h-full w-full items-center justify-center">
        <div className="h-9 w-9">
          <Image
            src={`/${value}`}
            alt={username}
            width={100}
            height={50}
            className="h-full rounded-full object-cover"
          />
        </div>
      </div>
    ),
  },
];

const UsersPage = () => {
  const { isDarkMode } = useAppSelector(({ global }) => global);

  const { data: users = [], isLoading, isError } = useGetUsersQuery();

  if (isLoading) return <div>Loading users...</div>;

  if (isError) return <div>Failed to load users</div>;

  return (
    <div className="flex w-full flex-col p-8">
      <Header name="Users" />
      <div className="h-[650px] w-full">
        <DataTable
          rows={users}
          columns={columns}
          withToolbar
          isDarkMode={isDarkMode}
        />
      </div>
    </div>
  );
};

export default UsersPage;
