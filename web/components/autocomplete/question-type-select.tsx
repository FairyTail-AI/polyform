import * as React from "react"

import {
  Select,
  SelectContent,
  SelectGroup,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select"
import {QuestionType} from "@/types/generated";

const QUESTION_TYPES: {
  label: string;
  value: QuestionType
}[] = [
  {label: 'Text', value: 'text'},
  {label: 'Number', value: 'number'},
  {label: 'Select', value: 'select'},
  {label: 'Multi-Select', value: 'multi_select'},
]

const FEATURED_QUESTION_TYPES: {
  label: string;
  value: string | QuestionType;
  disabled?: boolean;
}[] = [
  {label: 'Measurement', value: 'measurement'},
  {label: 'Email', value: 'email', disabled: true},
  {label: 'URL', value: 'url', disabled: true},
]

type SelectQuestionTypeProps = React.ComponentProps<typeof Select>

export function SelectQuestionType(props: SelectQuestionTypeProps) {
  return (
    <Select {...props}>
      <SelectTrigger>
        <SelectValue placeholder="Select a question type" />
      </SelectTrigger>
      <SelectContent>
        <SelectGroup>

          {QUESTION_TYPES.map(qt => (
            <SelectItem
              key={qt.value}
              value={qt.value}
            >
              {qt.label}
            </SelectItem>
          ))}
        </SelectGroup>

        <SelectGroup>
          {FEATURED_QUESTION_TYPES.map(qt => (
            <SelectItem
              key={qt.value}
              value={qt.value}
              disabled={!!qt?.disabled}
            >
              {qt.label}
            </SelectItem>
          ))}
        </SelectGroup>
      </SelectContent>
    </Select>
  )
}
