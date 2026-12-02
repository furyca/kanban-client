import { Link } from "react-router-dom";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/button";
import useAuthStore from "@/store/auth/auth.store";

const Home = () => {
  const accessToken = useAuthStore((s) => s.accessToken);

  return (
    <div className="flex min-h-0 flex-1 flex-col items-center overflow-y-auto px-6 py-16 text-center sm:justify-center">
      <img className="w-72 max-w-full sm:w-[28rem]" src="/logo.png" alt="Kanban" />
      <p className="mt-8 max-w-md text-lg text-muted-foreground">
        Plan projects, track tasks and move work forward on simple, focused boards.
      </p>
      <div className="mt-10 flex w-full max-w-xs flex-col gap-3">
        {accessToken ? (
          <Button asChild size="lg">
            <Link to="/dashboard">
              Open dashboard
              <ArrowRight />
            </Link>
          </Button>
        ) : (
          <>
            <Button asChild size="lg">
              <Link to="/signup">Get started</Link>
            </Button>
            <Button asChild size="lg" variant="secondary">
              <Link to="/login">Log in</Link>
            </Button>
            <Button asChild size="lg" variant="ghost" className="text-muted-foreground">
              <Link to="/demo">Continue as a guest</Link>
            </Button>
          </>
        )}
      </div>
    </div>
  );
};

export default Home;
