"use client"

import * as React from "react"
import { FormDetailRead } from "@/types/generated"
import FormHeader from "@/components/pages/forms/[formId]/form-sidebar/form-header";
import {SidebarInset, SidebarProvider} from "@/components/ui/sidebar";
import {SidebarRight} from "@/components/sidebar-right";
import {SidebarLeft} from "@/components/sidebar-left";
import {FormQuestionPreviewer} from "@/components/pages/forms/[formId]/form-question-previewer/form-question-previewer";

interface FormDetailPageProps {
  formData: FormDetailRead
}

export default function FormDetailPage({ formData }: FormDetailPageProps) {

  return (
    <>
      <SidebarProvider>
        <SidebarLeft />
        <SidebarInset>
          <FormHeader formData={formData} />

          <div className="flex flex-1 flex-col gap-4 p-4">
            {/*<div className="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50" />*/}
            {/*<div className="mx-auto h-[100vh] w-full  max-w-3xl rounded-xl bg-muted/50">*/}
            {/*</div>*/}

            <FormQuestionPreviewer
              formId={formData.form_id}
              questionId={"45067d73-c76d-49f8-9950-914907e1926d"}
            />
          </div>

        </SidebarInset>
        <SidebarRight />
      </SidebarProvider>
    </>
  )
}