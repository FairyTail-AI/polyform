"use client"

import * as React from "react"
import { FormDetailRead } from "@/types/generated"
import FormHeader from "@/components/pages/form-detail-edit/form-sidebar/form-header";
import {SidebarInset, SidebarProvider} from "@/components/ui/sidebar";
import {FormQuestionPreviewer} from "@/components/pages/form-detail-edit/form-question-previewer/form-question-previewer";
import {FormSidebarRight} from "@/components/pages/form-detail-edit/form-sidebar/form-sidebar-right";
import {FormSidebarLeft} from "@/components/pages/form-detail-edit/form-sidebar/form-sidebar-left";
import {FormDetailPageProvider} from "@/context/form-detail-page-context";

interface FormDetailPageProps {
  formData: FormDetailRead
}

export default function FormDetailEditPage({ formData }: FormDetailPageProps) {

  return (
    <FormDetailPageProvider formData={formData}>
      <SidebarProvider>
        <FormSidebarLeft />

        <SidebarInset>
          <FormHeader formData={formData} />

          <div className="flex flex-1 flex-col gap-4 p-4">
            {/*<div className="mx-auto h-24 w-full max-w-3xl rounded-xl bg-muted/50" />*/}
            {/*<div className="mx-auto h-[100vh] w-full  max-w-3xl rounded-xl bg-muted/50">*/}
            {/*</div>*/}

            <FormQuestionPreviewer />
          </div>
        </SidebarInset>
        
        <FormSidebarRight />
      </SidebarProvider>
    </FormDetailPageProvider>
  )
}