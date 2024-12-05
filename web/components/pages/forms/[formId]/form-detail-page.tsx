"use client"

import * as React from "react"
import { useForm } from "@mantine/form"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs"
import { Button } from "@/components/ui/button"
import { Input } from "@/components/ui/input"
import { Textarea } from "@/components/ui/textarea"
import {
  Settings,
  Share2,
  ChevronLeft,
  Eye,
  LayoutGrid,
  Box,
  FileText,
} from "lucide-react"
import { FormDetailRead } from "@/types/generated"
import { useToast } from "@/hooks/use-toast"
import { Label } from "@/components/ui/label"
import { useUpdateForm } from "@/hooks/form/use-update-form"
import { useRouter } from "next/navigation"

interface FormDetailPageProps {
  initialData: FormDetailRead
}

interface FormValues {
  title: string;
  description: string | null;
  slug: string | null;
}

export default function FormDetailPage({ initialData }: FormDetailPageProps) {
  const router = useRouter()
  const { toast } = useToast()
  const updateMutation = useUpdateForm(initialData.form_id)

  const form = useForm<FormValues>({
    initialValues: {
      title: initialData.title,
      description: initialData.description,
      slug: initialData.slug,
    },
  })

  const handleSubmit = (formValues: FormValues) => {
    updateMutation.mutate(formValues, {
      onError: (error) => {
        toast({
          variant: "destructive",
          title: "Form Update Error",
          description: error.response?.data.detail as string,
        })
      },
      onSuccess: () => {
        toast({
          title: "Success",
          description: "Form updated successfully",
        })
      },
    })
  }

  return (
    <div className="h-full min-h-screen bg-background">
      {/* Top Navigation */}
      <header className="border-b">
        <div className="flex h-16 items-center px-4">
          <Button
            variant="ghost"
            size="icon"
            onClick={() => router.push('/forms')}
          >
            <ChevronLeft className="h-4 w-4" />
          </Button>
          <div className="ml-4 flex-1">
            <h1 className="text-lg font-semibold">{initialData.title}</h1>
            <p className="text-sm text-muted-foreground">
              Created by {initialData.created_by.email}
            </p>
          </div>
          {/* Rest of the header content remains the same */}
        </div>
      </header>

      {/* Rest of the component remains the same */}
    </div>
  )
}