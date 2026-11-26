import { createContext, useState } from 'react'
import { requests as initialRequests } from '../data/requests.js'
import { validateRequest } from '../domain/requestValidation.js'

// Створюємо та експортуємо контекст в одному файлі
export const RequestsContext = createContext(null)

export default function RequestsProvider({ items, children }) {
  const [requests, setRequests] = useState(() =>
    initialRequests.map((req) => ({ ...req }))
  )
  const [notice, setNotice] = useState('')

  function createRequest(input) {
    const validation = validateRequest(input, items)
    if (!validation.ok) return validation

    const record = {
      id: `req-${Date.now().toString(36)}`,
      ...validation.value,
    }
    setRequests((prev) => [...prev, record])
    setNotice('Заявку успішно створено!')
    return { ok: true, record }
  }

  function updateRequest(id, input) {
    const current = requests.find((req) => req.id === id)
    if (!current) return { ok: false, message: 'Заявку не знайдено.' }

    const validation = validateRequest(input, items)
    if (!validation.ok) return validation

    const record = { ...validation.value, id: current.id }
    setRequests((prev) => prev.map((req) => (req.id === id ? record : req)))
    setNotice('Зміни заявки збережено!')
    return { ok: true, record }
  }

  function deleteRequest(id) {
    setRequests((prev) => prev.filter((req) => req.id !== id))
    setNotice('Заявку видалено.')
    return { ok: true }
  }

  return (
    <RequestsContext.Provider
      value={{ requests, createRequest, updateRequest, deleteRequest, notice, setNotice }}
    >
      {children}
    </RequestsContext.Provider>
  )
}