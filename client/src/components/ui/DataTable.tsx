import { cn } from "@/lib/utils";
import {
  DataGrid,
  GridToolbarContainer,
  GridToolbarExport,
  GridToolbarFilterButton,
} from "@mui/x-data-grid";
import type { DataGridProps } from "@mui/x-data-grid";
import React from "react";

interface Props extends DataGridProps {
  withToolbar?: boolean;
  isDarkMode?: boolean;
}

const dataGridClassNames =
  "border border-gray-200 bg-white shadow dark:border-stroke-dark dark:bg-dark-secondary dark:text-gray-200";

const dataGridSxStyles = (isDarkMode: boolean) => {
  return {
    "& .MuiDataGrid-columnHeaders": {
      color: cn(isDarkMode && "#E5E7EB"),
      '& [role="row"] > *': {
        backgroundColor: cn(isDarkMode ? "#1D1F21" : "white"),
        borderColor: cn(isDarkMode && "#F8360033"),
      },
    },
    "& .MuiIconbutton-root": {
      color: cn(isDarkMode && "#A3A3A3"),
    },
    "& .MuiTablePagination-root": {
      color: cn(isDarkMode && "#A3A3A3"),
    },
    "& .MuiTablePagination-selectIcone": {
      color: cn(isDarkMode && "#A3A3A3"),
    },
    "& .MuiDataGrid-cell": {
      border: "none",
    },
    "& .MuiDataGrid-row": {
      borderBottom: cn("1px solid", isDarkMode ? "#2D3135" : "#E5E7EB"),
    },
    "& .MuiDataGrid-withBorderColor": {
      borderColor: cn("1px solid", isDarkMode ? "#2D3135" : "#E5E7EB"),
    },
  };
};

const CustomToolbar = () => (
  <GridToolbarContainer className="flex gap-2">
    <GridToolbarFilterButton />
    <GridToolbarExport />
  </GridToolbarContainer>
);

const DataTable = ({
  withToolbar = false,
  isDarkMode = false,
  ...additionalProps
}: Props) => {
  return (
    <DataGrid
      pagination
      className={dataGridClassNames}
      sx={dataGridSxStyles(isDarkMode)}
      slots={{ ...(withToolbar && { toolbar: CustomToolbar }) }}
      {...additionalProps}
    />
  );
};

export default DataTable;
