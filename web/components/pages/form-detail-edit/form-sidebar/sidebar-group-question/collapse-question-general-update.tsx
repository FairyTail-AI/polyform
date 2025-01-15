import * as React from "react";
import {SidebarGroupContent, SidebarGroupLabel, SidebarMenu, SidebarMenuItem} from "@/components/ui/sidebar";
import {Collapsible, CollapsibleContent, CollapsibleTrigger} from "@/components/ui/collapsible";
import {ChevronRightIcon} from "@radix-ui/react-icons";
import {Label} from "@/components/ui/label";
import {SelectQuestionType} from "@/components/autocomplete/question-type-select";
import {QuestionType, QuestionUpdate} from "@/types/generated";
import {Input} from "@/components/ui/input";
import {Textarea} from "@/components/ui/textarea";
import {Checkbox} from "@/components/ui/checkbox";
import {UseFormReturnType} from "@mantine/form";


interface CollapseQuestionUpdateProps {
  form: UseFormReturnType<QuestionUpdate>;
}

export function CollapseQuestionGeneralUpdate({form}: CollapseQuestionUpdateProps) {
  const helpTextFieldDisabledValues: Array<QuestionType> = ["select", "multi_select"];
  const isHelpTextFieldDisabled = helpTextFieldDisabledValues.includes(form.values.type);

  return (
    <Collapsible
      defaultOpen
      className="group/collapsible"
    >
      <SidebarGroupLabel
        asChild
        className="group/label w-full text-sm text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
      >
        <CollapsibleTrigger>
          General
          {" "}
          <ChevronRightIcon className="ml-auto transition-transform group-data-[state=open]/collapsible:rotate-90" />
        </CollapsibleTrigger>
      </SidebarGroupLabel>
      <CollapsibleContent>
        <SidebarGroupContent>
          <SidebarMenu className="my-4 gap-4">
            <SidebarMenuItem className="px-2 space-y-4">
              <div className="grid items-center gap-1.5">
                <Label>
                  Type
                </Label>
                <SelectQuestionType
                  value={form.values.type}
                  onValueChange={v => form.setFieldValue("type", v as QuestionType)}
                />
              </div>

              <div className="grid items-center gap-1.5">
                <Label>
                  Title
                </Label>
                <Input
                  {...form.getInputProps("title")}
                />
              </div>

              <div className="grid items-center gap-1.5">
                <Label>
                  Placeholder
                </Label>
                <Input
                  {...form.getInputProps("placeholder")}
                />
              </div>

              <div className="grid items-center gap-1.5">
                <Label>
                  Help Text
                </Label>
                <Textarea
                  disabled={isHelpTextFieldDisabled}
                  {...form.getInputProps("help_text")}
                  value={isHelpTextFieldDisabled ? "" : form.getInputProps("help_text").value}
                />
              </div>

              <div className="flex items-center gap-2">
                <Checkbox
                  id="is_required"
                  title="Is Required"
                  checked={!!form.values.is_required}
                  onCheckedChange={form.getInputProps("is_required", {type: "checkbox"}).onChange}
                />
                <Label htmlFor="is_required" className="cursor-pointer">
                  Is Response required
                </Label>
              </div>
            </SidebarMenuItem>
          </SidebarMenu>
          </SidebarGroupContent>
      </CollapsibleContent>
    </Collapsible>
  )
}
