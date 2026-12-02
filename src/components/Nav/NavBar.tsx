import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import useAuthStore from "@/store/auth/auth.store";

const NavBar = () => {
  const accessToken = useAuthStore((s) => s.accessToken);

  return (
    <nav className="flex h-12 shrink-0 items-center justify-between border-b border-white/[0.06] bg-black/20 px-4">
      <Link to="/" className="flex items-center rounded focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60">
        <img src="/logo.png" alt="Kanban" className="h-7 w-auto" title="Home" />
      </Link>
      {accessToken ? (
        <Button asChild variant="ghost" size="sm">
          <Link to="/dashboard">Dashboard</Link>
        </Button>
      ) : (
        <div className="flex items-center gap-1">
          <Button asChild variant="ghost" size="sm">
            <Link to="/login" data-testid="route-log-in">
              Log in
            </Link>
          </Button>
          <Button asChild size="sm">
            <Link to="/signup" data-testid="route-sign-up">
              Sign up
            </Link>
          </Button>
        </div>
      )}
    </nav>
  );
};

export default NavBar;
