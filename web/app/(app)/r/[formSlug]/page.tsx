'use client'

import {useParams} from "next/navigation";
import {usePublicFormQuestionsBySlug} from "@/hooks/public-form/use-public-form-questions-by-slug";
import LoaderFull from "@/components/loader-full";
import PublishedFormQuestions from "@/components/pages/published-form-questions/published-form-questions";

export default function PublishedFormBySlugPage() {
  const params = useParams()
  const formSlug = params.formSlug as string
  const { data: formQuestionsData, isLoading } = usePublicFormQuestionsBySlug(formSlug)

  if (isLoading || !formQuestionsData) {
    return <LoaderFull />
  }
  
  return (
    <PublishedFormQuestions
      formSlug={formSlug}
      formQuestionsData={formQuestionsData}
    />
  )
}