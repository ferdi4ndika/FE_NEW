"use client";

import React, { useState, useRef } from "react";

export interface Column<T> {
  key: keyof T;
  label: string;
}

export interface TableProps<T extends Record<string, any>> {
  columns: Column<T>[];
  data: T[];
  actions?: (row: T) => React.ReactNode;
  pageSize?: number;
  showAdd?: boolean;
  onAdd?: () => void;
  showDateFilter?: boolean;
  dateKey?: keyof T;
  onDateChange?: (from: string, to: string) => void; // ✅ tambahkan
}

function ResponsiveTable<T extends Record<string, any>>({
  columns,
  data,
  actions,
  pageSize = 10,
  showAdd = false,
  onAdd,
  showDateFilter = false,
  dateKey,
  onDateChange,
}: TableProps<T>) {
  const [search, setSearch] = useState("");
  const [fromDate, setFromDate] = useState("");
  const [toDate, setToDate] = useState("");
  const [page, setPage] = useState(1);
  const [mobileLimit, setMobileLimit] = useState(pageSize);

  const scrollRef = useRef<HTMLDivElement>(null);

  const filteredData = data.filter((row) => {
    const matchesSearch = columns.some((col) =>
      String(row[col.key] ?? "").toLowerCase().includes(search.toLowerCase())
    );

    let matchesDate = true;
    if (showDateFilter && dateKey) {
      const rowDate = row[dateKey] ? new Date(row[dateKey] as any) : null;
      const from = fromDate ? new Date(fromDate) : null;
      const to = toDate ? new Date(toDate) : null;

      if (rowDate) {
        if (from && rowDate < from) matchesDate = false;
        if (to && rowDate > to) matchesDate = false;
      }
    }

    return matchesSearch && matchesDate;
  });

  const totalPages = Math.ceil(filteredData.length / pageSize);
  const paginatedData = filteredData.slice((page - 1) * pageSize, page * pageSize);
  const mobileData = filteredData.slice(0, mobileLimit);

  const handleScroll = () => {
    const el = scrollRef.current;
    if (!el) return;
    const bottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 20;
    if (bottom && mobileLimit < filteredData.length) {
      setMobileLimit((prev) => prev + pageSize);
    }
  };

  const handleDateChange = (from: string, to: string) => {
    setFromDate(from);
    setToDate(to);
    setPage(1);
    setMobileLimit(pageSize);
    if (onDateChange) onDateChange(from, to); // ✅ panggil API
  };

  return (
    <div className="w-full">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-2 mb-2">
        <div className="flex flex-col w-full gap-2 sm:flex-row sm:items-center sm:justify-between">
  {/* SEARCH */}
  <input
    type="text"
    placeholder="Search..."
    value={search}
    onChange={(e) => {
      setSearch(e.target.value);
      setPage(1);
      setMobileLimit(pageSize);
    }}
    className="border border-gray-300 p-1 rounded text-sm w-full sm:w-64"
  />

  {/* FILTER TANGGAL */}
  {showDateFilter && (
    <div className="flex flex-col gap-2 sm:flex-row sm:items-center">
      <input
        type="date"
        value={fromDate}
        onChange={(e) => handleDateChange(e.target.value, toDate)}
        className="border border-gray-300 p-1 rounded text-sm"
      />
      <input
        type="date"
        value={toDate}
        onChange={(e) => handleDateChange(fromDate, e.target.value)}
        className="border border-gray-300 p-1 rounded text-sm"
      />
    </div>
  )}
</div>

        {showAdd && onAdd && (
          <button
            onClick={onAdd}
            className="bg-blue-600 text-white px-3 py-1 rounded text-sm hover:bg-blue-700 transition"
          >
            Add
          </button>
        )}
      </div>

      {/* Desktop Table */}
      <div className="hidden md:block border border-gray-200 rounded-lg overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead className="bg-gray-100 sticky top-0">
            <tr>
              {columns.map((col) => (
                <th key={String(col.key)} className="px-2 py-1 text-left border-b">
                  {col.label}
                </th>
              ))}
              {actions && <th className="px-2 py-1 border-b">Actions</th>}
            </tr>
          </thead>
          <tbody>
            {paginatedData.map((row, idx) => (
              <tr key={idx} className="even:bg-gray-50">
                {columns.map((col) => (
                  <td key={String(col.key)} className="px-2 py-1 border-b">
                    {row[col.key] ?? "-"}
                  </td>
                ))}
                {actions && <td className="px-2 py-1 border-b">{actions(row)}</td>}
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Mobile Table */}
      <div className="md:hidden">
        <div
          ref={scrollRef}
          onScroll={handleScroll}
          className="max-h-[58vh] overflow-y-auto flex flex-col gap-2 pb-20"
        >
          {mobileData.map((row, idx) => (
            <div key={idx} className="border border-gray-200 rounded-lg p-3 bg-white shadow-sm">
              {columns.map((col) => (
                <p key={String(col.key)} className="text-sm">
                  <span className="font-semibold">{col.label}:</span> {row[col.key] ?? "-"}
                </p>
              ))}
              {actions && <div className="flex gap-2 mt-1">{actions(row)}</div>}
            </div>
          ))}
        </div>
      </div>

      {/* Pagination */}
      <div className="hidden md:flex justify-end mt-2 gap-1 text-sm">
        <button onClick={() => setPage(Math.max(1, page - 1))} className="px-2 py-1 border rounded hover:bg-gray-100 transition">
          Prev
        </button>
        <span className="px-2 py-1">
          {page} / {totalPages || 1}
        </span>
        <button onClick={() => setPage(Math.min(totalPages, page + 1))} className="px-2 py-1 border rounded hover:bg-gray-100 transition">
          Next
        </button>
      </div>
    </div>
  );
}

export default ResponsiveTable;