"use client"

import * as React from "react"
import {FormQuestionRead} from "@/types/generated"
import FormQuestionDetailHeader
  from "@/components/pages/form-question-detail/form-question-detail-header";
import {
  FormQuestionNumberInput,
  FormQuestionTextInput,
  FormQuestionOneSelect,
  FormQuestionMultiSelect,
} from "@/components/form-question-input";
import FormQuestionDetailFooter from "@/components/pages/form-question-detail/form-question-detail-footer";
import FormQuestionDetailTitle from "@/components/pages/form-question-detail/form-question-detail-title";
import { motion } from "framer-motion";

interface FormDetailPageProps {
  formQuestionData: FormQuestionRead
}

export default function QuestionDetailPage({ formQuestionData }: FormDetailPageProps) {
  return (
    <section className="relative">
      <FormQuestionDetailHeader readonly />

      <motion.div
        key={formQuestionData.question_id}
        initial={{ opacity: 0.0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        transition={{
          delay: 0.2,
          duration: 0.2,
          ease: "easeInOut",
        }}
        className="container mx-auto px-4 pb-24"
      >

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
          </div>
        </div>

      </motion.div>

      <FormQuestionDetailFooter question={formQuestionData} readonly />
    </section>
  )
}