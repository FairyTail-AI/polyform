"use client"

import * as React from "react"
import { Bar, BarChart, CartesianGrid, XAxis } from "recharts"

import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import {
  ChartConfig,
  ChartContainer,
  ChartTooltip,
  ChartTooltipContent,
} from "@/components/ui/chart"
import {useFormSubmissionsCount} from "@/hooks/form-submission/use-form-submissions-count";
import {Skeleton} from "@/components/ui/skeleton";

export const description = "An interactive bar chart"

const chartConfig = {
  views: {
    label: "Views",
    color: "hsl(var(--chart-4))",
  },
  count: {
    label: "Submits",
    color: "hsl(var(--chart-2))",
  },
} satisfies ChartConfig

interface FormDetailOverviewProps {
  formId: string | null;
}

export default function FormDetailOverview({ formId }: FormDetailOverviewProps) {
  const {data, isLoading, isSuccess} = useFormSubmissionsCount({
    formId,
  })

  const [activeChart, setActiveChart] =
    React.useState<keyof typeof chartConfig>("count")

  return (
    <Card>
      <CardHeader className="flex flex-col items-stretch space-y-0 border-b p-0 sm:flex-row">
        <div className="flex flex-1 flex-col justify-center gap-1 px-6 py-5 sm:py-6">
          <CardTitle>Submissions</CardTitle>
          <CardDescription>
            Showing total submissions for the current month
          </CardDescription>
        </div>
        <div className="flex">
         {["count"].map((key) => {
            const chart = key as keyof typeof chartConfig
            return (
              <button
                key={chart}
                data-active={activeChart === chart}
                className="relative z-30 flex flex-1 flex-col justify-center gap-1 border-t px-6 py-4 text-left even:border-l data-[active=true]:bg-muted/50 sm:border-l sm:border-t-0 sm:px-8 sm:py-6"
                onClick={() => setActiveChart(chart)}
              >
                <span className="text-xs text-muted-foreground">
                  {chartConfig[chart].label}
                </span>
                <span className="text-lg font-bold leading-none sm:text-3xl">
                  {key === "count" && (data?.total || 0)}
                </span>
              </button>
            )
          })}
        </div>
      </CardHeader>
      <CardContent className="px-2 sm:p-6">
        {!formId && (
          <p className="my-8 text-center font-medium tracking-tight">
            Your form is not published. Publish your form to see analytics.
          </p>
        )}

        {formId && isLoading && (
          <Skeleton className="h-[250px] rounded-sm" />
        )}

        {formId && isSuccess && (
          <ChartContainer
            config={chartConfig}
            className="aspect-auto h-[250px] w-full"
          >
            <BarChart
              accessibilityLayer
              data={data?.items || []}
              margin={{
                left: 12,
                right: 12,
              }}
            >
              <CartesianGrid vertical={false}/>
              <XAxis
                dataKey="date"
                tickLine={false}
                axisLine={false}
                tickMargin={8}
                minTickGap={32}
                tickFormatter={(value) => {
                  const date = new Date(value)
                  return date.toLocaleDateString("en-US", {
                    month: "short",
                    day: "numeric",
                  })
                }}
              />
              <ChartTooltip
                content={
                  <ChartTooltipContent
                    className="w-[150px]"
                    nameKey="count"
                    labelFormatter={(value) => {
                      return new Date(value).toLocaleDateString("en-US", {
                        month: "short",
                        day: "numeric",
                        year: "numeric",
                      })
                    }}
                  />
                }
              />
              <Bar dataKey={activeChart} fill={`var(--color-${activeChart})`} />
            </BarChart>
          </ChartContainer>
        )}
      </CardContent>
    </Card>
  )
}
