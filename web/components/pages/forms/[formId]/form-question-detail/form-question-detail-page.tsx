"use client"

import * as React from "react"
import {FormQuestionRead} from "@/types/generated"

interface FormDetailPageProps {
  formQuestionData: FormQuestionRead
}

export default function FormQuestionDetailPage({ formQuestionData }: FormDetailPageProps) {

  return (
    <>
      {formQuestionData.title}
    </>
  )
}