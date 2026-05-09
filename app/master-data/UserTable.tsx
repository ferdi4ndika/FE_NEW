"use client";

import React from "react";
import Table from "../../components/Table";
import { UserData } from "@/types/User";
import { getApi, PaginatedResponse } from "@/services/get.api.service";

interface Column<T> {
  key: keyof T;
  label: string;
}

export default function UserTable() {
  const columns: Column<UserData>[] = [
    { key: "id", label: "ID" },
    { key: "name", label: "Name" },
    { key: "email", label: "Email" },
  ];

  return (
    <Table<UserData>
      columns={columns}
      pageSize={10}
      showAdd={false}
      fetchData={async (
        page: number,
        pageSize: number,
        search: string
      ): Promise<PaginatedResponse<UserData>> => {
        try {
         const result = await getApi<UserData>(
  "http://localhost:3000/api/users",
  {
    pageNumber: page,
    pageSize: pageSize,
    searchTerm: search,
  }
);

          return result; // langsung return
        } catch (error) {
          console.error(error);
          return {
            data: [],
            pageNumber: 1,
            totalPages: 1,
            totalCount: 0,
            hasPreviousPage: false,
            hasNextPage: false,
          };
        }
      }}
    />
  );
}