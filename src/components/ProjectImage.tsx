import { useState } from 'react'

type ProjectImageProps = {
  src?: string
  alt: string
  /** Text shown in the placeholder until a real image is added. */
  label: string
  className?: string
}

/** Shows an image, or a labelled placeholder if no file exists yet. */
export default function ProjectImage({ src, alt, label, className = '' }: ProjectImageProps) {
  const [failed, setFailed] = useState(false)

  if (!src || failed) {
    return (
      <div className={`project-image project-image--placeholder ${className}`} role="img" aria-label={label}>
        <span>{label}</span>
      </div>
    )
  }

  return (
    <img
      className={`project-image ${className}`}
      src={src}
      alt={alt}
      loading="lazy"
      onError={() => setFailed(true)}
    />
  )
}
