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
import SidebarGroupQuestion from "./sidebar-group-question";

export function FormSidebarRight({
  ...props
}: React.ComponentProps<typeof Sidebar>) {
  const {user} = useAuth()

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
        <SidebarGroupQuestion />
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
