import EquipmentCard from './EquipmentCard.jsx'
import EmptyState from '../ui/EmptyState.jsx'

export default function EquipmentList({ items }) {
  if (items.length === 0) {
    return (
      <EmptyState title="Обладнання ще не додано.">
        <p>Після наповнення каталогу тут з'являться картки предметів.</p>
      </EmptyState>
    )
  }
  return (
    <ul className="equipment-grid">
      {items.map((item) => (
        <li key={item.id}>
          <EquipmentCard item={item} />
        </li>
      ))}
    </ul>
  )
}