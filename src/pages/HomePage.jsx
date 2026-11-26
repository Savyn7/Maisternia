import { Link } from 'react-router'
import PageHeading from '../components/ui/PageHeading.jsx'

export default function HomePage() {
  return (
    <>
      <PageHeading title="Майстерня" />
      <p>Спільне обладнання для навчальних проєктів.</p>
      <p>Перегляньте предмети та підготуйте чернетку заявки.</p>
      <p><Link to="/equipment">Перейти до обладнання</Link></p>
      <p><Link to="/requests">Переглянути демонстраційні заявки</Link></p>
    </>
  )
}