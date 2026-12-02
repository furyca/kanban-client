import { FormEventHandler, ReactNode } from "react";

interface AuthCardProps {
  title: string;
  subtitle: string;
  onSubmit: FormEventHandler<HTMLFormElement>;
  children: ReactNode;
  footer: ReactNode;
  testId: string;
}

/** Shared layout for the login and sign-up pages. */
const AuthCard = ({ title, subtitle, onSubmit, children, footer, testId }: AuthCardProps) => (
  <div className="flex min-h-0 flex-1 items-start justify-center overflow-y-auto px-4 py-10 sm:items-center">
    <div className="w-full max-w-sm">
      <form
        method="POST"
        onSubmit={onSubmit}
        noValidate
        className="rounded-xl border border-border bg-card/90 p-6 shadow-2xl shadow-black/30 backdrop-blur sm:p-8"
        data-testid={testId}
      >
        <h1 className="text-2xl font-semibold tracking-tight">{title}</h1>
        <p className="mt-1 text-base text-muted-foreground">{subtitle}</p>
        <div className="mt-6 space-y-4">{children}</div>
      </form>
      <p className="mt-6 text-center text-base text-muted-foreground">{footer}</p>
    </div>
  </div>
);

export const AuthDivider = () => (
  <div className="flex items-center gap-3 text-sm uppercase tracking-wider text-muted-foreground/70">
    <span className="h-px flex-1 bg-border" />
    or
    <span className="h-px flex-1 bg-border" />
  </div>
);

export default AuthCard;
