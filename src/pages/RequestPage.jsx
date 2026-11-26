import { useState } from 'react'
import PageHeading from '../components/ui/PageHeading.jsx'
import Section from '../components/ui/Section.jsx'
import AppButton from '../components/ui/AppButton.jsx'
import AvailabilityBadge from '../components/equipment/AvailabilityBadge.jsx'
import RequestForm from '../components/requests/RequestForm.jsx'
import RequestSummary from '../components/requests/RequestSummary.jsx'

const emptyDraft = { purpose: '', needsHelp: false }

export default function RequestPage({
  title,
  item,
  initialDraft = emptyDraft,
  onCancel,
  cancelLabel = 'Вийти без збереження',
}) {
  const [draft, setDraft] = useState(() => ({ ...initialDraft }))

  function handlePurposeChange(purpose) {
    setDraft((previous) => ({ ...previous, purpose }))
  }

  function handleNeedsHelpChange(needsHelp) {
    setDraft((previous) => ({ ...previous, needsHelp }))
  }

  function handleReset() {
    setDraft({ ...emptyDraft })
  }

  return (
    <>
      <PageHeading title={title} />
      <Section id="request-editor" title="Поля та підсумок">
        <p>
          Обладнання «{item.name}»:{' '}
          <AvailabilityBadge available={item.available} />
        </p>
        <RequestForm
          idPrefix="request-draft"
          equipmentName={item.name}
          draft={draft}
          onPurposeChange={handlePurposeChange}
          onNeedsHelpChange={handleNeedsHelpChange}
          onReset={handleReset}
        />
        <RequestSummary equipmentName={item.name} draft={draft} />
      </Section>
      <AppButton variant="secondary" onClick={onCancel}>
        {cancelLabel}
      </AppButton>
    </>
  )
}