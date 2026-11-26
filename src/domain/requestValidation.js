export function validateRequest(input, items) {
  const errors = {}
  const purpose = typeof input.purpose === 'string' ? input.purpose.trim() : ''
  const hoursText = String(input.durationHours ?? '').trim()
  const durationHours = Number(hoursText)

  if (!items.some((item) => item.id === input.equipmentId)) {
    errors.equipmentId = 'Виберіть наявне обладнання з каталогу.'
  }

  if (purpose.length === 0) {
    errors.purpose = 'Укажіть мету використання.'
  } else if (purpose.length < 10 || purpose.length > 500) {
    errors.purpose = 'Мета має містити від 10 до 500 символів.'
  }

  if (hoursText === '') {
    errors.durationHours = 'Укажіть тривалість у годинах.'
  } else if (!Number.isInteger(durationHours) || durationHours < 1 || durationHours > 8) {
    errors.durationHours = 'Тривалість має бути цілим числом від 1 до 8 годин.'
  }

  if (!errors.durationHours && durationHours > 4 && !input.needsHelp) {
    errors.needsHelp = 'Для тривалості понад 4 години обов’язково позначте потребу в допомозі.'
  }

  if (Object.keys(errors).length > 0) {
    return { ok: false, errors }
  }

  return {
    ok: true,
    errors: {},
    value: {
      equipmentId: input.equipmentId,
      purpose,
      durationHours,
      needsHelp: input.needsHelp,
    },
  }
}