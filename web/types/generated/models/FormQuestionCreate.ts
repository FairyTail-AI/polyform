/* generated using openapi-typescript-codegen -- do not edit */
/* istanbul ignore file */
/* tslint:disable */
/* eslint-disable */
import type { QuestionType } from './QuestionType';
/**
 * Schema for creating a new question
 */
export type FormQuestionCreate = {
  type: QuestionType;
  title: string;
  placeholder?: (string | null);
  help_text?: (string | null);
  is_required?: (boolean | null);
  settings?: Record<string, string>;
};

