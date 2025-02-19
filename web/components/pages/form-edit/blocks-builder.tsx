// types/form.ts

import {cn} from "@/lib/utils";

export type UUID = string;

export enum QuestionType {
  TEXT = "text",
  NUMBER = "number",
  SELECT = "select",
  MULTI_SELECT = "multi_select",
}

export interface FormQuestionOption {
  form_question_option_id: UUID;
  label: string;
  image_url?: string | null;
  order: number;
  question_id: UUID;
}

export interface FormQuestion {
  form_question_id: UUID;
  type: QuestionType;
  title: string;
  placeholder?: string;
  help_text?: string;
  order: number;
  is_required: boolean;
  settings: Record<string, any>;
  form_id: UUID;
  options: FormQuestionOption[];
}

export interface Form {
  form_id: UUID;
  title: string;
  slug: string;
  created_by_id: UUID;
  questions: FormQuestion[];
  public_form_id?: UUID;
  published_slug?: string;
  is_published_sharable: boolean;
}

// Public form types
export interface PublicFormQuestionOption {
  public_form_question_option_id: UUID;
  label: string;
  image_url?: string | null;
  order: number;
  question_id: UUID;
  selected_answers: FormSubmissionAnswer[];
}

export interface PublicFormQuestion {
  public_form_question_id: UUID;
  type: QuestionType;
  title: string;
  placeholder?: string;
  help_text?: string;
  order: number;
  is_required: boolean;
  settings: Record<string, any>;
  form_id: UUID;
  options: PublicFormQuestionOption[];
}

export interface PublicForm {
  public_form_id: UUID;
  title: string;
  slug: string;
  questions: PublicFormQuestion[];
  submissions: FormSubmission[];
}

// Submission types
export interface FormSubmission {
  form_submission_id: UUID;
  started_at: string;
  created_at?: string;
  public_form_id: UUID;
  answers: FormSubmissionAnswer[];
}

export interface FormSubmissionAnswer {
  form_submission_answer_id: UUID;
  text_value?: string;
  form_submission_id: UUID;
  question_id: UUID;
  selected_options: PublicFormQuestionOption[];
}

// API request/response types
export interface CreateFormRequest {
  title: string;
  slug: string;
}

export interface UpdateFormRequest {
  title?: string;
  slug?: string;
  questions?: FormQuestion[];
}

export interface ReorderQuestionsRequest {
  questions: Array<{
    form_question_id: UUID;
    new_order: number;
  }>;
}

export interface FormResponse extends Form {}

export interface PublicFormResponse extends PublicForm {}

// Component prop types
export interface FormBuilderProps {
  initialForm?: Form;
  // onSave?: (form: Form) => Promise<void>;
  // onPublish?: (formId: UUID) => Promise<void>;
  form: Form;
  setForm: React.Dispatch<React.SetStateAction<Form>>;
}

export interface QuestionEditorProps {
  question: FormQuestion;
  onChange: (updatedQuestion: FormQuestion) => void;
  onDelete: (questionId: UUID) => void;
}

export interface OptionEditorProps {
  option: FormQuestionOption;
  onChange: (updatedOption: FormQuestionOption) => void;
  onDelete: (optionId: UUID) => void;
}

// Form submission component types
export interface FormRendererProps {
  publicForm: PublicForm;
  onSubmit: (submission: Omit<FormSubmission, 'form_submission_id' | 'started_at' | 'created_at'>) => Promise<void>;
}

export interface QuestionRendererProps {
  question: PublicFormQuestion;
  value: string | UUID[];
  onChange: (value: string | UUID[]) => void;
  error?: string;
}

// API client types
export interface PolyformClientConfig {
  apiKey: string;
  baseUrl: string;
}

export interface SubmissionResponse {
  submission_id: UUID;
  status: 'success' | 'error';
  message?: string;
}

import React from 'react';
import { DragDropContext, Droppable, Draggable } from '@hello-pangea/dnd';
import { GripVertical, Trash2, Settings } from 'lucide-react';
import { Button } from '@/components/ui/button';

const BlocksBuilder: React.FC<FormBuilderProps> = ({
  form,
  setForm,
}) => {
  const onDragEnd = (result: any) => {
    console.log(result, "result")
    if (!result.destination) return;

    const items = Array.from(form.questions);
    const [reorderedItem] = items.splice(result.source.index, 1);
    items.splice(result.destination.index, 0, reorderedItem);

    // Update order property for each item
    const updatedItems = items.map((item, index) => ({
      ...item,
      order: index
    }));

    setForm({
      ...form,
      questions: updatedItems
    });
  };

  const removeQuestion = (questionId: UUID) => {
    setForm({
      ...form,
      questions: form.questions.filter(q => q.form_question_id !== questionId)
    });
  };

  return (
    <>
      <div
        id="blocks-container"
        className={cn(
          "w-full flex flex-col relative h-full z-10 fillout-field-container",
          "max-w-[650px]"
        )}
      >
        <DragDropContext onDragEnd={onDragEnd}>
          <Droppable droppableId="questions">
            {(provided) => (
              <div
                {...provided.droppableProps}
                ref={provided.innerRef}
                className="m-auto space-y-4"
              >
                {form.questions.map((question, index) => (
                  <Draggable
                    key={question.form_question_id}
                    draggableId={question.form_question_id}
                    index={index}
                  >
                    {(provided) => (
                      <div
                        ref={provided.innerRef}
                        {...provided.draggableProps}
                        className="bg-white rounded-lg border p-4 flex items-center gap-4"
                      >
                        <div {...provided.dragHandleProps} className="cursor-grab">
                          <GripVertical className="text-gray-400"/>
                        </div>
                        <div className="flex-1">
                          <h3 className="font-medium">
                            {question.title}
                            {index === 0 && "Hello Hello Hello Hello Hello Hello Hello Hello Hello Hello "}
                          </h3>
                          <p className="text-sm text-gray-500">
                            Type: {question.type}
                            {question.is_required && ' • Required'}
                          </p>
                          {question.help_text && (
                            <p className="text-sm text-gray-400">{question.help_text}</p>
                          )}
                        </div>
                        <div className="flex items-center gap-2">
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => {/* Open question settings */
                            }}
                          >
                            <Settings className="h-4 w-4"/>
                          </Button>
                          <Button
                            variant="ghost"
                            size="icon"
                            onClick={() => removeQuestion(question.form_question_id)}
                          >
                            <Trash2 className="h-4 w-4"/>
                          </Button>
                        </div>
                      </div>
                    )}
                  </Draggable>
                ))}
                {provided.placeholder}
              </div>
            )}
          </Droppable>
        </DragDropContext>
      </div>

    </>
  );
};

export default BlocksBuilder;