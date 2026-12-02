import { useState } from "react";
import { Link } from "react-router-dom";
import { LayoutGrid, LoaderCircle, PanelLeftClose, PanelLeftOpen, Plus, UserRound } from "lucide-react";
import { cn } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import useAuthStore from "@/store/auth/auth.store";
import useModalStore from "@/store/modal/modal.store";
import useProjectStore from "@/store/projects/project.store";
import SideBarButton from "./SideBarButton";
import LogOut from "./LogOut";

const SideBar = () => {
  const [collapsed, setCollapsed] = useState(window.innerWidth <= 768);
  const projects = useProjectStore((s) => s.projects);
  const selectedProjectID = useProjectStore((s) => s.selectedProjectID);
  const setSelectedProjectID = useProjectStore((s) => s.setSelectedProjectID);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);
  const setModal = useModalStore((s) => s.setModal);
  const user = useAuthStore((s) => s.user);
  const loadingAuth = useAuthStore((s) => s.loadingAuth);
  const loading = loadingProjects || loadingAuth;

  return (
    <aside
      className={cn(
        "flex h-full shrink-0 flex-col border-r border-white/[0.06] bg-black/20 transition-[width] duration-200",
        collapsed ? "w-14" : "w-60",
      )}
      data-testid="sidebar"
    >
      <div className={cn("flex flex-col gap-1 p-2", collapsed && "items-stretch")}>
        <button
          type="button"
          onClick={() => setSelectedProjectID(null)}
          title="All projects"
          className={cn(
            "flex h-9 items-center gap-2.5 rounded-md px-2 text-base transition-colors",
            !selectedProjectID ? "bg-white/[0.08] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
            collapsed && "justify-center px-0",
          )}
        >
          <LayoutGrid className="h-4 w-4 shrink-0" />
          {!collapsed && "All projects"}
        </button>
      </div>

      {!collapsed && (
        <div className="flex items-center justify-between px-4 pb-1 pt-3">
          <span className="text-sm font-semibold uppercase tracking-wider text-muted-foreground/80">Projects</span>
          <span className="text-sm tabular-nums text-muted-foreground/70">{projects.length}</span>
        </div>
      )}

      <nav className="min-h-0 flex-1 space-y-0.5 overflow-y-auto overflow-x-hidden px-2 pb-2" data-testid="sidebar-projects">
        {loading ? (
          <LoaderCircle className="mx-auto mt-3 h-4 w-4 animate-spin text-muted-foreground" />
        ) : (
          projects.map((project) => (
            <SideBarButton key={project.id} collapsed={collapsed} id={project.id} title={project.title} />
          ))
        )}
      </nav>

      <div className="space-y-2 border-t border-white/[0.06] p-2">
        <Button
          onClick={() => setModal("create_project")}
          className={cn("w-full", collapsed && "px-0")}
          data-testid="open-create-project-modal"
          title="New project"
        >
          <Plus />
          {!collapsed && "New project"}
        </Button>

        <div className={cn("flex items-center gap-2 px-1", collapsed && "flex-col")}>
          {user?.avatar ? (
            <img src={user.avatar} alt="" className="h-7 w-7 shrink-0 rounded-full" referrerPolicy="no-referrer" />
          ) : (
            <span className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-white/[0.08] text-muted-foreground">
              <UserRound className="h-4 w-4" />
            </span>
          )}
          {!collapsed && (
            <div className="min-w-0 flex-1 leading-tight">
              {user ? (
                <p className="truncate text-sm text-foreground/90" title={user.email}>
                  {user.email}
                </p>
              ) : (
                <>
                  <p className="text-sm text-foreground/90">Guest</p>
                  <Link to="/signup" className="text-sm text-primary hover:underline">
                    Save your work
                  </Link>
                </>
              )}
            </div>
          )}
          {user && <LogOut disabled={!user} />}
          <button
            type="button"
            onClick={() => setCollapsed((p) => !p)}
            className="rounded-md p-1.5 text-muted-foreground transition hover:bg-accent hover:text-foreground"
            title={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
          >
            {collapsed ? <PanelLeftOpen className="h-4 w-4" /> : <PanelLeftClose className="h-4 w-4" />}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default SideBar;
