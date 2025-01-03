"use client"

import * as React from "react"
import {QuestionRead} from "@/types/generated"
import FormQuestionDetailHeader
  from "@/components/pages/form-question-detail/form-question-detail-header";
import {
  FormQuestionNumberInput,
  FormQuestionTextInput,
  FormQuestionOneSelect,
  FormQuestionMeasurement,
} from "@/components/form-question-input";
import FormQuestionDetailFooter from "@/components/pages/form-question-detail/form-question-detail-footer";
import FormQuestionDetailTitle from "@/components/pages/form-question-detail/form-question-detail-title";
import FormQuestionMultiSelect from "@/components/form-question-input/form-question-multi-select";

interface FormDetailPageProps {
  formQuestionData: QuestionRead
}

export default function QuestionDetailPage({ formQuestionData }: FormDetailPageProps) {


  return (
    <section className="relative min-h-svh">
      <FormQuestionDetailHeader />

      <div className="container mx-auto px-4 pb-24">

        <div
          className="max-w-[552px] flex flex-col mx-auto"
        >
          <FormQuestionDetailTitle question={formQuestionData} />

          <div className="my-10	w-full">
            {formQuestionData.type === "text" && (
              <FormQuestionTextInput question={formQuestionData} />
            )}
            {formQuestionData.type === "number" && (
              <FormQuestionNumberInput question={formQuestionData} />
            )}
            {formQuestionData.type === "select" && (
              <FormQuestionOneSelect question={formQuestionData} />
            )}
            {formQuestionData.type === "multi_select" && (
              <FormQuestionMultiSelect question={formQuestionData} />
            )}
            {formQuestionData.type === "measurement" && (
              <FormQuestionMeasurement question={formQuestionData} />
            )}

          </div>
        </div>

      </div>

      <FormQuestionDetailFooter/>
    </section>
  )
}