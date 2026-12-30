import { useState } from "react"

function ProjectImage({ project, alt, className }) {
  const [hovered, setHovered] = useState(false)
  if (!project.hoverImage) {
    return <img src={project.image} alt={alt} className={className} />
  }

  return (
    <div
      className={`relative overflow-hidden ${className}`}
      onPointerEnter={(event) => setHovered(event.pointerType !== "touch")}
      onPointerLeave={() => setHovered(false)}
    >
      <img
        src={hovered ? project.hoverImage : project.image}
        alt={alt}
        className={`absolute inset-0 h-full w-full ${hovered ? "object-fill [image-rendering:pixelated]" : "object-contain p-[inherit]"}`}
      />
    </div>
  )
}

export default ProjectImage
