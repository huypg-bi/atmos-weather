import '../styles/LocationNotice.css'

export default function LocationNotice({ message }) {
  if (!message) return null

  return (
    <p className="location-notice" role="status">
      {message}
    </p>
  )
}
