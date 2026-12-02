import { MouseEvent } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { cn } from "@/lib/utils";
import useModalStore from "@/store/modal/modal.store";
import useProjectStore from "@/store/projects/project.store";

interface SideBarButtonProps {
  id: string;
  title: string;
  collapsed: boolean;
}

/** Deterministic accent color per project, used for the initials badge. */
const badgeColors = [
  "bg-indigo-500/20 text-indigo-300",
  "bg-sky-500/20 text-sky-300",
  "bg-emerald-500/20 text-emerald-300",
  "bg-amber-500/20 text-amber-300",
  "bg-rose-500/20 text-rose-300",
  "bg-violet-500/20 text-violet-300",
];
const colorFor = (id: string) => badgeColors[[...id].reduce((a, c) => a + c.charCodeAt(0), 0) % badgeColors.length];

const SideBarButton = ({ id, title, collapsed }: SideBarButtonProps) => {
  const setModal = useModalStore((s) => s.setModal);
  const setCurrentProjectId = useModalStore((s) => s.setCurrentProjectId);
  const setSelectedProjectID = useProjectStore((s) => s.setSelectedProjectID);
  const isActive = useProjectStore((s) => s.selectedProjectID === id);

  const open = (modal: "update_project" | "delete_project") => (e: MouseEvent) => {
    e.stopPropagation();
    setCurrentProjectId(id);
    setModal(modal);
  };

  return (
    <div
      role="button"
      tabIndex={0}
      onClick={() => setSelectedProjectID(id)}
      onKeyDown={(e) => e.key === "Enter" && setSelectedProjectID(id)}
      data-testid={`select-project-${id}`}
      title={title}
      aria-current={isActive ? "page" : undefined}
      className={cn(
        "group flex h-9 cursor-pointer select-none items-center gap-2.5 rounded-md px-2 text-base transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
        isActive ? "bg-white/[0.08] text-foreground" : "text-muted-foreground hover:bg-white/[0.04] hover:text-foreground",
        collapsed && "justify-center px-0",
      )}
    >
      <span
        className={cn(
          "flex h-6 w-6 shrink-0 items-center justify-center rounded-md text-sm font-semibold uppercase",
          colorFor(id),
        )}
      >
        {title.trim()[0] ?? "?"}
      </span>
      {!collapsed && (
        <>
          <span className="min-w-0 flex-1 truncate">{title}</span>
          <div className="flex gap-0.5 opacity-100 transition-opacity md:opacity-0 md:group-hover:opacity-100 md:group-focus-within:opacity-100">
            <button
              type="button"
              className="rounded p-1 text-muted-foreground hover:bg-accent hover:text-foreground"
              onClick={open("update_project")}
              data-testid={`open-update-project-modal-${id}`}
              title="Edit project"
              aria-label="Edit project"
            >
              <Pencil className="h-3.5 w-3.5" />
            </button>
            <button
              type="button"
              className="rounded p-1 text-muted-foreground hover:bg-destructive/15 hover:text-red-400"
              onClick={open("delete_project")}
              data-testid={`open-delete-project-modal-${id}`}
              title="Delete project"
              aria-label="Delete project"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          </div>
        </>
      )}
    </div>
  );
};

export default SideBarButton;
