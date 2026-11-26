import { Route, Routes } from 'react-router'
import AppLayout from './components/layout/AppLayout.jsx'
import RequestsLayout from './components/layout/RequestsLayout.jsx'
import HomePage from './pages/HomePage.jsx'
import CatalogContainer from './pages/CatalogContainer.jsx'
import EquipmentDetailsPage from './pages/EquipmentDetailsPage.jsx'
import RequestsPage from './pages/RequestsPage.jsx'
import RequestCreatePage from './pages/RequestCreatePage.jsx'
import RequestEditPage from './pages/RequestEditPage.jsx'
import NotFoundPage from './pages/NotFoundPage.jsx'
import { equipment } from './data/equipment.js'
import { requests } from './data/requests.js'

export default function App() {
  return (
    <Routes>
      <Route element={<AppLayout items={equipment} />}>
        <Route index element={<HomePage />} />
        <Route path="equipment">
          <Route index element={<CatalogContainer items={equipment} />} />
          <Route
            path=":equipmentId"
            element={<EquipmentDetailsPage items={equipment} />}
          />
        </Route>
        <Route path="requests" element={<RequestsLayout />}>
          <Route
            index
            element={<RequestsPage requests={requests} items={equipment} />}
          />
          <Route path="new" element={<RequestCreatePage items={equipment} />} />
          <Route
            path=":requestId/edit"
            element={<RequestEditPage requests={requests} items={equipment} />}
          />
        </Route>
        <Route path="*" element={<NotFoundPage />} />
      </Route>
    </Routes>
  )
}