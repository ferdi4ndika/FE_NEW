"use client";

import React, { useEffect, useState } from "react";
import { Table as AntdTable, Input, Button, Pagination } from "antd";
import { PlusOutlined } from "@ant-design/icons";
import type { ColumnsType } from "antd/es/table";
import { PaginatedResponse } from "@/services/pagination.service";

interface Column<T> {
  key: keyof T;
  label: string;
}

interface TableProps<T extends Record<string, any>> {
  columns: Column<T>[];
  fetchData: (
    page: number,
    pageSize: number,
    search: string
  ) => Promise<PaginatedResponse<T>>;
  pageSize?: number;
  actions?: (row: T) => React.ReactNode;
  showAdd?: boolean;
  onAdd?: () => void;
}

// 🔥 Arrow generic + koma di T
const Table = <T extends Record<string, any>,>({
  columns,
  fetchData,
  actions,
  showAdd = false,
  onAdd,
  pageSize = 10,
}: TableProps<T>) => {
  const [data, setData] = useState<T[]>([]);
  const [loading, setLoading] = useState(false);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);
  const [total, setTotal] = useState(0);
  const [currentPageSize, setCurrentPageSize] = useState(pageSize);

  useEffect(() => {
    async function loadData() {
      setLoading(true);
      try {
        const res = await fetchData(page, currentPageSize, search);
        console.log(res.data)
        setData(res.data);
        setTotal(res.totalCount);
      } catch (err) {
        console.error(err);
        setData([]);
        setTotal(0);
      } finally {
        setLoading(false);
      }
    }
    loadData();
  }, [page, currentPageSize, search, fetchData]);

  const tableColumns: ColumnsType<T> = columns.map((col) => ({
    title: col.label,
    dataIndex: col.key as string,
    key: col.key as string,
    render: (val: any) => val ?? "-",
    width: 150,
  }));

if (actions) {
  tableColumns.push({
    title: "Actions",
    key: "actions",
    render: (_, record) => (
      <div className="flex justify-around gap-2">{actions(record)}</div>
    ),
    // width dihapus atau bisa pakai persentase
    // width: '20%',
    align: "center",
  });
}
  const totalWidth = tableColumns.reduce(
    (sum, col) => sum + (col.width as number),
    0
  );

  return (
    <div className="flex flex-col h-[calc(70vh-100px)]"> 
      {/* h-[calc(100vh-100px)] = full viewport height minus header/padding */}
      
      {/* Search + Add */}
      <div className="flex flex-col sm:flex-row sm:justify-between mb-4 gap-2">
        <Input
          placeholder="Search..."
          value={search}
          onChange={(e) => {
            setSearch(e.target.value);
            setPage(1);
          }}
          className="max-w-xs"
        />

        {showAdd && onAdd && (
          <Button type="primary" icon={<PlusOutlined />} onClick={onAdd}>
            Add
          </Button>
        )}
      </div>

      {/* Table + scroll vertical full height */}
      <div className="flex-1 overflow-auto w-full">
        <div style={{ minWidth: totalWidth }}>
          <AntdTable
            columns={tableColumns}
            dataSource={data}
            rowKey={(record, index) => (record as any).id ?? String(index)}
            loading={loading}
            pagination={false}
            bordered
            scroll={{ x: totalWidth, y: "100%" }}
            style={{ width: "100%" }}
          />
        </div>
      </div>

      {/* Pagination */}
      <div className="flex justify-end mt-4">
        <Pagination
          current={page}
          pageSize={currentPageSize}
          total={total}
          onChange={(p, size) => {
            setPage(p);
            if (size) setCurrentPageSize(size);
          }}
          showSizeChanger
          pageSizeOptions={["5", "10", "20", "50"]}
        />
      </div>
    </div>
  );
};

export default Table;