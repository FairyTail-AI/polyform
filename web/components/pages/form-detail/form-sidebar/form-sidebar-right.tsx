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
  SidebarSeparator,
} from "@/components/ui/sidebar"
import { PlusIcon } from "@radix-ui/react-icons"
import {useAuth} from "@/context/auth-context";
import {SidebarGroupQuestion} from "@/components/pages/form-detail/form-sidebar/sidebar-group-question";
import {useFormDetailPage} from "@/context/form-detail-page-context";
import {useFormQuestion} from "@/hooks/form/use-form-question";

// This is sample data.
const data = {
  calendars: [
    {
      name: "Question",
      items: ["Is response required?"],
    },
    {
      name: "Layout",
      items: ["Is logo centered"],
    },
    {
      name: "Other",
      items: ["Travel", "Reminders", "Deadlines"],
    },
  ],
}

export function FormSidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const {user} = useAuth()
  const {formData, focusedQuestionId} = useFormDetailPage()

  const {data, isSuccess, isLoading} = useFormQuestion(formData.form_id, focusedQuestionId)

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
        {/*<DatePicker />*/}
        <SidebarSeparator className="mx-0" />
        {data && (
          <SidebarGroupQuestion questionData={data} />
        )}
        <SidebarSeparator className="mx-0" />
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
