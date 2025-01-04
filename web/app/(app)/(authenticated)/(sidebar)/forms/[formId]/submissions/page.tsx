'use client'

import {useParams} from "next/navigation";
import {useForm} from "@/hooks/form/use-form";
import LoaderFull from "@/components/loader-full";
import FormDetail from "@/components/pages/form-detail";

export default function FormDetailSubmissionsPage() {
  const params = useParams()
  const formId = params.formId as string
  const { data: formData, isLoading } = useForm(formId)

  if (isLoading || !formData) {
    return <LoaderFull />
  }

  return <FormDetail
    formData={formData}
    defaultTabValue="submissions"
  />
}