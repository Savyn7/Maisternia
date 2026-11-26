import EquipmentListPage from './EquipmentListPage.jsx'
import useEquipmentSelection from '../hooks/useEquipmentSelection.js'

export default function CatalogContainer({ items }) {
  const { selectedId, selectEquipment } = useEquipmentSelection()

  return (
    <EquipmentListPage
      items={items}
      selectedId={selectedId}
      onSelect={selectEquipment}
    />
  )
}