import { useProjectById } from "@/store/projects/project.selectors";

const ProjectCard = ({ projectId, onClick }: { projectId: string; onClick: () => void }) => {
  const project = useProjectById(projectId);
  const { title, description, statuses = [] } = project || {};
  const visible = statuses.slice(0, 4);

  return (
    <button
      type="button"
      onClick={onClick}
      data-testid={`project-card-${projectId}`}
      className="group flex h-44 flex-col rounded-xl border border-border/80 bg-card/80 p-5 text-left shadow-sm transition hover:-translate-y-0.5 hover:border-ring/50 hover:shadow-lg hover:shadow-black/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring/60"
    >
      <h3 className="truncate text-lg font-semibold tracking-tight group-hover:text-primary">{title}</h3>
      <p className="mt-1 line-clamp-3 break-words text-base text-muted-foreground">
        {description || <span className="italic opacity-60">No description</span>}
      </p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-3">
        {visible.map((s) => (
          <span key={s.id} className="max-w-[8rem] truncate rounded-md bg-white/[0.06] px-2 py-0.5 text-sm text-muted-foreground">
            {s.text}
          </span>
        ))}
        {statuses.length > visible.length && (
          <span className="rounded-md px-1 py-0.5 text-sm text-muted-foreground">+{statuses.length - visible.length}</span>
        )}
        {statuses.length === 0 && <span className="text-sm text-muted-foreground">No columns</span>}
      </div>
    </button>
  );
};

export default ProjectCard;
