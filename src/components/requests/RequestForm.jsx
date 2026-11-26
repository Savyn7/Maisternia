import AppButton from '../ui/AppButton.jsx'

export default function RequestForm({
  idPrefix,
  equipmentName,
  draft,
  errors = {}, // Приймаємо об'єкт помилок валідації
  onPurposeChange,
  onDurationHoursChange, // Додано для тривалості (години)
  onNeedsHelpChange,
  onReset,
  onSubmit, // Додано функцію відправки форми
}) {
  const purposeId = `${idPrefix}-purpose`
  const durationId = `${idPrefix}-duration`
  const helpId = `${idPrefix}-help`
  const noticeId = `${idPrefix}-notice`

  return (
    <form
      noValidate // Вимикаємо стандартну валідацію браузера, щоб працювали наші правила
      onSubmit={(e) => {
        e.preventDefault()
        if (onSubmit) onSubmit()
      }}
    >
      {/* Поле мети використання */}
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor={purposeId}>Мета використання ({equipmentName}):</label>
        <textarea
          id={purposeId}
          value={draft.purpose ?? ''}
          onChange={(e) => onPurposeChange(e.target.value)}
          placeholder="Опишіть, для чого потрібен предмет..."
          aria-invalid={!!errors.purpose}
        />
        {errors.purpose && (
          <p className="field-error" role="alert" style={{ color: '#b50909', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.purpose}
          </p>
        )}
      </div>

      {/* Поле тривалості у годинах (від 1 до 8) */}
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor={durationId}>Тривалість (годин):</label>
        <input
          id={durationId}
          type="number"
          min="1"
          max="8"
          value={draft.durationHours ?? ''}
          onChange={(e) => onDurationHoursChange(e.target.value)}
          aria-invalid={!!errors.durationHours}
        />
        {errors.durationHours && (
          <p className="field-error" role="alert" style={{ color: '#b50909', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.durationHours}
          </p>
        )}
      </div>

      {/* Чекбокс допомоги */}
      <div style={{ marginBottom: '1rem' }}>
        <label htmlFor={helpId} style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <input
            id={helpId}
            type="checkbox"
            checked={!!draft.needsHelp}
            onChange={(e) => onNeedsHelpChange(e.target.checked)}
          />
          Потрібна допомога з налаштуванням
        </label>
        {errors.needsHelp && (
          <p className="field-error" role="alert" style={{ color: '#b50909', fontSize: '0.875rem', marginTop: '0.25rem' }}>
            {errors.needsHelp}
          </p>
        )}
      </div>

      <p id={noticeId} style={{ fontSize: '0.85rem', color: '#666', marginBottom: '1rem' }}>
        Заповніть усі обов'язкові поля. Зміни зберігаються в локальній колекції після підтвердження.
      </p>

      <div style={{ display: 'flex', gap: '0.75rem' }}>
        <AppButton type="button" variant="secondary" onClick={onReset}>
          Очистити форму
        </AppButton>
        <AppButton type="submit" variant="primary">
          Зберегти заявку
        </AppButton>
      </div>
    </form>
  )
}