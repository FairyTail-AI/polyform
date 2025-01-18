"use client"

import {
  ArrowUpRight,
  Loader2,
  Trash2,
} from "lucide-react"

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu"
import {
  SidebarGroup,
  SidebarGroupLabel,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem, SidebarMenuSkeleton,
  useSidebar,
} from "@/components/ui/sidebar"
import {DotsHorizontalIcon} from "@radix-ui/react-icons"
import {useFormQuestions} from "@/hooks/form/use-form-questions";
import {useDeleteQuestion} from "@/hooks/question/use-delete-question";
import {FormQuestionRead} from "@/types/generated";
import {toast} from "sonner";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import {useLayoutEffect} from "react";
import Link from "next/link";

export function NavFormQuestions() {
  const { isMobile } = useSidebar()
  const {formData, focusedQuestion, setFocusedQuestion} = useFormDetailPage()

  const {data, isLoading, isSuccess} = useFormQuestions(formData.form_id)
  const deleteFormQuestionMutation = useDeleteQuestion()

  const handleDeleteFormQuestion = (formQuestion: FormQuestionRead) => {
    deleteFormQuestionMutation.mutate(formQuestion.form_question_id, {
      onError: () => {
        toast.error("Form question delete Error", {
          description: `${formQuestion.title}' Delete Error.`
        })
      },
      onSuccess: () => {
        if (focusedQuestion?.form_question_id === formQuestion.form_question_id) {
          setFocusedQuestion(null)
        }
      }
    })
  }

  useLayoutEffect(() => {
    if (isSuccess && !!data?.length) {
      setFocusedQuestion(data[0])
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isSuccess])

  return (
    <SidebarGroup className="group-data-[collapsible=icon]:hidden">
      <SidebarGroupLabel>
        Questions
      </SidebarGroupLabel>
      <SidebarMenu>
        {(isSuccess && !data?.length) && (
          <SidebarMenuItem>
            <SidebarMenuButton asChild className="text-sidebar-foreground/70">
              <span>There is No Questions yet</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        )}

        {isLoading && (
          <SidebarMenuSkeleton className="w-full" />
        )}

        {isSuccess && data?.map((formQuestion) => (
          <SidebarMenuItem
            key={formQuestion.form_question_id}
          >
            <SidebarMenuButton
              asChild
              onClick={() => setFocusedQuestion(formQuestion)}
              className="cursor-pointer"
              isActive={formQuestion.form_question_id === focusedQuestion?.form_question_id}
            >
              <div title={formQuestion.title}>
                <span>{`${formQuestion.order}.`}</span>
                <span>{formQuestion.title}</span>
              </div>
            </SidebarMenuButton>

            <DropdownMenu>
              <DropdownMenuTrigger asChild>
                <SidebarMenuAction showOnHover>
                  {deleteFormQuestionMutation.isPending && (
                    <Loader2 className="animate-spin"/>
                  )}
                  <DotsHorizontalIcon />
                  <span className="sr-only">More</span>
                </SidebarMenuAction>
              </DropdownMenuTrigger>
              <DropdownMenuContent
                className="w-56 rounded-lg"
                side={isMobile ? "bottom" : "right"}
                align={isMobile ? "end" : "start"}
              >
                {/*<DropdownMenuSeparator />*/}
                {/*<DropdownMenuItem>*/}
                {/*  <Link className="text-muted-foreground" />*/}
                {/*  <span>Copy Link</span>*/}
                {/*</DropdownMenuItem>*/}
                <DropdownMenuItem>
                  <ArrowUpRight className="text-muted-foreground" />
                  <Link
                    href={`/forms/${formData.form_id}/questions/${formQuestion.form_question_id}`}
                    target="_blank"
                  >
                    Open in New Tab
                  </Link>
                </DropdownMenuItem>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  disabled={deleteFormQuestionMutation.isPending}
                  onClick={() => handleDeleteFormQuestion(formQuestion)}
                >
                  <Trash2 className="text-muted-foreground" />
                  <span>Delete</span>
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </SidebarMenuItem>
        ))}
      </SidebarMenu>
    </SidebarGroup>
  )
}
