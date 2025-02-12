import {useFormDetailPage} from "@/context/form-detail-page-context";
import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from "@/components/ui/resizable";
import {cn} from "@/lib/utils";
import {Label} from "@/components/ui/label";

export default function FormQuestionBlockPreviewerView() {
  const {resizablePanelRef, formData, focusedQuestion} = useFormDetailPage()

  const formId = formData.form_id;

  return (
    <div className="group-data-[view=code]/block-view-wrapper:hidden md:h-[--height]">
      <div className="grid w-full gap-4">
        <ResizablePanelGroup direction="horizontal" className="relative z-10">
          <ResizablePanel
            ref={resizablePanelRef}
            className="relative aspect-[4/2.5] rounded-xl border bg-background md:aspect-auto"
            defaultSize={100}
            minSize={30}
          >
            {/*<Image*/}
            {/*  src={`/r/styles/${style}/${item.name}-light.png`}*/}
            {/*  alt={item.name}*/}
            {/*  data-block={item.name}*/}
            {/*  width={1440}*/}
            {/*  height={900}*/}
            {/*  className="object-cover dark:hidden md:hidden md:dark:hidden"*/}
            {/*/>*/}
            {/*<Image*/}
            {/*  src={`/r/styles/${style}/${item.name}-dark.png`}*/}
            {/*  alt={item.name}*/}
            {/*  data-block={item.name}*/}
            {/*  width={1440}*/}
            {/*  height={900}*/}
            {/*  className="hidden object-cover dark:block md:hidden md:dark:hidden"*/}
            {/*/>*/}
            {focusedQuestion?.form_question_id && (
              <iframe
                // key={`question-${focusedQuestion.form_question_id}-${Date.now()}`}
                src={`/forms/${formId}/questions/${focusedQuestion.form_question_id}`}
                // height={item.meta?.iframeHeight ?? 930}
                height={730}
                className={cn(
                  "relative z-20 hidden w-full bg-background md:block",
                  // "h-svh",
                  // "h-[calc(100svh - 100px)]",
                )}
              />
            )}
            {!focusedQuestion?.form_question_id && (
              <div className="w-full flex justify-center items-center py-20">
                <Label>
                  Click on question to preview it here
                </Label>
              </div>
            )}
          </ResizablePanel>
          <ResizableHandle
            className="relative hidden w-3 bg-transparent p-0 after:absolute after:right-0 after:top-1/2 after:h-8 after:w-[6px] after:-translate-y-1/2 after:translate-x-[-1px] after:rounded-full after:bg-border after:transition-all after:hover:h-10 md:block"/>
          <ResizablePanel defaultSize={0} minSize={0}/>
        </ResizablePanelGroup>
      </div>
    </div>
  )
}
