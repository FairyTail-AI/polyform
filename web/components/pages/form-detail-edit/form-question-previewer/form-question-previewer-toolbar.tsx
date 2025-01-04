import {useFormDetailPage} from "@/context/form-detail-page-context";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";
import {ToggleGroup, ToggleGroupItem} from "@/components/ui/toggle-group";
import {Fullscreen, Loader2, Monitor, Share2, Smartphone, Tablet} from "lucide-react";
import {Separator} from "@/components/ui/separator";
import {Button} from "@/components/ui/button";
import Link from "next/link";
import {usePublishForm} from "@/hooks/form/use-publish-form";
import {toast} from "sonner";

export default function FormQuestionPreviewerToolbar() {
  const {resizablePanelRef, formData, focusedQuestion} = useFormDetailPage()

  const formId = formData.form_id;

  const publishFormMutation = usePublishForm(formId);

  const handlePublishForm = () => {
    publishFormMutation.mutate(null, {
      onError: (e) => {
        toast.error("Error to publish form", {
          description: e.response?.data.detail as string,
        })
      },
    });
  }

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
              value="90"
              className="h-[22px] w-[22px] min-w-0 rounded-sm p-0"
              title="Tablet"
            >
              <Tablet className="h-3.5 w-3.5"/>
            </ToggleGroupItem>
            <ToggleGroupItem
              value="50"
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
            onClick={handlePublishForm}
            // onClick={() => {
            //   copyToClipboard(`npx shadcn@latest add ${item.name}`)
            // }}
          >
            {
              publishFormMutation.isPending
              ? <Loader2 className="animate-spin"/>
              : <Share2 />
            }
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
