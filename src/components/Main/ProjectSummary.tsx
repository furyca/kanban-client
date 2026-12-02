import { Pencil, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import useModalStore from "@/store/modal/modal.store";
import { useSelectedProject } from "@/store/projects/project.selectors";
import useTaskStore from "@/store/tasks/task.store";

const ProjectSummary = () => {
  const selectedProject = useSelectedProject();
  const taskCount = useTaskStore((s) => s.projectTasks.filter((t) => t.project_id === selectedProject?.id).length);
  const setModal = useModalStore((s) => s.setModal);
  const setCurrentProjectId = useModalStore((s) => s.setCurrentProjectId);
  const setCurrentStatusId = useModalStore((s) => s.setCurrentStatusId);
  const firstStatusId = selectedProject?.statuses[0]?.id;

  const openEdit = () => {
    setCurrentProjectId(selectedProject?.id ?? null);
    setModal("update_project");
  };

  const openNewTask = () => {
    setCurrentStatusId(firstStatusId ?? null);
    setModal("create_task");
  };

  return (
    <header className="flex items-start justify-between gap-4 border-b border-white/[0.06] px-6 py-4">
      <div className="min-w-0">
        <div className="flex items-center gap-3">
          <h1 className="truncate text-xl font-semibold tracking-tight">{selectedProject?.title}</h1>
          <span className="shrink-0 rounded-full bg-white/[0.06] px-2 py-0.5 text-sm text-muted-foreground">
            {taskCount} {taskCount === 1 ? "task" : "tasks"}
          </span>
        </div>
        {selectedProject?.description && (
          <p className="mt-1 line-clamp-2 max-w-3xl break-words text-base text-muted-foreground" title={selectedProject.description}>
            {selectedProject.description}
          </p>
        )}
      </div>
      <div className="flex shrink-0 gap-2">
        <Button variant="secondary" size="sm" onClick={openEdit} data-testid="open-update-project-modal-header">
          <Pencil />
          <span className="hidden sm:inline">Edit</span>
        </Button>
        <Button size="sm" onClick={openNewTask} disabled={!firstStatusId}>
          <Plus />
          <span className="hidden sm:inline">New task</span>
        </Button>
      </div>
    </header>
  );
};

export default ProjectSummary;
