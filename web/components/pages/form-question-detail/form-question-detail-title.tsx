import {FormQuestionRead, PublicFormQuestionRead, QuestionType} from "@/types/generated";
import {cn} from "@/lib/utils";
import * as React from "react";

interface FormQuestionDetailTitleProps {
  question: FormQuestionRead | PublicFormQuestionRead;
}

export default function FormQuestionDetailTitle({ question }: FormQuestionDetailTitleProps) {
  const helpTextVisibleArray: Array<QuestionType> = ["select", "multi_select"];
  const isHelpTextVisible = helpTextVisibleArray.includes(question.type);

  return (
    <div className="grid gap-4">
      <h3
        className={cn(
          "mt-14 scroll-m-20 text-3xl md:text-4xl font-medium tracking-tight",
          "text-center text-pretty"
        )}
      >
        {question.title}
      </h3>
      {isHelpTextVisible && question.help_text && (
        <p className="text-sidebar-foreground/70 text-center font-normal">
          {question.help_text}
        </p>
      )}
    </div>
  )
}