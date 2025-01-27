import {cn} from "@/lib/utils";
import * as React from "react";
import {env} from "@/env.mjs";
import {Button} from "@/components/ui/button";
import {ArrowLeft} from "lucide-react";

interface FormQuestionDetailHeaderProps {
  onPrevious?: () => void;
  showPrevious?: boolean;
  isSubmitted?: boolean;
  readonly?: boolean;
}

export default function FormQuestionDetailHeader({
  onPrevious,
  showPrevious = true,
  isSubmitted = false,
  readonly = false,
}: FormQuestionDetailHeaderProps) {
  const PRODUCTION_URL = env.NEXT_PUBLIC_BASE_CLIENT_URL;

  return (
    <header
      className={cn(
        "flex items-center gap-2 p-2",
        "h-16 border-b border-sidebar-border"
      )}
    >
      <div className="container grid grid-cols-3 px-4 gap-4 mx-auto items-center">
        {(!isSubmitted && showPrevious) && (
          <Button
            variant="outline"
            className="size-10 rounded-full"
            onClick={onPrevious}
            disabled={readonly}
          >
            <ArrowLeft className="!size-5" />
          </Button>
        )}

        <a
          href={PRODUCTION_URL}
          className="col-start-2 text-neutral-700 text-xl text-center font-medium hover:underline underline-offset-2"
        >
          Polyform
        </a>

      </div>
    </header>
  )
}