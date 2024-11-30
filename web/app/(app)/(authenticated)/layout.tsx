"use client"

import {AuthProvider, useRequireAuth} from "@/context/auth-context";
import {useState} from "react";
import {QueryClient, QueryClientProvider} from "@tanstack/react-query";
import {useRouter} from "next/navigation";

export default function Layout({ children }: { children: React.ReactNode }) {
  const router = useRouter()
  const [queryClient] = useState(() => new QueryClient())
  const {isLoading, isAuthenticated} = useRequireAuth()

  if (!isLoading && !isAuthenticated) {
    router.replace("/login")
  }

  return (
    <QueryClientProvider client={queryClient}>
      <AuthProvider>
        {children}
      </AuthProvider>
    </QueryClientProvider>
  )
}