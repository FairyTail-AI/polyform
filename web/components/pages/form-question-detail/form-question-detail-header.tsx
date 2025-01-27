import {cn} from "@/lib/utils";
import * as React from "react";
import {env} from "@/env.mjs";

export default function FormQuestionDetailHeader() {
  const PRODUCTION_URL = env.NEXT_PUBLIC_BASE_CLIENT_URL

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
          <a href={PRODUCTION_URL} className="text-neutral-700 text-sm font-medium hover:underline underline-offset-2">
            Polyform
          </a>
        </div>

      </div>

    </header>
  )
}