import * as React from "react";
import {FormDetailRead} from "@/types/generated";
import {SidebarTrigger} from "@/components/ui/sidebar";
import {Separator} from "@/components/ui/separator";
import {
  Breadcrumb,
  BreadcrumbLink,
  BreadcrumbList,
  BreadcrumbSeparator
} from "@/components/ui/breadcrumb";

export default function FormHeader({
  formData,
}: {
  formData: FormDetailRead,
}) {
  return (
    <header className="z-20 sticky top-0 flex h-14 shrink-0 items-center gap-2 bg-background">
      <div className="flex flex-1 items-center gap-2 px-3">
        <SidebarTrigger/>
        <Separator orientation="vertical" className="mr-2 h-4"/>
        <Breadcrumb >
          <BreadcrumbList>
            <BreadcrumbLink href="/forms">
              Forms
            </BreadcrumbLink>
            <BreadcrumbSeparator/>
            <BreadcrumbLink href={`/forms/${formData.form_id}`} className="line-clamp-1">
              {formData.title}
            </BreadcrumbLink>
            <BreadcrumbSeparator/>
            <BreadcrumbLink href={`/forms/${formData.form_id}/edit`} className="line-clamp-1">
              Edit
            </BreadcrumbLink>
          </BreadcrumbList>
        </Breadcrumb>
      </div>
    </header>
  )
}