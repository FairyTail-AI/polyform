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
import {FormQuestionCreate, QuestionType} from "@/types/generated";
import {useCreateFormQuestion} from "@/hooks/form/use-create-form-question";
import QuestionTypeCard from "@/components/pages/form-detail/form-sidebar/question-type-card";
import {useDisclosure} from "@mantine/hooks";
import {
  TEXT_QUESTION_TYPE_MULTI_SELECT_CREATE_PAYLOAD,
  TEXT_QUESTION_TYPE_NUMBER_CREATE_PAYLOAD,
  TEXT_QUESTION_TYPE_SELECT_CREATE_PAYLOAD,
  TEXT_QUESTION_TYPE_TEXT_CREATE_PAYLOAD
} from "@/lib/question-types-helper";

export const QUESTION_TYPES_SELECT: {
  type: QuestionType;
  title: string;
  description: string;
  createPayload: FormQuestionCreate;
}[] = [
  {
    type: "text",
    title: "Text",
    description: "Any text without validation (ex. name)",
    createPayload: TEXT_QUESTION_TYPE_TEXT_CREATE_PAYLOAD,
  },
  {
    type: "number",
    title: "Number",
    description: "Any number only value",
    createPayload: TEXT_QUESTION_TYPE_NUMBER_CREATE_PAYLOAD,
  },
  {
    type: "select",
    title: "Select",
    description: "Single choice from options",
    createPayload: TEXT_QUESTION_TYPE_SELECT_CREATE_PAYLOAD,
  },
  {
    type: "multi_select",
    title: "Multi-Select",
    description: "Multiple choices from options",
    createPayload: TEXT_QUESTION_TYPE_MULTI_SELECT_CREATE_PAYLOAD,
  },
]

export default function DialogFormCreateQuestionButton() {
  const params = useParams()
  const formId = params.formId as string

  const [isOpen, { toggle, close }] = useDisclosure(false);

  const createFormQuestionMutation = useCreateFormQuestion(formId)
  const isFormLoading = createFormQuestionMutation.isPending;


  const handleCreateQuestion = (createPayload: FormQuestionCreate) => {
    createFormQuestionMutation.mutate(createPayload, {
      onError: (error) => {
        toast.error("Question Create Error", {
          description: error.response?.data.detail as string,
        })
      },
      onSuccess: () => {
        close()
      }
    })
  };

  return (
    <Dialog open={isOpen} onOpenChange={toggle}>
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
            <QuestionTypeCard
              key={qts.type}
              title={qts.title}
              description={qts.description}
              onClick={() => handleCreateQuestion(qts.createPayload)}
              disabled={isFormLoading}
            />
          ))}
        </div>

        <DialogFooter className="justify-end">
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
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}