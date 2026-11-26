export default function AvailabilityBadge({ available }) {
  const label = available ? 'Доступне' : 'Тимчасово недоступне'
  const className = available ? 'status available' : 'status'
  return <span className={className}>{label}</span>
}