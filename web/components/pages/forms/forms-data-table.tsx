"use client"

import * as React from "react"
import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getFilteredRowModel,
  getPaginationRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import {ArrowUpDown, MoreHorizontal} from "lucide-react"
import { Button } from "@/components/ui/button"
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import { Input } from "@/components/ui/input"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import {FormListRead} from "@/types/generated";
import {useForms} from "@/hooks/form/use-forms";
import dayjs from "@/lib/dayjs";
import FormDeleteAlert from "@/components/pages/forms/form-delete-alert";
import Link from "next/link";
import {Badge} from "@/components/ui/badge";

export const columns: ColumnDef<FormListRead>[] = [
  {
    accessorKey: "title",
    header: "Name",
    cell: ({ row }) => (
      <div className="capitalize">
        <Button variant="link">
          <Link href={`/forms/${row.original.form_id}`}>
            {row.getValue("title")}
          </Link>
        </Button>
      </div>
    ),
  },
  {
    accessorKey: "slug",
    header: ({ column }) => {
      return (
        <Button
          variant="ghost"
          onClick={() => column.toggleSorting(column.getIsSorted() === "asc")}
        >
          Slug
          <ArrowUpDown className="ml-2 h-4 w-4" />
        </Button>
      )
    },
    cell: ({ row }) => {
      const slugToDisplay = row.getValue("slug") || row.original.published_slug;

      return (
        <div className="lowercase">
          {slugToDisplay as string}
        </div>
      )
    },
  },
  {
    accessorKey: "is_published_sharable",
    header: () => <div className="text-right">Published</div>,
    cell: ({ row }) => {
      const badge = row.original.is_published_sharable
        ? <Badge className="ml-auto">True</Badge>
        : <Badge className="ml-auto" variant="secondary">False</Badge>

      return <div className="text-right font-medium">{badge}</div>
    },
  },
  {
    accessorKey: "created_at",
    header: () => <div className="text-right">Created At</div>,
    cell: ({ row }) => {
      const date = dayjs(row.getValue("created_at"))
        .utc()
        .local()
        .format("MMM D, YYYY h:mm A")

      return <div className="text-right font-medium">{date}</div>
    },
  },
{
    id: "actions",
    enableHiding: false,
    cell: ({ row }) => {
      const form = row.original

      return (
        <DropdownMenu>
          <DropdownMenuTrigger asChild>
            <Button variant="ghost" className="h-8 w-8 p-0">
              <span className="sr-only">Open menu</span>
              <MoreHorizontal className="size-4" />
            </Button>
          </DropdownMenuTrigger>
          <DropdownMenuContent align="end">
            <DropdownMenuItem asChild>
              <Link href={`/forms/${form.form_id}`}>
                Detail
              </Link>
            </DropdownMenuItem>
            <DropdownMenuItem>
              View Responses
            </DropdownMenuItem>
            <DropdownMenuSeparator />
            <DropdownMenuLabel>Actions</DropdownMenuLabel>
            <DropdownMenuItem>
              Copy Public Link
            </DropdownMenuItem>

            <FormDeleteAlert form={form} />
          </DropdownMenuContent>
        </DropdownMenu>
      )
    },
  }
]

export function FormsDataTable() {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pageIndex, setPageIndex] = React.useState(1)
  const [searchQuery, setSearchQuery] = React.useState("")

  // Use the forms hook with pagination and search
  const { data: formsPage, isLoading } = useForms({
    page: pageIndex,
    size: 10,
    search: searchQuery,
    orderBy: sorting.length > 0 ? `${sorting[0].id}:${sorting[0].desc ? 'desc' : 'asc'}` : undefined,
  })

  const table = useReactTable({
    data: formsPage?.items ?? [],
    columns,
    onSortingChange: setSorting,
    getCoreRowModel: getCoreRowModel(),
    getPaginationRowModel: getPaginationRowModel(),
    getSortedRowModel: getSortedRowModel(),
    getFilteredRowModel: getFilteredRowModel(),
    state: {
      sorting,
    },
    manualPagination: true,
    pageCount: formsPage?.pages ?? -1,
  })

  return (
    <div className="w-full">
      <div className="flex items-center py-4">
        <Input
          placeholder="Filter forms by title and slug"
          value={searchQuery}
          onChange={(event) => setSearchQuery(event.target.value)}
          className="max-w-sm"
        />
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead key={header.id}>
                    {header.isPlaceholder
                      ? null
                      : flexRender(
                          header.column.columnDef.header,
                          header.getContext()
                        )}
                  </TableHead>
                ))}
              </TableRow>
            ))}
          </TableHeader>
          <TableBody>
            {isLoading ? (
              <TableRow>
                <TableCell
                  colSpan={columns.length}
                  className="h-24 text-center"
                >
                  Loading...
                </TableCell>
              </TableRow>
            ) : table.getRowModel().rows?.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow
                  key={row.id}
                  data-state={row.getIsSelected() && "selected"}
                >
                  {row.getVisibleCells().map((cell) => (
                    <TableCell key={cell.id}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </TableCell>
                  ))}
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
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {table.getFilteredSelectedRowModel().rows.length} of{" "}
          {formsPage?.total ?? 0} row(s) selected.
        </div>
        <div className="space-x-2">
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageIndex(pageIndex - 1)}
            disabled={pageIndex === 1}
          >
            Previous
          </Button>
          <Button
            variant="outline"
            size="sm"
            onClick={() => setPageIndex(pageIndex + 1)}
            disabled={pageIndex === formsPage?.pages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}