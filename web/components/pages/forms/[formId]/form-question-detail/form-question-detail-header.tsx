import {cn} from "@/lib/utils";
import * as React from "react";
import CompanyLogoMock from "@/components/mocks/CompanyLogoMock";
import CompanyLogoMock2 from "@/components/mocks/CompanyLogoMock2";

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
          <CompanyLogoMock />
          {/*<CompanyLogoMock2 />*/}
        </div>

      </div>

    </header>
  )
}