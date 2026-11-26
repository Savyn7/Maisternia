import { NavLink } from 'react-router'

const defaultLinks = [
  { to: '/', label: 'Головна' },
  { to: '/equipment', label: 'Каталог' },
  { to: '/requests', label: 'Заявки' },
]

export default function MainNav({ links = defaultLinks }) {
  return (
    <nav aria-label="Головна навігація">
      <ul className="nav-list">
        {links.map((link) => (
          <li key={link.to}>
            <NavLink to={link.to} className="nav-link">
              {link.label}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  )
}