import { FolderKanban, Plus } from "lucide-react";
import { Button } from "@/components/ui/button";
import { useProjectIds } from "@/store/projects/project.selectors";
import useProjectStore from "@/store/projects/project.store";
import useAuthStore from "@/store/auth/auth.store";
import useModalStore from "@/store/modal/modal.store";
import ProjectCard from "./ProjectCard";
import SkeletonProjectCard from "./SkeletonProjectCard";

const ProjectSelectionArea = () => {
  const projectIds = useProjectIds();
  const setSelectedProjectID = useProjectStore((s) => s.setSelectedProjectID);
  const loadingProjects = useProjectStore((s) => s.loadingProjects);
  const loadingAuth = useAuthStore((s) => s.loadingAuth);
  const setModal = useModalStore((s) => s.setModal);
  const loading = loadingProjects || loadingAuth;

  return (
    <div className="h-full overflow-y-auto px-6 py-6">
      <div className="flex items-end justify-between gap-4">
        <div>
          <h1 className="text-xl font-semibold tracking-tight">Projects</h1>
          <p className="mt-1 text-base text-muted-foreground">Select a project to open its board.</p>
        </div>
        <Button onClick={() => setModal("create_project")}>
          <Plus />
          New project
        </Button>
      </div>

      {!loading && projectIds.length === 0 ? (
        <div className="mx-auto mt-20 flex max-w-sm flex-col items-center text-center">
          <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
            <FolderKanban className="h-6 w-6" />
          </div>
          <p className="mt-4 text-lg font-semibold">No projects yet</p>
          <p className="mt-1 text-base text-muted-foreground">Create your first project to start tracking tasks.</p>
        </div>
      ) : (
        <div className="mt-6 grid grid-cols-[repeat(auto-fill,minmax(16rem,1fr))] gap-4 pb-12">
          {loading ? (
            <SkeletonProjectCard />
          ) : (
            projectIds.map((projectId) => (
              <ProjectCard key={projectId} projectId={projectId} onClick={() => setSelectedProjectID(projectId)} />
            ))
          )}
        </div>
      )}
    </div>
  );
};

export default ProjectSelectionArea;
