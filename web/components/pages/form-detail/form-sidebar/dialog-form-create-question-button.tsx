'use client'

import {
  Dialog, DialogClose,
  DialogContent, DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
  DialogTrigger
} from "@/components/ui/dialog";
import {Loader2, Plus} from "lucide-react";
import {Button} from "@/components/ui/button";
import {useParams} from "next/navigation";
import {toast} from "sonner";
import {QuestionType} from "@/types/generated";
import {useCreateFormQuestion} from "@/hooks/form/use-create-form-question";
import QuestionTypeCard from "@/components/pages/form-detail/form-sidebar/question-type-card";



export const QUESTION_TYPES_SELECT: {
  type: QuestionType;
  title: string;
  description: string;
  descriptionToApply: string | null;
}[] = [
  {
    type: "text",
    title: "Text",
    description: "Any text without validation (ex. name)",
    descriptionToApply: null,
  },
  {
    type: "number",
    title: "Number",
    description: "Any number only value",
    descriptionToApply: "",
  },
  {
    type: "measurement",
    title: "Measurement",
    description: "Measurable values (ex. kg, inch, yard, km)",
    descriptionToApply: "",
  },
  {
    type: "boolean",
    title: "Boolean",
    description: "Yes or No",
    descriptionToApply: "",
  },
  {
    type: "select",
    title: "Select",
    description: "One select out of multiple options",
    descriptionToApply: "",
  },
  {
    type: "multi_select",
    title: "Multi-Select",
    description: "Multiple selects out of multiple options",
    descriptionToApply: "Choose all that apply",
  },
]

export default function DialogFormCreateQuestionButton() {
  const params = useParams()
  const formId = params.formId as string

  const createFormQuestionMutation = useCreateFormQuestion(formId)
  const isFormLoading = createFormQuestionMutation.isPending;

  const handleCreateQuestion = (
    type: QuestionType,
    title: string,
    description: string,
  ) => {
    createFormQuestionMutation.mutate({
      type: type,
      title: `Your awesome ${title}`,
      help_text: description,
    }, {
      onError: (error) => {
        toast.error("Form Create Error", {
          description: error.response?.data.detail as string,
        })
      },
      onSuccess: () => {
        toast("Question has been successfully created")
      },
    })
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full" disabled={isFormLoading}>
          {isFormLoading && <Loader2 className="animate-spin"/>}
          <Plus/>
          Add Question
        </Button>
      </DialogTrigger>
      <DialogContent className="sm:max-w-2xl">
        <DialogHeader>
          <DialogTitle>Add New Question</DialogTitle>
          <DialogDescription>
            Select New Question Type from the list of options
          </DialogDescription>
        </DialogHeader>

        <div className="grid grid-cols-2 gap-4 py-4">
          {QUESTION_TYPES_SELECT.map(qts => (
            <DialogTrigger key={qts.type}>
              <QuestionTypeCard
                type={qts.type}
                title={qts.title}
                description={qts.description}
                onClick={handleCreateQuestion}
              />
            </DialogTrigger>
          ))}
        </div>

        <DialogFooter className="justify-end">
          <DialogClose asChild disabled={isFormLoading}>
            <Button
              type="button"
              variant="secondary"
              disabled={isFormLoading}
            >
              {isFormLoading && (
                <Loader2 className="animate-spin"/>
              )}
              Close
            </Button>
          </DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}