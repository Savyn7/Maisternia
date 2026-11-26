import { Link } from 'react-router'
import PageHeading from '../components/ui/PageHeading.jsx'
import Section from '../components/ui/Section.jsx'
import CatalogSummary from '../components/equipment/CatalogSummary.jsx'
import EquipmentFilters from '../components/equipment/EquipmentFilters.jsx'
import EquipmentList from '../components/equipment/EquipmentList.jsx'
import useEquipmentFilters from '../hooks/useEquipmentFilters.js'

export default function EquipmentListPage({ items, selectedId, onSelect }) {
  const {
    query, setQuery, availableOnly, setAvailableOnly,
    visibleItems, resetFilters,
  } = useEquipmentFilters(items)

  const requestSearch = selectedId
    ? `?${new URLSearchParams({ equipmentId: selectedId })}`
    : ''

  return (
    <>
      <PageHeading title="Каталог обладнання" />
      <Section id="catalog" title="Пошук і вибір">
        <CatalogSummary total={items.length} />
        <EquipmentFilters
          query={query}
          availableOnly={availableOnly}
          onQueryChange={setQuery}
          onAvailableOnlyChange={setAvailableOnly}
          onReset={resetFilters}
        />
        <p>Показано предметів: {visibleItems.length}</p>
        <EquipmentList
          items={visibleItems}
          selectedId={selectedId}
          onSelect={onSelect}
          emptyTitle={items.length === 0
            ? 'Обладнання ще не додано.'
            : 'За цими фільтрами нічого не знайдено.'}
        />
        <p>
          <Link to={`/requests/new${requestSearch}`}>
            Підготувати нову заявку
          </Link>
        </p>
      </Section>
    </>
  )
}