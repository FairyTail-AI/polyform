import {cn} from "@/lib/utils";
import {Input} from "@/components/ui/input";
import * as React from "react";
import {QuestionRead} from "@/types/generated";
import {Card, CardContent} from "@/components/ui/card";

interface FormQuestionNumberInputProps {
  question: QuestionRead;
}

export default function FormQuestionNumberInput({question}: FormQuestionNumberInputProps) {
  return (
    <Card
      className={cn(
        "shadow-none border-none"
      )}
    >
      <CardContent
        className={cn(
          "mt-10",
        )}
      >
        <div
          className="p-2 border-b-2 border-foreground"
        >
          <Input
            type="number"
            placeholder={question.placeholder || undefined}
            className={cn(
              "h-auto",
              "border-none",
              // "border-t-0 border-x-0 border-b-2 border-foreground",
              "rounded-none shadow-none",
              "text-5xl text-center"
            )}
          />
        </div>
        {question.help_text && (
          <p className="text-sidebar-foreground/70 text-center leading-10 font-normal">
            {question.help_text}
          </p>
        )}
      </CardContent>
    </Card>
  )
}