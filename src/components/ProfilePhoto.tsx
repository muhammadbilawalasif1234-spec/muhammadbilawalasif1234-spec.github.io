import { useState } from 'react'

interface ProfilePhotoProps {
  className: string
  alt?: string
}

export default function ProfilePhoto({ className, alt = '' }: ProfilePhotoProps) {
  const [unavailable, setUnavailable] = useState(false)

  return (
    <span className={`profile-photo ${className}`}>
      {unavailable ? (
        <span className="profile-photo-fallback" aria-hidden="true">BA</span>
      ) : (
        <img
          src={`${import.meta.env.BASE_URL}assets/profile.jpeg`}
          alt={alt}
          decoding="async"
          onError={() => setUnavailable(true)}
        />
      )}
    </span>
  )
}
