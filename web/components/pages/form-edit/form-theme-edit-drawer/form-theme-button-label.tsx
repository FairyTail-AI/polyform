import {Label} from "@/components/ui/label";
import React from "react";
import {cn} from "@/lib/utils";

interface FormThemeButtonLabelProps {
  classname?: string;
  children: React.ReactNode;
}

export default function FormThemeButtonLabel({
  classname,
  children,
}: FormThemeButtonLabelProps) {
  return (
    <Label
      className={cn(
        "",
        classname
      )}
    >
      {children}
    </Label>
  )
}