export default function RequestSummary({ equipmentName, draft }) {
  return (
    <div className="request-summary">
      <h4>Підсумок чернетки</h4>
      <p><strong>Предмет:</strong> {equipmentName}</p>
      <p><strong>Мета:</strong> {draft.purpose || '(не вказано)'}</p>
      <p>
        <strong>Потребує допомоги:</strong>{' '}
        {draft.needsHelp ? 'Так' : 'Ні'}
      </p>
    </div>
  )
}