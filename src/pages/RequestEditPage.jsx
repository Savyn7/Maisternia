import { useNavigate, useParams } from 'react-router'
import RequestPage from './RequestPage.jsx'
import NotFoundPage from './NotFoundPage.jsx'

export default function RequestEditPage({ requests, items }) {
  const { requestId } = useParams()
  const navigate = useNavigate()

  const request = requests.find((entry) => entry.id === requestId)
  if (!request) {
    return (
      <NotFoundPage
        title="Заявку не знайдено"
        message="Перевірте ідентифікатор заявки в адресі."
      />
    )
  }

  const item = items.find((entry) => entry.id === request.equipmentId)
  if (!item) {
    return (
      <NotFoundPage
        title="Обладнання заявки відсутнє"
        message="Демонстраційний запис посилається на відсутній предмет."
      />
    )
  }

  return (
    <RequestPage
      key={`edit-${request.id}`}
      title={`Редагування заявки ${request.id}`}
      item={item}
      initialDraft={{
        purpose: request.purpose,
        needsHelp: request.needsHelp,
      }}
      onCancel={() => navigate('/requests')}
    />
  )
}