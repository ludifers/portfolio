import { useState } from "react"

function ProjectImage({ project, alt, className }) {
  const [hovered, setHovered] = useState(false)
  const showAnimation = hovered && project.hoverImage

  return (
    <img
      src={showAnimation ? project.hoverImage : project.image}
      alt={alt}
      className={className}
      style={showAnimation ? { imageRendering: "pixelated" } : undefined}
      onPointerEnter={project.hoverImage ? (event) => setHovered(event.pointerType !== "touch") : undefined}
      onPointerLeave={project.hoverImage ? () => setHovered(false) : undefined}
    />
  )
}

export default ProjectImage
