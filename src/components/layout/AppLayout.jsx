import { Outlet } from 'react-router'
import SiteHeader from './SiteHeader.jsx'
import RequestsProvider from '../../providers/RequestsProvider.jsx'

export default function AppLayout({ items }) {
  return (
    <div className="site-layout">
      <SiteHeader />
      <main className="site-content">
        <RequestsProvider items={items}>
          <Outlet />
        </RequestsProvider>
      </main>
    </div>
  )
}