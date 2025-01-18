import {cn} from "@/lib/utils";
import * as React from "react";
import PolyformLogo from "@/components/logos/polyform-logo";

export default function FormQuestionDetailHeader() {
  const isLogoCentered = false

  return (
    <header
      className={cn(
        "flex items-center gap-2 p-2",
        "h-16 border-b border-sidebar-border"
      )}
    >
      <div className="container mx-auto px-4">

        <div
          // className="max-w-40"
          className={cn(
            "flex max-w-40",
            isLogoCentered && "mx-auto"
          )}
        >
          <PolyformLogo />
        </div>

      </div>

    </header>
  )
}