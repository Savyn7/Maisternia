import { useState } from 'react'
import { Link } from 'react-router'
import AvailabilityBadge from './AvailabilityBadge.jsx'
import AppButton from '../ui/AppButton.jsx'

export default function EquipmentCard({ item, selected, onSelect }) {
  const [detailsOpen, setDetailsOpen] = useState(false)
  const descriptionId = `equipment-${item.id}-description`

  return (
    <article className="equipment-card">
      <h3>
        <Link to={`/equipment/${encodeURIComponent(item.id)}`}>
          {item.name}
        </Link>
      </h3>
      <p className="category">{item.category}</p>
      <p><AvailabilityBadge available={item.available} /></p>
      
      <AppButton
        variant="secondary"
        aria-expanded={detailsOpen}
        aria-controls={descriptionId}
        onClick={() => setDetailsOpen((previous) => !previous)}
      >
        {detailsOpen ? 'Згорнути опис' : 'Показати опис'}
      </AppButton>
      
      <p id={descriptionId} hidden={!detailsOpen}>{item.description}</p>
      
      <p>
        <AppButton
          aria-pressed={selected}
          onClick={() => onSelect(item.id)}
        >
          Вибрати «{item.name}»
        </AppButton>
      </p>
      
      {selected && <p className="selection-note">Обрано для чернетки.</p>}
    </article>
  )
}