"use client"

import { useParams } from "next/navigation"
import LoaderFull from "@/components/loader-full";
import FormQuestionDetailPage from "@/components/pages/forms/[formId]/form-question-detail/form-question-detail-page";
import {useFormQuestion} from "@/hooks/form/use-form-question";

export default function FormQuestionDetailRoute() {
  const params = useParams()
  const formId = params.formId as string
  const questionId = params.questionId as string

  const { data: form, isLoading } = useFormQuestion(formId, questionId)

  if (isLoading || !form) {
    return <LoaderFull />
  }

  return <FormQuestionDetailPage formQuestionData={form} />
}