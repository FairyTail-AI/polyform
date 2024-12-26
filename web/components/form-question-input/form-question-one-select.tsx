import {cn} from "@/lib/utils";
import * as React from "react";
import {QuestionRead} from "@/types/generated";
import {Checkbox} from "@/components/ui/checkbox";

interface FormQuestionOneSelectProps {
  question: QuestionRead;
}

export default function FormQuestionOneSelect({question}: FormQuestionOneSelectProps) {
  return (
    <ul
      className={cn(
        "grid grid-cols-1 gap-4",
      )}
    >
      {question.options?.map(o => (
        <li
          key={o.option_id}
          className="p-6 border border-gray-200 rounded-2xl"
        >
          <button className="flex items-center w-full">
            <p className="flex flex-1 text-xl">
              {o.label}
            </p>

            <span>
              <Checkbox />
            </span>
          </button>
        </li>
      ))}
    </ul>
  )
}