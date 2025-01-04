import {FormQuestionCreate} from "@/types/generated";

export const TEXT_QUESTION_TYPE_TEXT_CREATE_PAYLOAD: FormQuestionCreate = {
  type: "text",
  title: "Type Text Question",
  placeholder: "ex. Full Name",
  help_text: "Enter your name exactly as shown in your passport",
  is_required: true,
  settings: undefined,
}

export const TEXT_QUESTION_TYPE_NUMBER_CREATE_PAYLOAD: FormQuestionCreate = {
  type: "number",
  title: "Type Number Question",
  placeholder: "ex. Total age",
  help_text: "Enter your total weight in kilograms",
  is_required: true,
  settings: undefined,
}

export const TEXT_QUESTION_TYPE_SELECT_CREATE_PAYLOAD: FormQuestionCreate = {
  type: "select",
  title: "Type Single Choice Question",
  placeholder: null,
  help_text: "Pick the option that best fits",
  is_required: true,
  settings: undefined,
}

export const TEXT_QUESTION_TYPE_MULTI_SELECT_CREATE_PAYLOAD: FormQuestionCreate = {
  type: "multi_select",
  title: "Type Multiple Choice Question",
  placeholder: null,
  help_text: "Pick all options that apply",
  is_required: true,
  settings: undefined,
}