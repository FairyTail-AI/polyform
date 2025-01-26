import {cn} from "@/lib/utils";
import * as React from "react";
import {PRODUCTION_URL} from "@/lib/variables";

export default function FormQuestionDetailHeader() {

  return (
    <header
      className={cn(
        "flex items-center gap-2 p-2",
        "h-16 border-b border-sidebar-border"
      )}
    >
      <div className="container mx-auto px-4">

        <div
          className={cn(
            "inline-flex items-center max-w-40 gap-1",
            "mx-auto"
          )}
        >
          <span className="text-sm font-light text-neutral-500">
            Powered by
          </span>
          {" "}
          <a href={PRODUCTION_URL} className="text-sm font-bold hover:underline hover:underline-offset-2">
            Polyform
          </a>
        </div>

      </div>

    </header>
  )
}