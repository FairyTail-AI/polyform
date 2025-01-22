"use client"

import {Toaster as Sonner} from "sonner"
import {cn} from "@/lib/utils";

type CustomToasterProps = Omit<React.ComponentProps<typeof Sonner>, 'position'>

const Toaster = ({ ...props }: CustomToasterProps) => {
  // const { theme = "system" } = useTheme()

  return (
    <Sonner
      expand
      richColors
      position="bottom-center"
      // theme={theme as ToasterProps["theme"]}
      className="toaster group"
      toastOptions={{
        classNames: {
          toast: cn(
            "group toast group-[.toaster]:bg-background group-[.toaster]:text-foreground",
            "group-[.toaster]:border-border group-[.toaster]:shadow-lg",
            "text-base"
          ),
          description: "group-[.toast]:text-muted-foreground",
          actionButton:
            "group-[.toast]:bg-primary group-[.toast]:text-primary-foreground",
          cancelButton:
            "group-[.toast]:bg-muted group-[.toast]:text-muted-foreground",
        },
      }}
      {...props}
    />
  )
}

export { Toaster }
