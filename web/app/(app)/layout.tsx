"use client"

import {AuthProvider} from "@/context/auth-context";
import {useState} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";

export default function AppLayout({ children }: { children: React.ReactNode }) {
  const [queryClient] = useState(() => new QueryClient())

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </QueryClientProvider>
  )
}