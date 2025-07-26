"use client";

import {
  ColumnDef,
  flexRender,
  getCoreRowModel,
  useReactTable,
  ColumnFiltersState,
  getFilteredRowModel,
  getPaginationRowModel,
} from "@tanstack/react-table";

import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";

import { Input } from "@/components/ui/input";
import * as React from "react";
import { Button } from "@/components/ui/button";
// import Link from "next/link";
import CreateProfile from "@/components/dialog/createProfile";
import { useRouter } from "next/navigation";
interface RowData {
  slug: string;
}

interface DataTableProps<TData extends RowData, TValue> {
  columns: ColumnDef<TData, TValue>[];
  data: TData[];
  analytic?: boolean;
}

export function DataTableProfile<TData extends RowData, TValue>({
  columns,
  data,
  analytic = false,
}: DataTableProps<TData, TValue>) {
  const [columnFilters, setColumnFilters] = React.useState<ColumnFiltersState>(
    []
  );
  const filteredColumns = React.useMemo(() => {
    if (analytic) {
      return columns.filter((col) => {
        const key = (col as { accessorKey?: string }).accessorKey;
        return key !== "total_link" && key !== "bio";
      });
    } else {
      return columns.filter(
        (col) =>
          (col as { accessorKey?: string }).accessorKey !== "profile_view_count"
      );
    }
  }, [columns, analytic]);

  const table = useReactTable({
    data,
    columns: filteredColumns,
    onColumnFiltersChange: setColumnFilters,
    getFilteredRowModel: getFilteredRowModel(),
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    state: {
      columnFilters,
    },
    initialState: {
      pagination: {
        pageSize: 5,
      },
    },
  });

  const router = useRouter();

  const handleClick = (row: RowData) => {
    const slug = row.slug;
    router.push(`/dashboard/profile/${slug}`);
  };

  return (
    <div className="w-full">
      <div className="md:flex items-center justify-between py-4">
        <Input
          placeholder="Filter profile slug..."
          value={(table.getColumn("slug")?.getFilterValue() as string) ?? ""}
          onChange={(event) =>
            table.getColumn("slug")?.setFilterValue(event.target.value)
          }
          className="md:max-w-sm"
        />

        {!analytic && (
          <Button className="w-fit" asChild>
            <CreateProfile />
          </Button>
        )}
      </div>
      <div className="rounded-md border w-full">
        <Table>
          <TableHeader className="bg-gray-200">
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => {
                  return (
                    <TableHead key={header.id} className={
                      [1, 2, 3].includes(header.index)
                        ? "table-cell"
                        : "hidden xl:table-cell"
                    }>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                    </TableHead>
                  );
                })}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                  onClick={() => {
                    handleClick(row.original);
                  }}
                >
                  {row.getVisibleCells().map((cell, i) => {
                    const isVisibleOnMobile = [1, 2, 3].includes(i);
                    return (
                      <TableCell
                        key={cell.id}
                        className={isVisibleOnMobile ? "table-cell" : "hidden xl:table-cell"}
                      >
                        {flexRender(cell.column.columnDef.cell, cell.getContext())}
                      </TableCell>
                    );
                  })}
                </TableRow>
              ))
            ) : (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  No results.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-center space-x-2 py-4">
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.previousPage()}
          disabled={!table.getCanPreviousPage()}
        >
          Previous
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => table.nextPage()}
          disabled={!table.getCanNextPage()}
        >
          Next
        </Button>
      </div>
    </div>
  );
}
