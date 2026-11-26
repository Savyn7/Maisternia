import { useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import PageHeading from '../components/ui/PageHeading.jsx'
import EmptyState from '../components/ui/EmptyState.jsx'
import useEquipmentSelection from '../hooks/useEquipmentSelection.js'
import useRequests from '../hooks/useRequests.js'
import RequestForm from '../components/requests/RequestForm.jsx'
import RequestSummary from '../components/requests/RequestSummary.jsx'
import NotFoundPage from './NotFoundPage.jsx'

export default function RequestCreatePage({ items }) {
  const [searchParams] = useSearchParams()
  const navigate = useNavigate()
  const { selectedId, clearSelection } = useEquipmentSelection()
  
  // 1. Підключаємо хук колекції заявок
  const { createRequest } = useRequests()

  const equipmentId = searchParams.get('equipmentId')

  // Локальний стан чернетки форми
  const [draft, setDraft] = useState({
    purpose: '',
    durationHours: 2,
    needsHelp: false,
  })

  // Стан для помилок валідації
  const [errors, setErrors] = useState({})

  if (equipmentId === null) {
    const lastSelectionSearch = selectedId
      ? `?${new URLSearchParams({ equipmentId: selectedId })}`
      : null

    return (
      <>
        <PageHeading title="Нова заявка" />
        <EmptyState title="Спочатку виберіть обладнання.">
          <p><Link to="/equipment">Відкрити каталог</Link></p>
          {lastSelectionSearch && (
            <p>
              <Link to={lastSelectionSearch}>Використати останній вибір</Link>
            </p>
          )}
        </EmptyState>
      </>
    )
  }

  const item = items.find((entry) => entry.id === equipmentId)
  if (!item) {
    return (
      <NotFoundPage
        title="Неможливо підготувати заявку"
        message="Предмет із параметра equipmentId відсутній у каталозі."
      />
    )
  }

  // 2. Обробник збереження та створення заявки
  function handleSubmit() {
    const inputData = {
      equipmentId: item.id,
      purpose: draft.purpose,
      durationHours: Number(draft.durationHours),
      needsHelp: draft.needsHelp,
    }

    const result = createRequest(inputData)

    if (!result.ok) {
      // Якщо валідація не пройшла — виводимо помилки у формі
      setErrors(result.errors)
    } else {
      // Успішно! Очищаємо вибір і перенаправляємо на список заявок
      clearSelection()
      navigate('/requests')
    }
  }

  function handleCancel() {
    clearSelection()
    navigate('/equipment', { replace: true })
  }

  return (
    <>
      <PageHeading title="Нова заявка" />
      <div style={{ display: 'grid', gap: '1.5rem', maxWidth: '40rem' }}>
        <RequestForm
          idPrefix="request-create"
          equipmentName={item.name}
          draft={draft}
          errors={errors}
          onPurposeChange={(purpose) => setDraft((prev) => ({ ...prev, purpose }))}
          onDurationHoursChange={(durationHours) => setDraft((prev) => ({ ...prev, durationHours }))}
          onNeedsHelpChange={(needsHelp) => setDraft((prev) => ({ ...prev, needsHelp }))}
          onReset={() => {
            setDraft({ purpose: '', durationHours: 2, needsHelp: false })
            setErrors({})
          }}
          onSubmit={handleSubmit}
        />
        <RequestSummary equipmentName={item.name} draft={draft} />
      </div>

      <div style={{ marginTop: '1.5rem', display: 'flex', gap: '1rem' }}>
        <button type="button" onClick={handleCancel} className="btn-secondary">
          Скасувати чернетку й очистити вибір
        </button>
      </div>
    </>
  )
}