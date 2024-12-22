import {SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem} from "@/components/ui/sidebar";
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible";
import {ChevronRightIcon} from "@radix-ui/react-icons";
import {Label} from "@/components/ui/label";
import {SelectQuestionType} from "@/components/autocomplete/question-type-select";
import * as React from "react";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import {useForm} from "@mantine/form";
import {type OptionUpdate, type QuestionType, QuestionUpdate} from "@/types/generated";
import {useLayoutEffect} from "react";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import {Checkbox} from "@/components/ui/checkbox";
import {useUpdateQuestion} from "@/hooks/question/use-update-question";
import {toast} from "sonner";
import {useDebouncedCallback} from "@mantine/hooks";
import { isEqual } from 'lodash'

interface FormValues extends QuestionUpdate {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  order: number;
  is_required?: (boolean | null);
  settings?: Record<string, string>;
  options?: (Array<OptionUpdate> | null);
}

export function CollapseQuestionUpdate() {
  const {focusedQuestion} = useFormDetailPage()

  const updateQuestionMutation = useUpdateQuestion(focusedQuestion?.question_id)

  const initialValues: FormValues = {
    type: "text",
    title: "Title",
    placeholder: "Placeholder",
    help_text: "Help text",
    order: 1,
    is_required: true,
    settings: {},
    options: null,
  }

  const form = useForm<FormValues>({
    initialValues,
    onValuesChange: (values, previous) => {
      if (!isEqual(values, previous)) {
        handleSubmit(values)
      }
    }
  })

  useLayoutEffect(() => {
    if (focusedQuestion) {
      form.setFieldValue("type", focusedQuestion.type)
      form.setFieldValue("title", focusedQuestion.title)
      form.setFieldValue("placeholder", focusedQuestion.placeholder)
      form.setFieldValue("help_text", focusedQuestion.help_text)
      form.setFieldValue("order", focusedQuestion.order)
      form.setFieldValue("is_required", focusedQuestion.is_required)
      form.setFieldValue("settings", focusedQuestion.settings)
      // form.setFieldValue("options", focusedQuestion?.options || null)
    }
  }, [focusedQuestion])

  const handleSubmit = useDebouncedCallback((formValues: FormValues) => {
    updateQuestionMutation.mutate(formValues, {
      onError: (e) => {
        toast.error("Error to update question", {
          description: e.response?.data.detail as string,
        })
      }
    })
  }, 1000)

  return (
    <Collapsible
      defaultOpen
      className="group/collapsible"
    >
      <SidebarGroupLabel
        asChild
        className="group/label w-full text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <CollapsibleTrigger>
          Question
          {" "}
          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
        </CollapsibleTrigger>
      </SidebarGroupLabel>
      <CollapsibleContent>
        {focusedQuestion && (
          <SidebarGroupContent>
            <SidebarMenu className="my-4 gap-4">
              <SidebarMenuItem className="px-2 space-y-4">

                <div className="grid items-center gap-1.5">
                  <Label>
                    Type
                  </Label>
                  <SelectQuestionType
                    value={form.values.type}
                    onValueChange={v => form.setFieldValue("type", v as QuestionType)}
                  />
                </div>

                <div className="grid items-center gap-1.5">
                  <Label>
                    Title
                  </Label>
                  <Input
                    {...form.getInputProps("title")}
                  />
                </div>

                <div className="grid items-center gap-1.5">
                  <Label>
                    Placeholder
                  </Label>
                  <Input
                    {...form.getInputProps("placeholder")}
                  />
                </div>

                <div className="grid items-center gap-1.5">
                  <Label>
                    Help Text
                  </Label>
                  <Textarea
                    {...form.getInputProps("help_text")}
                  />
                </div>
                <div className="flex items-center gap-2">
                  <Checkbox
                    id="is_required"
                    title="Is Required"
                    checked={!!form.values.is_required}
                    onCheckedChange={form.getInputProps("is_required", {type: "checkbox"}).onChange}
                  />
                  <Label htmlFor="is_required" className="cursor-pointer">
                    Is Response required
                  </Label>
                </div>

              </SidebarMenuItem>
              {/*<SidebarMenuItem>*/}
              {/*  <div className="px-2 grid items-center gap-1.5">*/}
              {/*    <Label htmlFor="title">*/}
              {/*      Title*/}
              {/*    </Label>*/}
              {/*    <Input id="title" value={questionData.title} />*/}
              {/*  </div>*/}
              {/*</SidebarMenuItem>*/}
              {/*<SidebarMenuItem>*/}
              {/*  <div className="px-2 grid items-center gap-1.5">*/}
              {/*    <Label htmlFor="Placeholder">*/}
              {/*      Placeholder*/}
              {/*    </Label>*/}
              {/*    <Input id="Placeholder" defaultValue="Placeholder" />*/}
              {/*  </div>*/}
              {/*</SidebarMenuItem>*/}
              {/*<SidebarMenuItem>*/}
              {/*  <div className="px-2 grid items-center gap-1.5">*/}
              {/*    <Label htmlFor="Description">*/}
              {/*      Description*/}
              {/*    </Label>*/}
              {/*    <Input id="Description" value={questionData.description || undefined} />*/}
              {/*  </div>*/}
              {/*</SidebarMenuItem>*/}
            </SidebarMenu>
          </SidebarGroupContent>
        )}

      </CollapsibleContent>
    </Collapsible>
  )
}
