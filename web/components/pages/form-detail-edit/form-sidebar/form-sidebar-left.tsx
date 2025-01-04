"use client"

import * as React from "react"
import {
  Sidebar,
  SidebarContent, SidebarFooter,
  SidebarRail,
} from "@/components/ui/sidebar"
import {NavFormQuestions} from "@/components/pages/form-detail-edit/form-sidebar/nav-form-questions";
import DialogFormCreateQuestionButton
  from "@/components/pages/form-detail-edit/form-sidebar/dialog-form-create-question-button";

export function FormSidebarLeft({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  return (
    <Sidebar
      className="border-r-0"
      // className="border-r-0 top-[63px] border-l"
      // className={cn(
      //   "sticky hidden lg:flex top-0 border-l",
      //   "calc(h-svh - 63px)"
      // )}
      {...props}
    >
      {/*<SidebarHeader>*/}
      {/*  <TeamSwitcher teams={data.teams} />*/}
      {/*  <NavMain items={data.navMain} />*/}
      {/*</SidebarHeader>*/}
      <SidebarContent>
        <NavFormQuestions />
        {/*<NavWorkspaces workspaces={data.workspaces} />*/}
        {/*<NavSecondary items={data.navSecondary} className="mt-auto" />*/}
      </SidebarContent>
      <SidebarRail />
      <SidebarFooter>
        <DialogFormCreateQuestionButton />
      </SidebarFooter>
    </Sidebar>
  )
}
