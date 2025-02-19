"use client"

import * as React from "react"
import { FormDetailRead } from "@/types/generated"
import FormHeader from "@/components/pages/form-edit/form-sidebar/form-header";
import {SidebarInset, SidebarProvider} from "@/components/ui/sidebar";
import {FormSidebarLeft} from "@/components/pages/form-edit/form-sidebar/form-sidebar-left";
import {FormDetailPageProvider} from "@/context/form-detail-page-context";
import {FormPagesControl} from "@/components/pages/form-edit/form-pages-control";
import {ActivePageEditor} from "@/components/pages/form-edit/active-page-editor";

interface FormEditPageProps {
  formData: FormDetailRead
}

export default function FormEdit({ formData }: FormEditPageProps) {

  return (
    <FormDetailPageProvider formData={formData}>
      <SidebarProvider>
        <FormSidebarLeft />

        <SidebarInset>
          <FormHeader formData={formData} />
          <ActivePageEditor />
          <FormPagesControl />
        </SidebarInset>
        
        {/*<FormSidebarRight />*/}
      </SidebarProvider>
    </FormDetailPageProvider>
  )
}