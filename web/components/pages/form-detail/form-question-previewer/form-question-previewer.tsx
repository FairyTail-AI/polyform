import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {Separator} from "@/components/ui/separator";
import {ToggleGroup, ToggleGroupItem} from "@/components/ui/toggle-group";
import {Fullscreen, Monitor, Share2, Smartphone, Tablet} from "lucide-react";
import {ResizableHandle, ResizablePanel, ResizablePanelGroup} from "@/components/ui/resizable";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import {cn} from "@/lib/utils";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import {Label} from "@/components/ui/label";

function FormQuestionBlockPreviewerView() {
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
            {focusedQuestion?.question_id && (
              <iframe
                // key={`question-${focusedQuestion.question_id}-${Date.now()}`}
                src={`/forms/${formId}/questions/${focusedQuestion.question_id}`}
                // height={item.meta?.iframeHeight ?? 930}
                height={730}
                className={cn(
                  "relative z-20 hidden w-full bg-background md:block",
                  // "h-svh",
                  // "h-[calc(100svh - 100px)]",
                )}
              />
            )}
            {!focusedQuestion?.question_id && (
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


function FormQuestionPreviewerToolbar() {
  const {resizablePanelRef, formData, focusedQuestion} = useFormDetailPage()

  const formId = formData.form_id;

  return (
    <div className="flex w-full items-center gap-2 md:pr-[14px]">
      <Tabs
        defaultValue="content"
        // onValueChange={(value) => setView(value as "preview" | "code")}
        className="hidden lg:flex"
      >
        <TabsList className="h-7 items-center rounded-md p-0 px-[calc(theme(spacing.1)_-_2px)] py-[theme(spacing.1)]">
          <TabsTrigger
            value="content"
            className="h-[1.45rem] rounded-sm px-2 text-xs"
          >
            Content
          </TabsTrigger>
          <TabsTrigger
            disabled
            value="logic"
            className="h-[1.45rem] rounded-sm px-2 text-xs"
          >
            Logic
          </TabsTrigger>
          <TabsTrigger
            disabled
            value="settings"
            className="h-[1.45rem] rounded-sm px-2 text-xs"
          >
            Settings
          </TabsTrigger>
        </TabsList>
      </Tabs>
      {/*<Separator orientation="vertical" className="mx-2 hidden h-4 lg:flex"/>*/}
      {/*<a*/}
      {/*  href={`#`}*/}
      {/*  className="text-sm font-medium underline-offset-2 hover:underline"*/}
      {/*>*/}
      {/*  Hello*/}
      {/*</a>*/}
      <div className="ml-auto hidden items-center gap-2 md:flex">
        <div className="hidden h-7 items-center gap-1.5 rounded-md border p-[2px] shadow-none lg:flex">
          <ToggleGroup
            type="single"
            defaultValue="100"
            onValueChange={(value) => {
              if (resizablePanelRef?.current) {
                resizablePanelRef.current.resize(parseInt(value))
              }
            }}
          >
            <ToggleGroupItem
              value="100"
              className="h-[22px] w-[22px] min-w-0 rounded-sm p-0"
              title="Desktop"
            >
              <Monitor className="h-3.5 w-3.5"/>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="60"
              className="h-[22px] w-[22px] min-w-0 rounded-sm p-0"
              title="Tablet"
            >
              <Tablet className="h-3.5 w-3.5"/>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="30"
              className="h-[22px] w-[22px] min-w-0 rounded-sm p-0"
              title="Mobile"
            >
              <Smartphone className="h-3.5 w-3.5"/>
            </ToggleGroupItem>
            <Separator orientation="vertical" className="h-4"/>
            {focusedQuestion?.question_id && (
              <Button
                size="icon"
                variant="ghost"
                className="h-[22px] w-[22px] rounded-sm p-0"
                asChild
                title="Open in New Tab"
              >
                <Link href={`/forms/${formId}/questions/${focusedQuestion.question_id}`} target="_blank">
                  <span className="sr-only">Open in New Tab</span>
                  <Fullscreen className="h-3.5 w-3.5"/>
                </Link>
              </Button>
            )}
          </ToggleGroup>
        </div>
        <Separator orientation="vertical" className="mx-1 hidden h-4 md:flex"/>
        <div className="flex h-7 items-center gap-1 rounded-md border p-[2px]">
          <Button
            variant="ghost"
            className="hidden h-[22px] w-auto gap-1 rounded-sm px-2 md:flex lg:w-auto"
            size="sm"
            // onClick={() => {
            //   copyToClipboard(`npx shadcn@latest add ${item.name}`)
            // }}
          >
            <Share2 />
            Publish
            {/*{isCopied ? <Check/> : <Terminal/>}*/}
            {/*<span className="hidden lg:inline">npx shadcn add {item.name}</span>*/}
          </Button>
        </div>
        {/*<Separator orientation="vertical" className="mx-1 hidden h-4 xl:flex"/>*/}
        {/*<V0Button*/}
        {/*  className="hidden shadow-none sm:flex"*/}
        {/*  id={`v0-button-${item.name}`}*/}
        {/*  name={`${item.name}`}*/}
        {/*/>*/}
      </div>
    </div>
  )
}

export function FormQuestionPreviewerWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      // id={item.name}
      // data-view={view}
      className={cn(
        "group/block-view-wrapper flex min-w-0 flex-col items-stretch gap-4"
      )}
      style={
        {
          // "--height": item.meta?.iframeHeight ?? "930px",
          // "--height": "930px",
          // "--height:"
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}

function FormQuestionPreviewer() {
  return (
    <FormQuestionPreviewerWrapper>
      <FormQuestionPreviewerToolbar/>
      <FormQuestionBlockPreviewerView/>
    </FormQuestionPreviewerWrapper>
  )
}

export {FormQuestionPreviewer}