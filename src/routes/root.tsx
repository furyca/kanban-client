import { Outlet } from "react-router-dom";
import ModalRenderer from "@/components/Modals/ModalRenderer";
import NavBar from "@/components/Nav/NavBar";
import { useEffect } from "react";
import useAuthStore from "@/store/auth/auth.store";

export default function Root() {
  const checkAuth = useAuthStore(s => s.checkAuth);
  const isAuthChecked = useAuthStore(s => s.isAuthChecked);

  useEffect(() => {
    checkAuth();
  }, []);

  if (!isAuthChecked) return null

  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-[#0e0d1c] bg-[radial-gradient(ellipse_80%_60%_at_70%_-10%,rgba(99,102,241,0.18),transparent),radial-gradient(ellipse_60%_50%_at_0%_110%,rgba(139,92,246,0.10),transparent)] text-foreground">
      <NavBar />
      <Outlet />
      <ModalRenderer />
    </div>
  );
}
