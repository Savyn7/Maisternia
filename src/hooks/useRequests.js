import { useContext } from 'react'
import { RequestsContext } from '../providers/RequestsProvider.jsx'

export default function useRequests() {
  const context = useContext(RequestsContext)

  if (!context) {
    throw new Error('useRequests має використовуватися всередині RequestsProvider')
  }

  return context
}