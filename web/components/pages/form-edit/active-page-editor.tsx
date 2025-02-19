import * as React from "react";
import BlocksBuilder, {Form, FormQuestion, QuestionType} from "@/components/pages/form-edit/blocks-builder";
import {Button} from "@/components/ui/button";
import {PlusCircle} from "lucide-react";
import {useState} from "react";
import {cn} from "@/lib/utils";

export const ActivePageEditor = () => {

  const [form, setForm] = useState<Form>({
    form_id: crypto.randomUUID(),
    title: 'Untitled Form',
    slug: '',
    created_by_id: '',
    questions: [],
    is_published_sharable: false
  });

  const addQuestion = () => {
    const newQuestion: FormQuestion = {
      form_question_id: crypto.randomUUID(),
      type: QuestionType.TEXT,
      title: 'New Question',
      order: form.questions.length,
      is_required: false,
      settings: {},
      form_id: form.form_id,
      options: []
    };

    setForm({
      ...form,
      questions: [...form.questions, newQuestion]
    });
  };


  return (
    <div className="flex flex-1 flex-col gap-4 p-4">
      <div className="">
        <Button
          onClick={addQuestion}
          className="w-full"
          variant="outline"
        >
          <PlusCircle className="mr-2 h-4 w-4"/>
          Add Question
        </Button>
      </div>

      <div
        id="canvas"
        className={cn(
          "flex justify-center items-center w-full h-full",
          "rounded-md shadow-lg border"
        )}
      >
        <BlocksBuilder form={form} setForm={setForm} />
      </div>
    </div>
  )
}