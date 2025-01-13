"use client"

import * as React from "react"
import {
  ColumnDef,
  SortingState,
  flexRender,
  getCoreRowModel,
  getSortedRowModel,
  useReactTable,
} from "@tanstack/react-table"
import { Button } from "@/components/ui/button"
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table"
import { useFormSubmissions } from "@/hooks/form/use-form-submissions"
import { useFormQuestions } from "@/hooks/form/use-form-questions"
import { FormResponseListRead, QuestionRead, AnswerRead } from "@/types/generated"

interface SubmissionsTableProps {
  formId: string
}

// Helper function to get answer for a question
const getAnswerForQuestion = (answers: AnswerRead[] | undefined, questionId: string): AnswerRead | undefined => {
  return answers?.find(answer => answer.question_id === questionId)
}

export function SubmissionsTable({ formId }: SubmissionsTableProps) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pageIndex, setPageIndex] = React.useState(1)

  // Fetch data
  const { data: questions, isLoading: isQuestionsLoading } = useFormQuestions(formId)
  const { data: submissionsPage, isLoading: isSubmissionsLoading } = useFormSubmissions({
    formId,
    page: pageIndex,
    size: 10,
  })

  // Generate columns based on questions
  const columns = React.useMemo<ColumnDef<FormResponseListRead>[]>(() => {
    if (!questions) return []

    const baseColumns: ColumnDef<FormResponseListRead>[] = [
      {
        id: "submitted_at",
        header: "Submitted At",
        cell: ({ row }) => {
          const date = row.original.created_at || row.original.started_at
          return new Date(date).toLocaleDateString()
        },
      },
    ]

    const questionColumns: ColumnDef<FormResponseListRead>[] = questions.map((question) => ({
      id: question.question_id,
      header: () => (
        <div className="font-medium">
          {question.title}
          {question.is_required && <span className="text-red-500 ml-1">*</span>}
        </div>
      ),
      cell: ({ row }) => {
        const answer = getAnswerForQuestion(row.original.answers, question.question_id)
        console.log(row.original.answers, "row.original.answers")
        console.log(question, "question")

        console.log(answer, "answer")
        if (!answer) return <div className="text-muted-foreground">-</div>

        if (answer.selected_options && answer.selected_options.length > 0) {
          return answer.selected_options.map(opt => opt.label).join(", ")
        }

        return answer.text_value || "-"
      },
    }))

    return [...baseColumns, ...questionColumns]
  }, [questions])

  const table = useReactTable({
    data: submissionsPage?.items ?? [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    getSortedRowModel: getSortedRowModel(),
    onSortingChange: setSorting,
    state: {
      sorting,
    },
  })

  const isLoading = isQuestionsLoading || isSubmissionsLoading

  return (
    <div className="w-full">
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
                  Loading submissions...
                </TableCell>
              </TableRow>
            ) : submissionsPage?.items.length ? (
              table.getRowModel().rows.map((row) => (
                <TableRow key={row.id}>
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
                  No submissions yet.
                </TableCell>
              </TableRow>
            )}
          </TableBody>
        </Table>
      </div>
      <div className="flex items-center justify-end space-x-2 py-4">
        <div className="flex-1 text-sm text-muted-foreground">
          {submissionsPage?.total ?? 0} total submissions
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
            disabled={pageIndex === submissionsPage?.pages}
          >
            Next
          </Button>
        </div>
      </div>
    </div>
  )
}