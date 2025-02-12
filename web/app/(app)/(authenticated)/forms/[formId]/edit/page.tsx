"use client"

import { useForm } from "@/hooks/form/use-form"
import { useParams } from "next/navigation"
import LoaderFull from "@/components/loader-full";
import FormEdit from "../../../../../../components/pages/form-edit";

export default function FormDetailEditPage() {
  const params = useParams()
  const formId = params.formId as string
  const { data: formData, isLoading } = useForm(formId)

  if (isLoading || !formData) {
    return <LoaderFull />
  }

  return (
    <>
      <FormEdit formData={formData} />
    </>
  )
}