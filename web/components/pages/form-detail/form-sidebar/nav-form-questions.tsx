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
import {useDeleteFormQuestion} from "@/hooks/form/use-delete-form-question";
import {QuestionRead} from "@/types/generated";
import {toast} from "sonner";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import {useLayoutEffect} from "react";
import Link from "next/link";

export function NavFormQuestions() {
  const { isMobile } = useSidebar()
  const {formData, focusedQuestion, setFocusedQuestion} = useFormDetailPage()

  const {data, isLoading, isSuccess} = useFormQuestions(formData.form_id)
  const deleteFormQuestionMutation = useDeleteFormQuestion(formData.form_id)

  const handleDeleteFormQuestion = (formQuestion: QuestionRead) => {
    deleteFormQuestionMutation.mutate(formQuestion.question_id, {
      onError: () => {
        toast.error("Form question delete Error", {
          description: `${formQuestion.title}' Delete Error.`
        })
      },
      onSuccess: () => {
        if (focusedQuestion?.question_id === formQuestion.question_id) {
          setFocusedQuestion(null)
        }
      }
    })
  }

  useLayoutEffect(() => {
    if (isSuccess && !!data?.length) {
      setFocusedQuestion(data[0])
    }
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
            key={formQuestion.question_id}
          >
            <SidebarMenuButton
              asChild
              onClick={() => setFocusedQuestion(formQuestion)}
              className="cursor-pointer"
              isActive={formQuestion.question_id === focusedQuestion?.question_id}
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
                    href={`/forms/${formData.form_id}/questions/${formQuestion.question_id}`}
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
        {/*<SidebarMenuItem>*/}
        {/*  <SidebarMenuButton className="text-sidebar-foreground/70" asChild>*/}
        {/*    <DialogFormCreateQuestionButton />*/}
        {/*  </SidebarMenuButton>*/}

        {/*  /!*<SidebarMenuButton className="text-sidebar-foreground/70">*!/*/}
        {/*  /!*  <PlusIcon />*!/*/}
        {/*  /!*  <span>Add Question</span>*!/*/}
        {/*  /!*</SidebarMenuButton>*!/*/}
        {/*</SidebarMenuItem>*/}

      </SidebarMenu>
    </SidebarGroup>
  )
}
