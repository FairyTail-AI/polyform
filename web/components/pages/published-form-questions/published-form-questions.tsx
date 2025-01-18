import {PublicFormQuestionRead} from "@/types/generated";
import {useSearchParams} from "next/navigation";
import FormQuestionDetailHeader from "@/components/pages/form-question-detail/form-question-detail-header";
import FormQuestionDetailTitle from "@/components/pages/form-question-detail/form-question-detail-title";
import {
  FormQuestionMultiSelect,
  FormQuestionNumberInput,
  FormQuestionOneSelect,
  FormQuestionTextInput
} from "@/components/form-question-input";
import FormQuestionDetailFooter from "@/components/pages/form-question-detail/form-question-detail-footer";
import * as React from "react";
import {useMemo} from "react";

interface PublishedFormQuestionsProps {
  formQuestionsData: PublicFormQuestionRead[]
}

export default function PublishedFormQuestions({formQuestionsData}: PublishedFormQuestionsProps) {
  const searchParams = useSearchParams()
  const activeQuestionId = searchParams.get('q')

  const activeQuestionData = useMemo(() => {
    if (activeQuestionId) {
      return formQuestionsData.find(q => q.public_form_question_id === activeQuestionId)
    }

    return formQuestionsData[0]
  }, [formQuestionsData, activeQuestionId])

  return (
    <section className="relative min-h-svh">
      {activeQuestionData && (
        <>
          <FormQuestionDetailHeader/>

          <div className="container mx-auto px-4 pb-24">
            <div
              className="max-w-[552px] flex flex-col mx-auto"
            >
              <FormQuestionDetailTitle question={activeQuestionData}/>

              <div className="my-10	w-full">
                {activeQuestionData.type === "text" && (
                  <FormQuestionTextInput question={activeQuestionData} useStoreValue />
                )}
                {activeQuestionData.type === "number" && (
                  <FormQuestionNumberInput question={activeQuestionData} useStoreValue />
                )}
                {activeQuestionData.type === "select" && (
                  <FormQuestionOneSelect question={activeQuestionData} useStoreValue />
                )}
                {activeQuestionData.type === "multi_select" && (
                  <FormQuestionMultiSelect question={activeQuestionData} useStoreValue />
                )}
              </div>
            </div>
          </div>

          <FormQuestionDetailFooter question={activeQuestionData} />
        </>
      )}
    </section>
  )
}