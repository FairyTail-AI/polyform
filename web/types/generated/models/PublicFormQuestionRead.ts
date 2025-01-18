/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { PublicFormQuestionOptionRead } from './PublicFormQuestionOptionRead';
import type { QuestionType } from './QuestionType';
/**
 * Schema for reading PublicQuestion data
 */
export type PublicFormQuestionRead = {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  is_required?: boolean;
  settings?: Record<string, string>;
  order: number;
  public_form_question_id: string;
  question_id: string;
  form_id: string;
  options?: (Array<PublicFormQuestionOptionRead> | null);
  next_question_id?: (string | null);
};

