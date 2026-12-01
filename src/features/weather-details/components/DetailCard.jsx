import '../styles/DetailCard.css'

/** Khung chung của một thẻ thông số; `icon` là component của lucide-react. */
export default function DetailCard({ icon: Icon, title, value, unit, note, children }) {
  return (
    <article className="card detail">
      <h3 className="detail__title">
        <Icon size={16} />
        {title}
      </h3>
      {value !== undefined && (
        <p className="detail__value">
          {value}
          {unit && <span className="detail__unit">{unit}</span>}
        </p>
      )}
      {children}
      {note && <p className="detail__note">{note}</p>}
    </article>
  )
}
