"use client"

import { useForm } from "@/hooks/form/use-form"
import { useParams } from "next/navigation"
import LoaderFull from "@/components/loader-full";
import FormDetailPage from "@/components/pages/forms/[formId]/form-detail-page";

export default function FormDetailRoute() {
  const params = useParams()
  const formId = params.formId as string
  const { data: formData, isLoading } = useForm(formId)

  if (isLoading || !formData) {
    return <LoaderFull />
  }

  return <FormDetailPage formData={formData} />
}