"use client"

import Link from "next/link"

import { Button } from "@/components/ui/button"
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card"
import { Input } from "@/components/ui/input"
import { Label } from "@/components/ui/label"
import {useGoogleLoginMutation} from "@/hooks/auth/use-google-login";
import {useAuth} from "@/context/auth-context";
import {useRouter} from "next/navigation";
import {useForm} from "@mantine/form";

interface FormValues {
  username: string;
  password: string;
}

export function LoginForm() {
  const router = useRouter();
  const { user, login, isLoading } = useAuth();
  const googleLoginMutation = useGoogleLoginMutation()

  const form = useForm<FormValues>({
    initialValues: {
      username: "",
      password: "",
    }
  })

  const handleGoogleLogin = () => {
    googleLoginMutation.mutate(undefined, {
      onSuccess: (res) => {
        window.location.href = res.authorization_url;
      }
    })
  }

  const handleSubmit = (formValues: FormValues) => {
    login(formValues)
  }

  if (!!user) {
    router.replace("/dashboard")
  }

  return (
    <Card className="mx-auto max-w-sm">
      <CardHeader>
        <CardTitle className="text-2xl">Login</CardTitle>
        <CardDescription>
          Enter your email below to login to your account
        </CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={form.onSubmit(handleSubmit)} className="grid gap-4">
          <div className="grid gap-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              placeholder="welcome@thepolyform.com"
              aria-label="Enter your email"
              disabled
              {...form.getInputProps('username')}
            />
          </div>
          <div className="grid gap-2">
            <div className="flex items-center">
              <Label htmlFor="password">Password</Label>
              <Link href="#" className="ml-auto inline-block text-sm underline">
                Forgot your password?
              </Link>
            </div>
            <Input
              id="password"
              type="password"
              placeholder="••••••••"
              aria-label="Enter your password"
              required
              disabled
              {...form.getInputProps('password')}
            />
          </div>
          <Button
            type="submit"
            className="w-full"
            loading={isLoading}
            disabled
          >
            Login
          </Button>
          <Button
            variant="outline"
            className="w-full"
            onClick={handleGoogleLogin}
          >
            Login with Google
          </Button>
        </form>
        <div className="mt-4 text-center text-sm">
          Don&apos;t have an account?{" "}
          <Link href="#" className="underline">
            Sign up
          </Link>
        </div>
      </CardContent>
    </Card>
  )
}
