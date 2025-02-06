"use client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { useForm, SubmitHandler } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { SignInFormData, signInSchema } from "../../../schemas/auth";
import { signInAction } from "@/actions/authActions";
import { useState } from "react";
import { redirect, useRouter } from "next/navigation";

export default function SignInPage() {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<
    | {
        email?: string[];
        password?: string[];
      }
    | string
    | null
  >();
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<SignInFormData>({
    resolver: zodResolver(signInSchema),
  });
  const router = useRouter();

  const onSubmit: SubmitHandler<SignInFormData> = async (data) => {
    setError(null);
    setLoading(true);
    const { error } = await signInAction(data);
    if (error) {
      setError(error);
    }
    router.push("/auth/sign-in");
    setLoading(false);
  };

  return (
    <div className="min-h-screen grid lg:grid-cols-2">
      <div className="flex items-center justify-center p-8 lg:p-16">
        <div className="w-full max-w-md space-y-8">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold tracking-tight text-gray-900">
              Sign in to your account
            </h2>
          </div>
          <form className="mt-8 space-y-6" onSubmit={handleSubmit(onSubmit)}>
            <div className="space-y-4">
              <Input
                id="email"
                type="email"
                placeholder="Email address"
                {...register("email")}
              />
              {errors.email && (
                <p className="text-sm text-red-500">{errors.email.message}</p>
              )}
              <Input
                id="password"
                type="password"
                placeholder="Password"
                {...register("password")}
              />
              {errors.password && (
                <p className="text-sm text-red-500">
                  {errors.password.message}
                </p>
              )}
            </div>

            <div className="flex items-center justify-between">
              <div className="text-sm">
                <a
                  href="#"
                  className="font-medium text-primary hover:text-primary/80"
                >
                  Forgot your password?
                </a>
              </div>
            </div>

            <Button type="submit" className="w-full">
              {loading ? "Loading..." : "Sign in"}
            </Button>
          </form>
          {error && (
            <div className="text-red-400 text-center border rounded py-3 text-sm">
              {typeof error === "string" ? (
                <p>{error}</p>
              ) : (
                Object.entries(error).map(([field, errors]) => (
                  <div key={field}>
                    {errors?.map((error, index) => (
                      <p key={index}>{error}</p>
                    ))}
                  </div>
                ))
              )}
            </div>
          )}
        </div>
      </div>

      <div className="hidden lg:block relative">
        {/* <Image
          src="/placeholder.svg?height=1080&width=1920"
          alt="Banner"
          layout="fill"
          objectFit="cover"
          className="absolute inset-0"
        /> */}
        <div className="absolute inset-0 bg-gradient-to-r from-primary/50 to-primary/20 flex flex-col justify-center px-16 text-white">
          <h1 className="text-4xl font-bold mb-4">Welcome Back</h1>
          <p className="text-xl">Sign in to your account.</p>
        </div>
      </div>
    </div>
  );
}
