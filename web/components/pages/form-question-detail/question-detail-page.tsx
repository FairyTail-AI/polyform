"use client"

import * as React from "react"
import {QuestionRead} from "@/types/generated"
import {cn} from "@/lib/utils";
import FormQuestionDetailHeader
  from "@/components/pages/form-question-detail/form-question-detail-header";
import FormQuestionDetailFooter from "@/components/pages/form-question-detail/form-question-detail-footer";
import {Input} from "@/components/ui/input";
import {Card, CardContent} from "@/components/ui/card";

interface FormDetailPageProps {
  formQuestionData: QuestionRead
}

export default function QuestionDetailPage({ formQuestionData }: FormDetailPageProps) {
  const isHideShadow = true;
  const isHideBorder = true;

  return (
    <section className="relative h-svh">
      <FormQuestionDetailHeader />

      <div className="container mx-auto px-4">

        <div
          className="max-w-[552px] flex flex-col mx-auto"
        >
          <h3
            className={cn(
              "mt-14 scroll-m-20 text-3xl md:text-4xl font-semibold tracking-tight",
              "text-center"
            )}
          >
            {formQuestionData.title}
          </h3>

          <div className="my-10	w-full">
            <Card
              className={cn(
                isHideShadow && "shadow-none",
                isHideBorder && "border-none"
              )}
            >
              {/*<CardHeader>*/}

              {/*</CardHeader>*/}
              <CardContent
                className={cn(
                  "mt-10",
                )}
              >
                <div
                  className="p-2 border-b-2 border-foreground"
                >
                  <Input
                    placeholder={formQuestionData.placeholder || undefined}
                    className={cn(
                      "h-auto",
                      "border-none",
                      // "border-t-0 border-x-0 border-b-2 border-foreground",
                      "rounded-none shadow-none",
                      "text-5xl text-center"
                    )}
                  />
                </div>
                {formQuestionData.help_text && (
                  <p className="text-sidebar-foreground/70 text-center leading-10 font-normal">
                    {formQuestionData.help_text}
                  </p>
                )}
              </CardContent>
            </Card>
          </div>
        </div>

      </div>

      <FormQuestionDetailFooter/>
    </section>
  )
}