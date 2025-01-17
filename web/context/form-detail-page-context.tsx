import {createContext, Dispatch, SetStateAction, useContext, useRef, useState} from "react";
import {FormDetailRead, FormQuestionRead} from "@/types/generated";
import {ImperativePanelHandle} from "react-resizable-panels";
import {useFormQuestions} from "@/hooks/question/use-form-questions";

export type FormDetailPageContextValue = {
  formData: FormDetailRead;

  formQuestionsData: FormQuestionRead[] | undefined;
  isFormQuestionsDataLoading: boolean;
  isFormQuestionsDataSuccess: boolean;
  isFormQuestionsDataError: boolean;

  focusedQuestion: FormQuestionRead | null;
  setFocusedQuestion: Dispatch<SetStateAction<FormQuestionRead | null>>;

  resizablePanelRef: React.RefObject<ImperativePanelHandle> | null;
}

const FormQuestionPreviewerContext = createContext<FormDetailPageContextValue | null>(null)

export function useFormDetailPage() {
  const context = useContext(FormQuestionPreviewerContext)
  if (!context) {
    throw new Error("useFormDetailPage must be used within a FormDetailPageProvider.")
  }
  return context
}

export function FormDetailPageProvider({
  formData,
  children,
}: Pick<FormDetailPageContextValue, 'formData'> & {
  children: React.ReactNode
}) {
  const [focusedQuestion, setFocusedQuestion] = useState<FormQuestionRead | null>(null)
  const resizablePanelRef = useRef<ImperativePanelHandle>(null)

  const {
    data: formQuestionsData,
    isLoading: isFormQuestionsDataLoading,
    isSuccess: isFormQuestionsDataSuccess,
    isError: isFormQuestionsDataError,
  } = useFormQuestions(formData.form_id)

  const value = {
    formData,

    formQuestionsData,
    isFormQuestionsDataLoading,
    isFormQuestionsDataSuccess,
    isFormQuestionsDataError,

    focusedQuestion,
    setFocusedQuestion,

    resizablePanelRef
  }

  return (
    <FormQuestionPreviewerContext.Provider
      value={value}
    >
       {children}
    </FormQuestionPreviewerContext.Provider>
  )
}