"use client"

import { useParams } from "next/navigation"
import LoaderFull from "@/components/loader-full";
import QuestionDetailPage from "@/components/pages/form-question-detail/question-detail-page";
import {useQuestion} from "@/hooks/question/use-question";

export default function FormQuestionDetailRoute() {
  const params = useParams()
  const questionId = params.questionId as string

  const { data: form, isLoading } = useQuestion(questionId)

  if (isLoading || !form) {
    return <LoaderFull />
  }

  return <QuestionDetailPage formQuestionData={form} />
}