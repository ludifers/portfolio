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
      {hovered && (
        <img
          src={project.hoverImage}
          alt=""
          className="absolute inset-0 h-full w-full scale-125 object-cover blur-lg brightness-75"
        />
      )}
      <img
        src={hovered ? project.hoverImage : project.image}
        alt={alt}
        className={`absolute inset-0 h-full w-full object-contain ${hovered ? "[image-rendering:pixelated]" : "p-[inherit]"}`}
      />
    </div>
  )
}

export default ProjectImage
