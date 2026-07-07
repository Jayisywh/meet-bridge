"use client";

import { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import {
  LoginFormData,
  loginSchema,
  RegisterFormData,
  registerSchema,
} from "../types/auth";
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { FaChrome, FaGithub } from "react-icons/fa";
import { Label } from "@/components/ui/label";
import { Input } from "@/components/ui/input";
import { Loader2 } from "lucide-react";

const LoginPage = () => {
  const [isRegister, setIsRegister] = useState(false);
  const { register, login, loginWithGoogle, loginWithGithub } = useAuth();

  const {
    register: loginField,
    handleSubmit: handleLoginSubmit,
    formState: { errors: loginErrors, isSubmitting: isLoginSubmitting },
  } = useForm<LoginFormData>({ resolver: zodResolver(loginSchema) });

  const {
    register: registerField,
    handleSubmit: handleRegisterSubmit,
    formState: { errors: registerErrors, isSubmitting: isRegisterSubmitting },
  } = useForm<RegisterFormData>({
    resolver: zodResolver(registerSchema),
  });

  const onLogin = async (data: LoginFormData) => {
    await login(data.email, data.password);
  };

  const onRegister = async (data: RegisterFormData) => {
    await register(data.email, data.password, data.full_name);
    await login(data.email, data.password);
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-50 px-4">
      <Card className="w-full max-w-md">
        <CardHeader className="text-center">
          <CardTitle className="text-2xl">
            {isRegister ? "Create Account" : "Welcome Back"}
          </CardTitle>
          <CardDescription>
            {isRegister
              ? "Enter your details to create an account"
              : "Enter your credentials to access your account"}
          </CardDescription>
        </CardHeader>

        <CardContent className="space-y-6">
          <div className="grid grid-cols-2 gap-3">
            <Button
              variant={"outline"}
              onClick={loginWithGoogle}
              type="button"
              className="w-full"
            >
              <FaChrome />
              Google
            </Button>

            <Button
              variant="outline"
              onClick={loginWithGithub}
              type="button"
              className="w-full"
            >
              <FaGithub />
              Github
            </Button>
          </div>
          <div className="relative">
            <div className="absolute inset-0 flex items-center">
              <span className="w-full border-t" />
            </div>
            <div className="relative flex justify-center text-xs uppercase">
              <span className="bg-white px-2 text-gray-500">
                Or continue with
              </span>
            </div>
          </div>

          {isRegister ? (
            <form
              onSubmit={handleRegisterSubmit(onRegister)}
              className="space-y-4"
            >
              <div className="space-y-2">
                <Label htmlFor="full_name">Full Name</Label>
                <Input
                  id="full_name"
                  placeholder="John Doe"
                  {...registerField("full_name")}
                />
                {registerErrors.full_name && (
                  <p className=" text-sm text-red-500">
                    {registerErrors.full_name.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg_email">Email</Label>
                <Input
                  id="reg_email"
                  type="email"
                  placeholder="john@example.com"
                  {...registerField("email")}
                />
                {registerErrors.email && (
                  <p className="text-xs text-red-500">
                    {registerErrors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="reg_password">Password</Label>
                <Input
                  id="reg_password"
                  type="password"
                  {...registerField("password")}
                />
                {registerErrors.password && (
                  <p className="text-xs text-red-500">
                    {registerErrors.password.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="confirmPassword">Confirm Password</Label>
                <Input
                  id="confirmPassword"
                  type="password"
                  {...registerField("confirmPassword")}
                />
                {registerErrors.confirmPassword && (
                  <p className="text-xs text-red-500">
                    {registerErrors.confirmPassword.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isRegisterSubmitting}
              >
                {isRegisterSubmitting && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Create Account
              </Button>
            </form>
          ) : (
            <form onSubmit={handleLoginSubmit(onLogin)} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  placeholder="john@example.com"
                  {...loginField("email")}
                />
                {loginErrors.email && (
                  <p className="text-sm text-red-500">
                    {loginErrors.email.message}
                  </p>
                )}
              </div>

              <div className="space-y-2">
                <Label htmlFor="password">Password</Label>
                <Input
                  id="password"
                  type="password"
                  {...loginField("password")}
                />
                {loginErrors.password && (
                  <p className="text-sm text-red-500">
                    {loginErrors.password.message}
                  </p>
                )}
              </div>

              <Button
                type="submit"
                className="w-full"
                disabled={isLoginSubmitting}
              >
                {isLoginSubmitting && (
                  <Loader2 className="mr-2 size-4 animate-spin" />
                )}
                Login
              </Button>
            </form>
          )}

          <p className="text-center text-sm text-gray-600">
            {isRegister ? "Already have an account" : "Don't have an account?"}{" "}
            <button
              type="button"
              onClick={() => setIsRegister(!isRegister)}
              className="text-blue-600 hover:underline font-medium"
            >
              {isRegister ? "Login" : "Create One"}
            </button>
          </p>
        </CardContent>
      </Card>
    </div>
  );
};

export default LoginPage;
