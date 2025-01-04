import {SidebarGroup, SidebarSeparator} from "@/components/ui/sidebar";
import {
  CollapseQuestionGeneralUpdate
} from "@/components/pages/form-detail-edit/form-sidebar/sidebar-group-question/collapse-question-general-update";
import * as React from "react";
import {OptionUpdate, QuestionRead, QuestionType, QuestionUpdate} from "@/types/generated";
import {useUpdateQuestion} from "@/hooks/question/use-update-question";
import {useForm} from "@mantine/form";
import {isEqual} from "lodash";
import {useDebouncedCallback} from "@mantine/hooks";
import {toast} from "sonner";
import {
  CollapseQuestionOptionsUpdate
} from "@/components/pages/form-detail-edit/form-sidebar/sidebar-group-question/collapse-question-options-update";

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

interface SidebarGroupQuestionProps {
  focusedQuestion: QuestionRead;
}

export function SidebarGroupQuestion({focusedQuestion}: SidebarGroupQuestionProps) {
  const updateQuestionMutation = useUpdateQuestion(focusedQuestion.question_id)

  const initialValues: FormValues = {
    type: focusedQuestion.type,
    title: focusedQuestion.title,
    placeholder: focusedQuestion.placeholder,
    help_text: focusedQuestion.help_text,
    order: focusedQuestion.order,
    is_required: focusedQuestion.is_required,
    settings: focusedQuestion.settings,
    options: focusedQuestion.options,
  }

  const form = useForm<FormValues>({
    initialValues,
    onValuesChange: (values, previous) => {
      if (!isEqual(values, previous)) {
        handleUpdateQuestion(values)
      }
    }
  })

  const questionTypesWithOptions: Array<QuestionType> = ["select", "multi_select"]
  const isOptionsSectionVisible = questionTypesWithOptions.includes(form.values.type)

  const handleUpdateQuestion = useDebouncedCallback((formValues: FormValues) => {
    updateQuestionMutation.mutate(formValues, {
      onError: (e) => {
        toast.error("Error to update question", {
          description: e.response?.data.detail as string,
        })
      }
    })
  }, 700)

  return (
    <>
      <SidebarSeparator className="mx-0" />

      <SidebarGroup  className="py-0">
        <CollapseQuestionGeneralUpdate
          form={form}
        />
      </SidebarGroup>

      <SidebarSeparator className="mx-0" />

      {isOptionsSectionVisible && (
        <SidebarGroup  className="py-0">
          <CollapseQuestionOptionsUpdate
            form={form}
          />
        </SidebarGroup>
      )}

      {/*<SidebarGroup  className="py-0">*/}
      {/*  <CollapseQuestionUpdate*/}
      {/*    key={focusedQuestion.question_id}*/}
      {/*    questionData={focusedQuestion}*/}
      {/*  />*/}
      {/*</SidebarGroup>*/}
    </>
  )
}