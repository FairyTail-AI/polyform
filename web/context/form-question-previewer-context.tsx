import {ImperativePanelHandle} from "react-resizable-panels";
import {createContext, useContext, useRef} from "react";

export type FormQuestionPreviewerContextValue = {
  formId: string;
  questionId: string;
  resizablePanelRef: React.RefObject<ImperativePanelHandle> | null
}

const FormQuestionPreviewerContext = createContext<FormQuestionPreviewerContextValue | null>(null)

export function useFormQuestionPreviewer() {
  const context = useContext(FormQuestionPreviewerContext)
  if (!context) {
    throw new Error("useBlockViewer must be used within a BlockViewerProvider.")
  }
  return context
}

export function FormQuestionPreviewerProvider({
  formId,
  questionId,
  children,
}: Pick<FormQuestionPreviewerContextValue, 'formId' | 'questionId'> & {
  children: React.ReactNode
}) {
  const resizablePanelRef = useRef<ImperativePanelHandle>(null)

  return (
    <FormQuestionPreviewerContext.Provider
      value={{
        resizablePanelRef,
        formId,
        questionId,
      }}
    >
      <div
        // id={item.name}
        // data-view={view}
        className="group/block-view-wrapper flex min-w-0 flex-col items-stretch gap-4"
        style={
          {
            // "--height": item.meta?.iframeHeight ?? "930px",
            "--height": "930px",
          } as React.CSSProperties
        }
      >
        {children}
      </div>
    </FormQuestionPreviewerContext.Provider>
  )
}