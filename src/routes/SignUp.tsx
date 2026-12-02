import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { Link, useNavigate } from "react-router-dom";
import { LoaderCircle } from "lucide-react";
import AuthCard, { AuthDivider } from "@/components/Auth/AuthCard";
import GoogleButton from "@/components/Auth/GoogleButton";
import Label from "@/components/Modals/FormElements/Label";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import useAuthStore from "@/store/auth/auth.store";
import { LoginInputs } from "@/store/auth/type";
import { patterns } from "../utils/patterns";

const SignUp = () => {
  const navigate = useNavigate();
  const loading = useAuthStore((state) => state.loadingAuth);
  const signup = useAuthStore((state) => state.signup);
  const signedUp = useAuthStore((state) => state.signedUp);
  const setSignedUp = useAuthStore((state) => state.setSignedUp);
  const authError = useAuthStore((state) => state.authError);
  const clearAuthError = useAuthStore((state) => state.clearAuthError);
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoginInputs>();

  // Don't show an error from a previous page/attempt when the form is opened.
  useEffect(() => clearAuthError, [clearAuthError]);

  useEffect(() => {
    if (signedUp) {
      setSignedUp(false);
      navigate("/login");
    }
  }, [signedUp, setSignedUp, navigate]);

  return (
    <AuthCard
      title="Create your account"
      subtitle="Start organizing your projects in minutes."
      onSubmit={handleSubmit(signup)}
      testId="form-sign-up"
      footer={
        <>
          Already have an account?{" "}
          <Link to="/login" className="font-medium text-primary hover:underline" data-testid="route-login-signup-form">
            Log in
          </Link>
        </>
      }
    >
      <div>
        <Label forElement="signup-email" text="Email" />
        <Input
          id="signup-email"
          type="email"
          autoComplete="email"
          placeholder="you@example.com"
          aria-invalid={!!errors.email}
          {...register("email", { required: true, pattern: patterns.email })}
        />
        {errors.email && <p className="mt-1 text-sm text-destructive">Enter a valid email address.</p>}
      </div>
      <div>
        <Label forElement="signup-password" text="Password" />
        <Input
          id="signup-password"
          type="password"
          autoComplete="new-password"
          placeholder="At least 8 characters"
          aria-invalid={!!errors.password}
          {...register("password", { required: true, pattern: patterns.password })}
        />
        <p className={`mt-1 text-sm ${errors.password ? "text-destructive" : "text-muted-foreground"}`}>
          Use 8+ characters with upper and lowercase letters, a number and a symbol.
        </p>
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

      <Button type="submit" className="w-full" disabled={loading}>
        {loading && <LoaderCircle className="animate-spin" />}
        Create account
      </Button>
      <AuthDivider />
      <GoogleButton text="signup_with" />
    </AuthCard>
  );
};

export default SignUp;
