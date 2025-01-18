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
import { useFormSubmissions } from "@/hooks/form-submission/use-form-submissions"
import { usePublicFormQuestions } from "@/hooks/public-form/use-public-form-questions"
import { FormSubmissionListRead, FormSubmissionAnswerRead } from "@/types/generated"
import dayjs from "@/lib/dayjs"
import { cn } from "@/lib/utils"

interface FormDetailSubmissionsProps {
  publicFormId: string | null
}

// Helper function to get answer for a question
const getAnswerForQuestion = (answers: FormSubmissionAnswerRead[] | undefined, questionId: string): FormSubmissionAnswerRead | undefined => {
  return answers?.find(answer => answer.question_id === questionId)
}

export function FormDetailSubmissions({ publicFormId }: FormDetailSubmissionsProps) {
  const [sorting, setSorting] = React.useState<SortingState>([])
  const [pageIndex, setPageIndex] = React.useState(1)

  const { data: questions, isLoading: isQuestionsLoading } = usePublicFormQuestions(publicFormId)
  const { data: submissionsPage, isLoading: isSubmissionsLoading } = useFormSubmissions({
    publicFormId: publicFormId,
    page: pageIndex,
    size: 10,
  })

  // Generate columns based on questions
  const columns = React.useMemo<ColumnDef<FormSubmissionListRead>[]>(() => {
    if (!questions) return []

    const baseColumns: ColumnDef<FormSubmissionListRead>[] = [
      {
        id: "submitted_at",
        header: "Submitted At",
        cell: ({ row }) => {
          const date = dayjs(row.original.created_at)
            .utc()
            .local()
            .format("MMM D, YYYY h:mm A")

          return <div className="text-right font-medium">{date}</div>
        }
      },
    ]

    const questionColumns: ColumnDef<FormSubmissionListRead>[] = questions.map((question) => ({
      id: question.public_form_question_id,
      header: () => (
        <div className="font-medium">
          {question.title}
          {question.is_required && <span className="text-red-500 ml-1">*</span>}
        </div>
      ),
      cell: ({ row }) => {
        const answer = getAnswerForQuestion(row.original.answers, question.public_form_question_id)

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
    <div
      className={cn(
        "flex flex-col",
        `w-[calc(100vw-20rem-4rem)]`
      )}
    >
      <div className="rounded-lg border overflow-x-auto">
        <Table>
          <TableHeader>
            {table.getHeaderGroups().map((headerGroup) => (
              <TableRow key={headerGroup.id}>
                {headerGroup.headers.map((header) => (
                  <TableHead
                    key={header.id}
                    className="whitespace-nowrap px-6"
                  >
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
                    <TableCell
                      key={cell.id}
                      className="px-6"
                    >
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