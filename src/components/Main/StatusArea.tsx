import {
  DndContext,
  DragEndEvent,
  DragOverlay,
  DragStartEvent,
  PointerSensor,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { MouseEvent, useCallback, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Columns3, Plus } from "lucide-react";
import TaskContainer from "./TaskContainer";
import { TaskCard } from "./Task";
import { debounce } from "@/utils/debounce";
import { Button } from "../ui/button";
import useModalStore from "@/store/modal/modal.store";
import { apiFetch } from "@/utils/apiClient";
import { useSelectedProject } from "@/store/projects/project.selectors";
import useTaskStore from "@/store/tasks/task.store";
import { useGrabbedTask } from "@/store/tasks/task.selectors";
import { TaskProps } from "@/store/tasks/type";
import useProjectStore from "@/store/projects/project.store";

const isDesktop = () => window.innerWidth > 768;

const StatusArea = () => {
  const containerRef = useRef<HTMLDivElement>(null);
  const pendingTaskUpdatesRef = useRef<Record<string, string>>({});
  const rollbackSnapshotRef = useRef<TaskProps[] | null>(null);
  const [isPanning, setIsPanning] = useState(false);
  const [startX, setStartX] = useState(0);
  const [scrollLeft, setScrollLeft] = useState(0);
  const [lockUI, setLockUI] = useState(false);
  const selectedProject = useSelectedProject();
  const setModal = useModalStore((s) => s.setModal);
  const setCurrentProjectID = useModalStore((s) => s.setCurrentProjectId);
  const grabbedTaskID = useTaskStore((s) => s.grabbedTaskID);
  const setGrabbedTaskID = useTaskStore((s) => s.setGrabbedTaskID);
  const grabbedTask = useGrabbedTask();
  const setProjectTasks = useTaskStore((s) => s.setProjectTasks);
  const projectTasks = useTaskStore((s) => s.projectTasks);
  const setAllTasks = useTaskStore((s) => s.setAllTasks);
  const allTasks = useTaskStore((s) => s.allTasks);
  const impl = useProjectStore((s) => s.impl);
  const sensors = useSensors(
    // A few pixels of movement are required before a drag starts, so that
    // clicks on a card (open editor) and its buttons still work.
    useSensor(PointerSensor, { activationConstraint: { distance: 5 } }),
  );

  /* ---------------- pan the board by dragging the background ---------------- */

  const handleMouseDown = (e: MouseEvent<HTMLDivElement>) => {
    // Only when grabbing the empty board, not a card, button or column content.
    if (e.target !== e.currentTarget || !containerRef.current) return;
    setIsPanning(true);
    setStartX(e.pageX);
    setScrollLeft(containerRef.current.scrollLeft);
  };

  const handleMouseMove = (e: MouseEvent<HTMLDivElement>) => {
    if (!isPanning || grabbedTaskID || !containerRef.current) return;
    containerRef.current.scrollLeft = scrollLeft - (e.pageX - startX);
  };

  const stopPanning = () => setIsPanning(false);

  /* ---------------- debounced submit ---------------- */

  // eslint-disable-next-line react-hooks/exhaustive-deps
  const debouncedSubmit = useCallback(
    debounce(async () => {
      const updates = { ...pendingTaskUpdatesRef.current };
      if (Object.keys(updates).length === 0 || !selectedProject) return;

      setLockUI(true);
      pendingTaskUpdatesRef.current = {};

      try {
        await apiFetch("/bulk_update_tasks", {
          method: "PATCH",
          body: JSON.stringify({
            updates,
            project_id: selectedProject.id,
          }),
        });
      } catch {
        setProjectTasks(rollbackSnapshotRef.current!);
      } finally {
        rollbackSnapshotRef.current = null;
        setLockUI(false);
      }
    }, 1000),
    [selectedProject?.id],
  );

  /* ---------------- drag handlers ---------------- */

  const handleDragStart = (event: DragStartEvent) => {
    if (lockUI) return;
    setGrabbedTaskID(event.active.id as string);
  };

  const handleDragCancel = () => setGrabbedTaskID(null);

  const handleDragEnd = (event: DragEndEvent) => {
    const taskId = event.active.id as string;
    const newStatusId = event.over?.data.current?.statusID as string | undefined;
    const task = projectTasks.find((t) => t.id === taskId);
    setGrabbedTaskID(null);

    if (lockUI || !task || !newStatusId || newStatusId === task.statusID || !selectedProject) return;

    if (!rollbackSnapshotRef.current) {
      rollbackSnapshotRef.current = structuredClone(projectTasks);
    }

    // optimistic update
    const updatedTasks = projectTasks.map((t) => (t.id === taskId ? { ...t, statusID: newStatusId } : t));
    setProjectTasks(updatedTasks);
    setAllTasks({ ...allTasks, [selectedProject.id]: updatedTasks });

    if (impl.implementation === "local") {
      // Update only the moved task; localStorage also holds other projects' tasks.
      try {
        const stored: TaskProps[] = JSON.parse(localStorage.getItem("tasks") || "[]");
        localStorage.setItem(
          "tasks",
          JSON.stringify(stored.map((t) => (t.id === taskId ? { ...t, statusID: newStatusId } : t))),
        );
      } catch (err) {
        console.error("Could not save task move:", err);
      }
      rollbackSnapshotRef.current = null;
      return;
    }

    pendingTaskUpdatesRef.current[taskId] = newStatusId;
    debouncedSubmit();
  };

  const openAddStatusModal = () => {
    setCurrentProjectID(selectedProject?.id ?? null);
    setModal("add_status");
  };

  const desktop = isDesktop();

  return (
    <DndContext
      sensors={sensors}
      onDragStart={desktop ? handleDragStart : undefined}
      onDragEnd={desktop ? handleDragEnd : undefined}
      onDragCancel={desktop ? handleDragCancel : undefined}
    >
      <div
        ref={containerRef}
        className={`absolute inset-0 flex items-start gap-3 overflow-x-auto overflow-y-hidden p-4 ${
          isPanning ? "cursor-grabbing select-none" : ""
        }`}
        onMouseDown={desktop ? handleMouseDown : undefined}
        onMouseMove={desktop ? handleMouseMove : undefined}
        onMouseUp={desktop ? stopPanning : undefined}
        onMouseLeave={desktop ? stopPanning : undefined}
      >
        {selectedProject?.statuses?.length ? (
          <>
            {selectedProject.statuses.map((status) => (
              <TaskContainer key={status.id} text={status.text} id={status.id} />
            ))}
            <button
              type="button"
              onClick={openAddStatusModal}
              className="flex h-11 w-72 shrink-0 items-center gap-2 rounded-xl border border-dashed border-white/10 px-3 text-base text-muted-foreground transition hover:border-ring/40 hover:bg-white/[0.03] hover:text-foreground"
              data-testid="open-add-status-modal"
            >
              <Plus className="h-4 w-4" />
              Add column
            </button>
          </>
        ) : (
          <div className="mx-auto mt-16 flex max-w-sm flex-col items-center text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-full bg-primary/15 text-primary">
              <Columns3 className="h-6 w-6" />
            </div>
            <p className="mt-4 text-lg font-semibold">No columns yet</p>
            <p className="mt-1 text-base text-muted-foreground">
              Add columns like “To do” and “Done” to start organizing tasks.
            </p>
            <Button className="mt-5" onClick={openAddStatusModal}>
              <Plus />
              Add columns
            </Button>
          </div>
        )}
      </div>

      {/* One overlay for the whole board, portalled to <body> so it is never
          clipped by a scrolling column. It renders a copy of the dragged card. */}
      {createPortal(
        <DragOverlay dropAnimation={{ duration: 180, easing: "cubic-bezier(0.2, 0, 0, 1)" }}>
          {/* DragOverlay sizes itself to the original card. */}
          {grabbedTask ? <TaskCard task={grabbedTask} overlay /> : null}
        </DragOverlay>,
        document.body,
      )}
    </DndContext>
  );
};

export default StatusArea;
