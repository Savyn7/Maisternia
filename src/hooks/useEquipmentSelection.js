import { useState } from 'react'

export default function useEquipmentSelection() {
  const [selectedId, setSelectedId] = useState(null)

  function selectEquipment(id) {
    setSelectedId(id)
  }

  function clearSelection() {
    setSelectedId(null)
  }

  return {
    selectedId,
    selectEquipment,
    clearSelection,
  }
}