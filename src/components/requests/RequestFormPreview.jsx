import AppButton from '../ui/AppButton.jsx'
import FormField from '../ui/FormField.jsx'

export default function RequestFormPreview({ idPrefix, equipmentName }) {
  const nameId = `${idPrefix}-name`
  const purposeId = `${idPrefix}-purpose`
  const noticeId = `${idPrefix}-notice`

  return (
    <form
      aria-label="Макет заявки на обладнання"
      aria-describedby={noticeId}
      onSubmit={(event) => event.preventDefault()}
    >
      <p id={noticeId}>
        Зміни не зберігаються. Чернетка скидається при виході зі сторінки,
        зміні предмета чи запису або перезавантаженні. Надсилання ще недоступне.
      </p>
      <FormField id={nameId} label="Обладнання">
        <input
          id={nameId}
          name="equipmentName"
          value={equipmentName}
          readOnly
        />
      </FormField>
      <FormField
        id={purposeId}
        label="Мета використання"
        hint="Опишіть навчальне завдання, для якого потрібен предмет."
      >
        <textarea
          id={purposeId}
          name="purpose"
          rows={3}
          defaultValue=""
          aria-describedby={`${purposeId}-hint`}
        />
      </FormField>
      <div className="form-actions">
        <AppButton type="reset" variant="secondary">
          Очистити текст
        </AppButton>
        <AppButton disabled>Надсилання буде доступне пізніше</AppButton>
      </div>
    </form>
  )
}