import * as React from "react";
import {SidebarGroup, SidebarSeparator} from "@/components/ui/sidebar";
import {
  CollapseQuestionGeneralUpdate
} from "@/components/pages/form-detail-edit/form-sidebar/sidebar-group-question/collapse-question-general-update";
import {
  CollapseQuestionOptionsUpdate
} from "@/components/pages/form-detail-edit/form-sidebar/sidebar-group-question/collapse-question-options-update";
import {FormQuestionUpdate, FormQuestionOptionUpdate, FormQuestionRead, QuestionType} from "@/types/generated";
import {useUpdateQuestion} from "@/hooks/question/use-update-question";
import {useForm} from "@mantine/form";
import {isEqual} from "lodash";
import {useDebouncedCallback} from "@mantine/hooks";
import {toast} from "sonner";

interface FormValues extends FormQuestionUpdate {
  type: QuestionType;
  title?: (string | null);
  placeholder?: (string | null);
  help_text?: (string | null);
  is_required?: (boolean | null);
  settings?: Record<string, string>;
  order: number;
  form_question_id: string;
  options?: (Array<FormQuestionOptionUpdate> | null);
}

interface SidebarGroupQuestionProps {
  focusedQuestion: FormQuestionRead;
}

export function SidebarGroupQuestion({focusedQuestion}: SidebarGroupQuestionProps) {
  const updateQuestionMutation = useUpdateQuestion(focusedQuestion.form_question_id)

  const initialValues: FormValues = {
    form_question_id: focusedQuestion.form_question_id,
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
      {/*    key={focusedQuestion.form_question_id}*/}
      {/*    questionData={focusedQuestion}*/}
      {/*  />*/}
      {/*</SidebarGroup>*/}
    </>
  )
}