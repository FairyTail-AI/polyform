'use client'

import {useParams} from "next/navigation";
import {useFormQuestionsBySlug} from "@/hooks/form/use-form-questions-by-slug";
import LoaderFull from "@/components/loader-full";
import PublishedFormQuestions from "@/components/pages/published-form-questions/published-form-questions";

export default function PublishedFormBySlugPage() {
  const params = useParams()
  const formSlug = params.formSlug as string
  const { data: formQuestionsData, isLoading } = useFormQuestionsBySlug(formSlug)

  if (isLoading || !formQuestionsData) {
    return <LoaderFull />
  }
  
  return <PublishedFormQuestions formQuestionsData={formQuestionsData} />
}