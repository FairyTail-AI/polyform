import {cn} from "@/lib/utils";

export default function FormQuestionPreviewerWrapper({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <div
      // id={item.name}
      // data-view={view}
      className={cn(
        "group/block-view-wrapper flex min-w-0 flex-col items-stretch gap-4"
      )}
      style={
        {
          // "--height": item.meta?.iframeHeight ?? "930px",
          // "--height": "930px",
          // "--height:"
        } as React.CSSProperties
      }
    >
      {children}
    </div>
  )
}
