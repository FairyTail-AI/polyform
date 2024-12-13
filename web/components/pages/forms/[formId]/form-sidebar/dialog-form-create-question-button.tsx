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
import {useCreateForm} from "@/hooks/form/use-create-form";
import {useRouter} from "next/navigation";
import {toast} from "sonner";
import {Card, CardDescription, CardHeader, CardTitle} from "@/components/ui/card";

interface QuestionTypeCardProps {
  type: string;
  title: string;
  description: string;
  onClick: () => void;
}

const QuestionTypeCard = ({type, title, description, onClick}: QuestionTypeCardProps) => {
  return (
    <Card
      className="hover:cursor-pointer"
      onClick={onClick}
    >
      <CardHeader>
        <CardTitle>{title}</CardTitle>
        <CardDescription>{description}</CardDescription>
      </CardHeader>
    </Card>
  )
}

const QUESTION_TYPES_SELECT: Omit<QuestionTypeCardProps, 'onClick'>[] = [
  {
    type: "text",
    title: "Text",
    description: "Any text without validation (ex. name)"
  },
  {
    type: "number",
    title: "Number",
    description: "Any number only value (ex. amount of monthly income)"
  },
  {
    type: "measurement",
    title: "Measurement",
    description: "Measurable values (ex. kg, inch, yard, km)"
  },
  {
    type: "boolean",
    title: "Boolean",
    description: "Yes or No"
  },
  {
    type: "select",
    title: "Select",
    description: "One select out of multiple options"
  },
  {
    type: "multi_select",
    title: "Multi-Select",
    description: "Multiple selects out of multiple options"
  },
]

export default function DialogFormCreateQuestionButton() {
  const router = useRouter()
  const createMutation = useCreateForm()

  const isFormLoading = createMutation.isPending;

  const handleCreateQuestion = (questionType: string) => {
    createMutation.mutate({}, {
      onError: (error) => {
        toast.error("Form Create Error", {
          description: error.response?.data.detail as string,
        })
      },
      onSuccess: (res) => {
        router.push(`/forms/${res.form_id}`)
      },
    })
  };

  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button className="w-full">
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
              type={qts.type}
              title={qts.title}
              description={qts.description}
              onClick={() => handleCreateQuestion(qts.type)}
            />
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