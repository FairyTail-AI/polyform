import * as React from "react"
import {
  Collapsible,
  CollapsibleContent,
  CollapsibleTrigger,
} from "@/components/ui/collapsible"
import {
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarMenu, SidebarMenuButton,
  SidebarMenuItem,
} from "@/components/ui/sidebar"
import {ChevronRightIcon } from "@radix-ui/react-icons"
import {Input} from "@/components/ui/input";
import {FormQuestionRead} from "@/types/generated";
import {Label} from "@/components/ui/label";
import {SelectQuestionType} from "@/components/autocomplete/question-type-select";

export function SidebarGroupQuestion({questionData}: {questionData: FormQuestionRead}) {


  return (
    <SidebarGroup  className="py-0">
      <Collapsible
        defaultOpen={true}
        className="group/collapsible"
      >
        <SidebarGroupLabel
          asChild
          className="group/label w-full text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
        >
          <CollapsibleTrigger>
            Question
            {" "}
            <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
          </CollapsibleTrigger>
        </SidebarGroupLabel>
        <CollapsibleContent>
          <SidebarGroupContent>
            <SidebarMenu className="my-4 gap-4">
              <SidebarMenuItem>
                <div className="px-2 grid items-center gap-1.5">
                  <Label htmlFor="title">
                    Type
                  </Label>
                  <SelectQuestionType value={questionData.type} />
                </div>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <div className="px-2 grid items-center gap-1.5">
                  <Label htmlFor="title">
                    Title
                  </Label>
                  <Input id="title" value={questionData.title} />
                </div>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <div className="px-2 grid items-center gap-1.5">
                  <Label htmlFor="Placeholder">
                    Placeholder
                  </Label>
                  <Input id="Placeholder" defaultValue="Placeholder" />
                </div>
              </SidebarMenuItem>
              <SidebarMenuItem>
                <div className="px-2 grid items-center gap-1.5">
                  <Label htmlFor="Description">
                    Description
                  </Label>
                  <Input id="Description" value={questionData.description || undefined} />
                </div>
              </SidebarMenuItem>
              {/*<SidebarMenuItem>*/}
              {/*  <Input value={questionData.description || ""} />*/}
              {/*</SidebarMenuItem>*/}
              {/*{calendar.items.map((item, index) => (*/}
              {/*  <SidebarMenuItem key={item}>*/}
              {/*    <SidebarMenuButton>*/}
              {/*      <div*/}
              {/*        data-active={index < 2}*/}
              {/*        className="group/calendar-item flex aspect-square size-4 shrink-0 items-center justify-center rounded-sm border border-sidebar-border text-sidebar-primary-foreground data-[active=true]:border-sidebar-primary data-[active=true]:bg-sidebar-primary"*/}
              {/*      >*/}
              {/*        <CheckIcon className="hidden size-3 group-data-[active=true]/calendar-item:block" />*/}
              {/*      </div>*/}
              {/*      {item}*/}
              {/*    </SidebarMenuButton>*/}
              {/*  </SidebarMenuItem>*/}
              {/*))}*/}
            </SidebarMenu>
          </SidebarGroupContent>
        </CollapsibleContent>
      </Collapsible>
    </SidebarGroup>
  )
}
