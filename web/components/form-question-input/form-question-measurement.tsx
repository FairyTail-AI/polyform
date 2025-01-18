import {cn} from "@/lib/utils";
import {Input} from "@/components/ui/input";
import * as React from "react";
import {FormQuestionRead} from "@/types/generated";
import {Card, CardContent} from "@/components/ui/card";
import {Tabs, TabsList, TabsTrigger} from "@/components/ui/tabs";

interface FormQuestionMeasurementProps {
  question: FormQuestionRead;
}

export default function FormQuestionMeasurement({
  question,
}: FormQuestionMeasurementProps) {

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
          <div
            className="w-full flex justify-center"
          >
            <Tabs
            >
              <TabsList>
                <TabsTrigger value="lbs">Lbs</TabsTrigger>
                <TabsTrigger value="kg">Kg</TabsTrigger>
              </TabsList>
              {/*<TabsContent value="lbs">Make changes to your account here.</TabsContent>*/}
              {/*<TabsContent value="kg">Change your password here.</TabsContent>*/}
            </Tabs>
          </div>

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