import * as React from "react"
import { NavUser } from "@/components/nav-user"
import {
  Sidebar,
  SidebarContent,
  SidebarFooter,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import { PlusIcon } from "@radix-ui/react-icons"
import {useAuth} from "@/context/auth-context";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import SidebarGroupQuestion from "@/components/pages/form-detail-edit/form-sidebar/sidebar-group-question";

export function FormSidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const {user} = useAuth()
  const {focusedQuestion} = useFormDetailPage()

  return (
    <Sidebar
      collapsible="none"
      className="sticky hidden lg:flex top-0 h-svh border-l"
      {...props}
    >
      <SidebarHeader className="h-16 border-b border-sidebar-border">
        {user && (
          <NavUser user={user} />
        )}
      </SidebarHeader>
      <SidebarContent>
        {focusedQuestion && (
          <SidebarGroupQuestion
            key={focusedQuestion.question_id}
            focusedQuestion={focusedQuestion}
          />
        )}
      </SidebarContent>
      <SidebarFooter>
        <SidebarMenu>
          <SidebarMenuItem>
            <SidebarMenuButton>
              <PlusIcon />
              <span>Apply Custom Page Theme</span>
            </SidebarMenuButton>
          </SidebarMenuItem>
        </SidebarMenu>
      </SidebarFooter>
    </Sidebar>
  )
}
