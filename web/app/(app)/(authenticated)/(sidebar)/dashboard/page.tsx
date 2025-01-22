import {Alert, AlertDescription, AlertTitle} from "@/components/ui/alert";
import {LineChart} from "lucide-react";

export default function DashboardPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Dashboard
        </h2>

        <div className="flex items-center space-x-2">

        </div>
      </div>

      <div>
        <Alert className="max-w-xl">
          <LineChart className="h-4 w-4 mb-0.5" />
          <AlertTitle>
            Analytics dashboard in progress
          </AlertTitle>
          <AlertDescription>
            {"We're crafting a beautiful analytics hub where you'll be able to track responses and gain insights from your forms. Check back soon!"}
          </AlertDescription>
        </Alert>
      </div>
    </div>
  )
}