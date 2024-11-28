import { Button } from "@/components/ui/button";
import Link from "next/link";

export default function AccountsPage() {
  return (
    <div className="flex-1 space-y-4 p-8 pt-6">
      <div className="flex items-center justify-between space-y-2">
        <h2 className="text-3xl font-bold tracking-tight">
          Flows
        </h2>
        {/* <Tabs defaultValue="account" className="w-[400px]">
          <TabsList>
            <TabsTrigger value="account">LinkedIn</TabsTrigger>
            <TabsTrigger value="password">Password</TabsTrigger>
          </TabsList>
        </Tabs> */}

        <div className="flex items-center space-x-2">
          <Button asChild>
            <Link href="/flows/create">New Flow</Link>
          </Button>
        </div>
      </div>
{/* 
      <div className="flex flex-1 flex-col gap-4 p-4">
        <div className="grid auto-rows-min gap-4 md:grid-cols-5">
          {Array.from({ length: 20 }).map((_, i) => (
            <div key={i} className="aspect-square rounded-xl bg-muted/50" />
          ))}
        </div>
      </div> */}
    </div>
  )
}