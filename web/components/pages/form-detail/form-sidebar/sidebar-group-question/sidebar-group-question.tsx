import * as React from "react"
import {
  SidebarGroup,
} from "@/components/ui/sidebar"

import {CollapseQuestionUpdate} from "./collapse-question-update";

export function SidebarGroupQuestion() {

  return (
    <SidebarGroup  className="py-0">
      <CollapseQuestionUpdate />
    </SidebarGroup>
  )
}
