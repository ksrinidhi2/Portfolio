import { useState } from 'react'

const PORTRAIT_IMAGE = '/images/portrait.jpg'

function Sparkle() {
  return (
    <svg className="shape shape--star" viewBox="0 0 100 100" aria-hidden="true">
      <path d="M50 0 61 35 96 20 70 50 100 61 64 65 75 100 50 73 25 100 36 65 0 61 30 50 4 20 39 35Z" />
    </svg>
  )
}

export default function Portrait() {
  const [imageUnavailable, setImageUnavailable] = useState(false)

  return (
    <aside className="portrait" aria-label="Portrait">
      <div className="shape shape--block" aria-hidden="true" />
      <figure className="portrait__frame">
        {!imageUnavailable ? (
          <img
            src={PORTRAIT_IMAGE}
            alt="Portrait of Srinidhi Karanam"
            onError={() => setImageUnavailable(true)}
          />
        ) : (
          <div className="portrait__placeholder">
            <svg viewBox="0 0 240 260" role="img" aria-label="Illustrated portrait placeholder">
              <circle cx="120" cy="75" r="48" />
              <path d="M35 250c4-68 34-104 85-104s81 36 85 104Z" />
            </svg>
            <figcaption>
              <strong>Your portrait goes here</strong>
              <span>Add your photo at public/images/portrait.jpg</span>
            </figcaption>
          </div>
        )}
      </figure>
      <span className="shape shape--circle" aria-hidden="true" />
      <Sparkle />
    </aside>
  )
}