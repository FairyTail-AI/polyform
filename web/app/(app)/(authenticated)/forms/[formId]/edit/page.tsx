"use client"

import { useForm } from "@/hooks/form/use-form"
import { useParams } from "next/navigation"
import LoaderFull from "@/components/loader-full";
import FormDetailEdit from "@/components/pages/form-detail-edit";

export default function FormDetailEditPage() {
  const params = useParams()
  const formId = params.formId as string
  const { data: formData, isLoading } = useForm(formId)

  if (isLoading || !formData) {
    return <LoaderFull />
  }

  return (
    <>
      <FormDetailEdit formData={formData} />
    </>
  )
}