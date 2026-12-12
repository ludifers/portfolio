const statusColors = {
  COMPLETE: "text-emerald-300",
  IN_PROGRESS: "text-amber-300",
  PLANNED: "text-violet-300",
}

function ProjectStatus({ status }) {
  return <span className={`font-mono text-xs ${statusColors[status] || "text-zinc-400"}`}>{status}</span>
}

export default ProjectStatus
