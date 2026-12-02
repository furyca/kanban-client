import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import AuthCard, { AuthDivider } from "@/components/Auth/AuthCard";
import GoogleButton from "@/components/Auth/GoogleButton";
import Label from "@/components/Modals/FormElements/Label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useAuthStore from "@/store/auth/auth.store";
import { LoginInputs } from "@/store/auth/type";

const Login = () => {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>();
  const login = useAuthStore((state) => state.login);
  const loadingAuth = useAuthStore((state) => state.loadingAuth);
  const authError = useAuthStore((state) => state.authError);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);

  // Don't show an error from a previous page/attempt when the form is opened.
  useEffect(() => clearAuthError, [clearAuthError]);

  return (
    <AuthCard
      title="Welcome back"
      subtitle="Log in to continue to your boards."
      onSubmit={handleSubmit(login)}
      testId="form-log-in"
      footer={
        <>
          Don't have an account?{" "}
          <Link to="/signup" className="font-medium text-primary hover:underline" data-testid="route-signup-login-form">
            Sign up
          </Link>
        </>
      }
    >
      <div>
        <Label forElement="login-email" text="Email" />
        <Input
          id="login-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          {...register("email", { required: true })}
          data-testid="login-email"
        />
        {errors.email && <p className="mt-1 text-sm text-destructive">Email is required.</p>}
      </div>
      <div>
        <Label forElement="login-password" text="Password" />
        <Input
          id="login-password"
          type="password"
          autoComplete="current-password"
          placeholder="••••••••"
          aria-invalid={!!errors.password}
          {...register("password", { required: true })}
          data-testid="login-password"
        />
        {errors.password && <p className="mt-1 text-sm text-destructive">Password is required.</p>}
      </div>

      {authError && (
        <p
          className="rounded-md border border-destructive/30 bg-destructive/10 px-3 py-2 text-base text-red-300"
          role="alert"
          data-testid="auth-error"
        >
          {authError}
        </p>
      )}

      <Button type="submit" className="w-full" disabled={loadingAuth} data-testid="login-button">
        {loadingAuth && <LoaderCircle className="animate-spin" />}
        Log in
      </Button>
      <AuthDivider />
      <GoogleButton text="signin_with" />
    </AuthCard>
  );
};

export default Login;
