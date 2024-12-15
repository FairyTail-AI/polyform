import {createContext, Dispatch, SetStateAction, useContext, useRef, useState} from "react";
import {FormDetailRead} from "@/types/generated";
import {ImperativePanelHandle} from "react-resizable-panels";

export type FormDetailPageContextValue = {
  formData: FormDetailRead;
  focusedQuestionId: string | null;
  setFocusedQuestionId: Dispatch<SetStateAction<string | null>>;
  resizablePanelRef: React.RefObject<ImperativePanelHandle> | null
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
  const [focusedQuestionId, setFocusedQuestionId] = useState<string | null>(null)
  const resizablePanelRef = useRef<ImperativePanelHandle>(null)

  const value = {
    formData,
    focusedQuestionId,
    setFocusedQuestionId,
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