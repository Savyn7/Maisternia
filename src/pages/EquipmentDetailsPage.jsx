import { Link, useNavigate, useParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import AvailabilityBadge from '../components/equipment/AvailabilityBadge.jsx'
import useEquipmentSelection from '../hooks/useEquipmentSelection.js'
import NotFoundPage from './NotFoundPage.jsx'

export default function EquipmentDetailsPage({ items }) {
  const { equipmentId } = useParams()
  const navigate = useNavigate()
  const { selectEquipment } = useEquipmentSelection()

  const item = items.find((entry) => entry.id === equipmentId)

  if (!item) {
    return (
      <NotFoundPage
        title="Обладнання не знайдено"
        message="У локальному каталозі немає предмета з таким ідентифікатором."
      />
    )
  }

  function handlePrepareRequest() {
    selectEquipment(item.id)
    const search = new URLSearchParams({ equipmentId: item.id })
    navigate(`/requests/new?${search}`)
  }

  return (
    <>
      <PageHeading title={item.name} />
      <p className="category">{item.category}</p>
      <p>{item.description}</p>
      <p><AvailabilityBadge available={item.available} /></p>
      <AppButton onClick={handlePrepareRequest}>
        Вибрати й підготувати заявку
      </AppButton>
      <p><Link to="/equipment">До каталогу без фільтрів</Link></p>
    </>
  )
}