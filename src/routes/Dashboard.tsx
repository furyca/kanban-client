import { useEffect } from "react";
import ProjectSelectionArea from "@/components/Main/ProjectSelectionArea";
import SideBar from "@/components/SideBar/SideBar";
import StatusArea from "@/components/Main/StatusArea";
import ProjectSummary from "@/components/Main/ProjectSummary";
import useAuthStore from "@/store/auth/auth.store";
import useProjectStore from "@/store/projects/project.store";
import useTaskStore from "@/store/tasks/task.store";

const Dashboard = () => {
  const fetchProjects = useProjectStore((s) => s.fetchProjects);
  const fetchTasks = useTaskStore((s) => s.fetchTasks);
  const selectedProjectID = useProjectStore((s) => s.selectedProjectID);
  const { isAuthChecked, user } = useAuthStore();

  useEffect(() => {    
    isAuthChecked && user && fetchProjects();
  }, [isAuthChecked, user, fetchProjects]);

  useEffect(() => {
    const signal: AbortSignal = new AbortController().signal;
    selectedProjectID && fetchTasks(signal);
  }, [selectedProjectID, fetchTasks]);
  return (
    <div className="flex min-h-0 flex-1">
      <SideBar />
      <main className="flex min-w-0 flex-1 flex-col">
        {selectedProjectID ? (
          <>
            <ProjectSummary />
            <div className="relative min-h-0 flex-1">
              <StatusArea />
            </div>
          </>
        ) : (
          <ProjectSelectionArea />
        )}
      </main>
    </div>
  );
};

export default Dashboard;
